import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { IdentityError, requireIdentity } from "./cursor/identity.js";
import { migrate, pool } from "./db.js";
import { deleteDraft, putDraft } from "./store.js";
import { CONTENT_SECURITY_POLICY, writeGuard } from "./guards.js";

const root = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 4173;
const PROGRAMS = new Set(["kettlebell", "gym"]);
const EFFORTS = new Set(["easy", "right", "hard"]);
const PUBLIC = new Map([
    ["/", "index.html"],
  ["/index.html", "index.html"],
  ["/app.css", "app.css"],
  ["/app.js", "app.js"],
  ["/sw.js", "sw.js"],
  ["/manifest.webmanifest", "manifest.webmanifest"],
  ["/icon-180.png", "icon-180.png"],
  ["/icon-192.png", "icon-192.png"],
  ["/icon-512.png", "icon-512.png"],
]);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".png": "image/png",
};

function secureHeaders() {
  return {
    "content-security-policy": CONTENT_SECURITY_POLICY,
    "x-content-type-options": "nosniff",
    "referrer-policy": "no-referrer",
  };
}

function sendJson(res, status, body) {
  const raw = JSON.stringify(body);
  res.writeHead(status, {
    ...secureHeaders(),
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "content-length": Buffer.byteLength(raw),
  });
  res.end(raw);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > 100_000) {
        reject(Object.assign(new Error("too big"), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      if (!chunks.length) return resolve({});
      try {
        const value = JSON.parse(Buffer.concat(chunks).toString("utf8"));
        if (typeof value !== "object" || value === null || Array.isArray(value)) {
          reject(Object.assign(new Error("body"), { status: 400 }));
          return;
        }
        resolve(value);
      } catch {
        reject(Object.assign(new Error("json"), { status: 400 }));
      }
    });
    req.on("error", reject);
  });
}

function scopeOf(identity) {
  return {
    sub: identity.sub,
    stage: identity.stage === "preview" ? "preview" : "production",
  };
}

function validDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

function prevDay(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() - 1);
  return dt.toISOString().slice(0, 10);
}

function asInt(value, min, max) {
  if (typeof value !== "number" || !Number.isInteger(value) || value < min || value > max) return null;
  return value;
}

function asKg(value) {
  const n = Number(value);
  if (!Number.isFinite(n) || n < 0 || n > 300) return null;
  return Math.round(n * 2) / 2;
}

function parseWeights(value) {
  if (!Array.isArray(value) || value.length !== 6) return null;
  const out = [];
  for (const pair of value) {
    if (!Array.isArray(pair) || pair.length < 1) return null;
    const a = asKg(pair[0]);
    const b = asKg(pair[1] ?? pair[0]);
    if (a === null || b === null) return null;
    out.push([a, b]);
  }
  return out;
}

function parseEffort(value) {
  if (!Array.isArray(value) || value.length !== 6) return null;
  const out = [];
  for (const item of value) {
    if (item === null) out.push(null);
    else if (typeof item === "string" && EFFORTS.has(item)) out.push(item);
    else return null;
  }
  return out;
}

const REST_KINDS = new Set(["", "side", "set", "lift", "within", "round", "pair"]);
const STATUSES = new Set(["pending", "done", "skipped"]);

function parseDraft(payload) {
  if (typeof payload !== "object" || payload === null || Array.isArray(payload)) return null;
  const allowed = new Set(["ex", "logged", "status", "effort", "accum", "restEndsAt", "restTotal", "restNext", "restKind", "savedAt"]);
  if (Object.keys(payload).some((key) => !allowed.has(key))) return null;
  const ex = asInt(payload.ex, 0, 5);
  const logged = parseLogged(payload.logged);
  const effort = parseEffort(payload.effort);
  const accum = asInt(payload.accum, 0, 8 * 3600);
  const restTotal = asInt(payload.restTotal, 0, 3600);
  const savedAt = asInt(payload.savedAt, 0, 10_000_000_000_000);
  if (ex === null || !logged || !effort || accum === null || restTotal === null || savedAt === null) return null;
  if (!Array.isArray(payload.status) || payload.status.length !== 6 || payload.status.some((item) => typeof item !== "string" || !STATUSES.has(item))) return null;
  if (typeof payload.restNext !== "string" || payload.restNext.length > 80) return null;
  if (typeof payload.restKind !== "string" || !REST_KINDS.has(payload.restKind)) return null;
  let restEndsAt = payload.restEndsAt;
  if (restEndsAt !== null) {
    restEndsAt = asInt(restEndsAt, 0, 10_000_000_000_000);
    if (restEndsAt === null) return null;
  }
  return {
    ex,
    logged,
    status: payload.status.slice(),
    effort,
    accum,
    restEndsAt,
    restTotal,
    restNext: payload.restNext,
    restKind: payload.restKind,
    savedAt,
  };
}

function parseLogged(value) {
  if (!Array.isArray(value) || value.length !== 6) return null;
  const out = [];
  for (const item of value) {
    const n = asInt(item, 0, 80);
    if (n === null) return null;
    out.push(n);
  }
  return out;
}

function streakCount(dates, today) {
  if (!today || !dates.length) return 0;
  const set = new Set(dates);
  let cursor = set.has(today) ? today : prevDay(today);
  if (!set.has(cursor)) return 0;
  let n = 0;
  while (set.has(cursor)) {
    n += 1;
    cursor = prevDay(cursor);
  }
  return n;
}

function mapSession(row) {
  return {
    id: row.id,
    date: Number(row.date_ms),
    localDate: row.local_date,
    secs: row.secs,
    program: row.program,
    sets: row.sets,
    lifts: row.lifts,
    reps: row.reps,
    tonnage: row.tonnage,
    weights: row.weights,
    effort: row.effort,
    logged: row.logged,
  };
}

async function listHistory(sub, stage, program) {
  const { rows } = await pool.query(
    `SELECT id, program,
            (EXTRACT(EPOCH FROM done_at) * 1000)::bigint AS date_ms,
            to_char(local_date, 'YYYY-MM-DD') AS local_date,
            secs, sets, lifts, reps, tonnage, weights, effort, logged
     FROM sessions
     WHERE user_sub = $1 AND stage = $2 AND program = $3
     ORDER BY done_at DESC
     LIMIT 24`,
    [sub, stage, program],
  );
  return rows.map(mapSession);
}

async function programState(sub, stage, program) {
  const weights = await pool.query(
    `SELECT weights FROM program_weights WHERE user_sub = $1 AND stage = $2 AND program = $3`,
    [sub, stage, program],
  );
  const draft = await pool.query(
    `SELECT payload FROM session_drafts WHERE user_sub = $1 AND stage = $2 AND program = $3`,
    [sub, stage, program],
  );
  const totals = await pool.query(
    `SELECT COUNT(*)::int AS sessions, COALESCE(SUM(reps), 0)::int AS reps
     FROM sessions WHERE user_sub = $1 AND stage = $2 AND program = $3`,
    [sub, stage, program],
  );
  return {
    weights: weights.rows[0] ? weights.rows[0].weights : null,
    history: await listHistory(sub, stage, program),
    draft: draft.rows[0] ? draft.rows[0].payload : null,
    sessionCount: totals.rows[0].sessions,
    repsTotal: totals.rows[0].reps,
  };
}

async function noticeSeen(sub, stage, notice) {
  const { rows } = await pool.query(
    `SELECT 1 FROM user_notices WHERE user_sub = $1 AND stage = $2 AND notice = $3`,
    [sub, stage, notice],
  );
  return rows.length > 0;
}

async function exportBundle(sub, stage) {
  const sessions = await pool.query(
    `SELECT id, program,
            to_char(done_at AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"') AS done_at,
            to_char(local_date, 'YYYY-MM-DD') AS local_date,
            secs, sets, lifts, reps, tonnage, weights, effort, logged
     FROM sessions
     WHERE user_sub = $1 AND stage = $2
     ORDER BY done_at`,
    [sub, stage],
  );
  const weights = await pool.query(
    `SELECT program, weights, to_char(updated_at AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"') AS updated_at
     FROM program_weights WHERE user_sub = $1 AND stage = $2 ORDER BY program`,
    [sub, stage],
  );
  const drafts = await pool.query(
    `SELECT program, payload, to_char(updated_at AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"') AS updated_at
     FROM session_drafts WHERE user_sub = $1 AND stage = $2 ORDER BY program`,
    [sub, stage],
  );
  return {
    sessions: sessions.rows,
    weights: weights.rows,
    drafts: drafts.rows,
  };
}

function csvCell(value) {
  const text = value === null || value === undefined ? "" : typeof value === "object" ? JSON.stringify(value) : String(value);
  if (/[",\n\r]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

function toCsv(bundle) {
  const header = ["record_type", "program", "local_date", "done_at", "secs", "sets", "lifts", "reps", "tonnage", "weights", "effort", "logged", "payload", "updated_at"];
  const lines = [header.join(",")];
  for (const row of bundle.sessions) {
    lines.push([
      "session", row.program, row.local_date, row.done_at, row.secs, row.sets, row.lifts, row.reps, row.tonnage,
      row.weights, row.effort, row.logged, "", "",
    ].map(csvCell).join(","));
  }
  for (const row of bundle.weights) {
    lines.push(["weight", row.program, "", "", "", "", "", "", "", row.weights, "", "", "", row.updated_at].map(csvCell).join(","));
  }
  for (const row of bundle.drafts) {
    lines.push(["draft", row.program, "", "", "", "", "", "", "", "", "", "", row.payload, row.updated_at].map(csvCell).join(","));
  }
  return lines.join("\n") + "\n";
}

function sendDownload(res, filename, type, body) {
  const raw = Buffer.from(body);
  res.writeHead(200, {
    ...secureHeaders(),
    "content-type": type,
    "content-disposition": `attachment; filename="${filename}"`,
    "cache-control": "no-store",
    "content-length": raw.length,
  });
  res.end(raw);
}

async function streakFor(sub, stage, today) {
  const { rows } = await pool.query(
    `SELECT DISTINCT to_char(local_date, 'YYYY-MM-DD') AS d
     FROM sessions WHERE user_sub = $1 AND stage = $2
     ORDER BY d DESC`,
    [sub, stage],
  );
  return streakCount(rows.map((row) => row.d), today);
}

async function handleApi(req, res, url) {
  let identity;
  try {
    identity = await requireIdentity(req, { onFailure: "throw" });
  } catch (err) {
    if (err instanceof IdentityError) {
      sendJson(res, err.status, { error: err.reason });
      return;
    }
    throw err;
  }
  if (identity.kind !== "person") {
    sendJson(res, 403, { error: "person_required" });
    return;
  }
  const { sub, stage } = scopeOf(identity);
  const pathName = url.pathname;

  if (req.method === "GET" && pathName === "/api/state") {
    const today = url.searchParams.get("today");
    const programs = {};
    for (const program of PROGRAMS) programs[program] = await programState(sub, stage, program);
    sendJson(res, 200, {
      user: { name: identity.name || "" },
      streak: await streakFor(sub, stage, validDate(today) ? today : null),
      backupWarning: !(await noticeSeen(sub, stage, "backup")),
      programs,
    });
    return;
  }

  if (req.method === "POST" && pathName === "/api/notices") {
    const body = await readBody(req);
    if (body.notice !== "backup") return sendJson(res, 400, { error: "notice" });
    await pool.query(
      `INSERT INTO user_notices (user_sub, stage, notice)
       VALUES ($1, $2, 'backup')
       ON CONFLICT (user_sub, stage, notice) DO NOTHING`,
      [sub, stage],
    );
    sendJson(res, 200, { ok: true });
    return;
  }

  if (req.method === "GET" && (pathName === "/api/export.json" || pathName === "/api/export.csv")) {
    const bundle = await exportBundle(sub, stage);
    const slug = (identity.name || "export").toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 40) || "export";
    if (pathName.endsWith(".csv")) {
      sendDownload(res, `kettlebell-${slug}.csv`, "text/csv; charset=utf-8", toCsv(bundle));
    } else {
      sendDownload(
        res,
        `kettlebell-${slug}.json`,
        "application/json; charset=utf-8",
        JSON.stringify({ exportedAt: new Date().toISOString(), ...bundle }, null, 2),
      );
    }
    return;
  }

  if ((req.method === "PUT" || req.method === "POST") && pathName === "/api/draft") {
    const body = await readBody(req);
    if (!PROGRAMS.has(body.program)) return sendJson(res, 400, { error: "program" });
    if (body.payload === null) {
      await deleteDraft(sub, stage, body.program);
    } else {
      const draft = parseDraft(body.payload);
      if (!draft) return sendJson(res, 400, { error: "payload" });
      await putDraft(sub, stage, body.program, draft);
    }
    sendJson(res, 200, { ok: true });
    return;
  }

  if (req.method === "PUT" && pathName === "/api/weights") {
    const body = await readBody(req);
    const weights = parseWeights(body.weights);
    if (!PROGRAMS.has(body.program) || !weights) return sendJson(res, 400, { error: "weights" });
    await pool.query(
      `INSERT INTO program_weights (user_sub, stage, program, weights, updated_at)
       VALUES ($1, $2, $3, $4::jsonb, now())
       ON CONFLICT (user_sub, stage, program)
       DO UPDATE SET weights = EXCLUDED.weights, updated_at = now()`,
      [sub, stage, body.program, JSON.stringify(weights)],
    );
    sendJson(res, 200, { ok: true });
    return;
  }

  if (req.method === "POST" && pathName === "/api/sessions") {
    const body = await readBody(req);
    const weights = parseWeights(body.weights);
    const effort = parseEffort(body.effort);
    const logged = parseLogged(body.logged);
    const secs = asInt(body.secs, 0, 8 * 3600);
    const sets = asInt(body.sets, 0, 80);
    const lifts = asInt(body.lifts, 0, 6);
    const reps = asInt(body.reps, 0, 5000);
    const tonnage = asInt(body.tonnage, 0, 1_000_000);
    const doneAt = body.doneAt ? new Date(body.doneAt) : new Date();
    if (
      !PROGRAMS.has(body.program) ||
      !validDate(body.localDate) ||
      !weights ||
      !effort ||
      !logged ||
      secs === null ||
      sets === null ||
      lifts === null ||
      reps === null ||
      tonnage === null ||
      Number.isNaN(doneAt.getTime())
    ) {
      return sendJson(res, 400, { error: "session" });
    }
    const id = crypto.randomUUID();
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      await client.query(
        `INSERT INTO sessions
           (id, user_sub, stage, program, done_at, local_date, secs, sets, lifts, reps, tonnage, weights, effort, logged)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12::jsonb,$13::jsonb,$14::jsonb)`,
        [
          id, sub, stage, body.program, doneAt.toISOString(), body.localDate,
          secs, sets, lifts, reps, tonnage,
          JSON.stringify(weights), JSON.stringify(effort), JSON.stringify(logged),
        ],
      );
      await deleteDraft(sub, stage, body.program, client);
      await client.query("COMMIT");
    } catch (err) {
      await client.query("ROLLBACK");
      throw err;
    } finally {
      client.release();
    }
    sendJson(res, 200, {
      id,
      history: await listHistory(sub, stage, body.program),
      streak: await streakFor(sub, stage, body.localDate),
      program: await programState(sub, stage, body.program),
    });
    return;
  }

  const effortMatch = pathName.match(/^\/api\/sessions\/([0-9a-f-]{36})\/effort$/);
  if (req.method === "PUT" && effortMatch) {
    const body = await readBody(req);
    const effort = parseEffort(body.effort);
    if (!effort) return sendJson(res, 400, { error: "effort" });
    const updated = await pool.query(
      `UPDATE sessions SET effort = $1::jsonb
       WHERE id = $2 AND user_sub = $3 AND stage = $4`,
      [JSON.stringify(effort), effortMatch[1], sub, stage],
    );
    if (!updated.rowCount) return sendJson(res, 404, { error: "missing" });
    sendJson(res, 200, { ok: true });
    return;
  }

  sendJson(res, 404, { error: "not_found" });
}

function serveStatic(res, pathname) {
  const file = PUBLIC.get(pathname);
  if (!file) {
    sendJson(res, 404, { error: "not_found" });
    return;
  }
  const full = path.join(root, file);
  const body = fs.readFileSync(full);
  const ext = path.extname(file);
  res.writeHead(200, {
    ...secureHeaders(),
    "content-type": TYPES[ext] || "application/octet-stream",
    "cache-control": ext === ".html" ? "no-cache" : "public, max-age=3600",
    "content-length": body.length,
  });
  res.end(body);
}

await migrate();

const server = http.createServer(async (req, res) => {
  try {
    const guarded = writeGuard(req);
    if (guarded) {
      sendJson(res, guarded, { error: guarded === 415 ? "content_type" : "cross_origin" });
      return;
    }
    const url = new URL(req.url || "/", "http://127.0.0.1");
    if (url.pathname.startsWith("/api/")) {
      await handleApi(req, res, url);
      return;
    }
    if (req.method !== "GET" && req.method !== "HEAD") {
      sendJson(res, 405, { error: "method" });
      return;
    }
    serveStatic(res, url.pathname);
  } catch (err) {
    const status = err && err.status ? err.status : 500;
    if (!res.headersSent) sendJson(res, status, { error: status === 500 ? "server" : "bad_request" });
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("Kettlebell http://127.0.0.1:" + PORT);
});

import { createServer } from "node:http";
import { mkdir, readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { requireIdentity } from "./web/cursor/identity.ts";

const ROOT = fileURLToPath(new URL(".", import.meta.url));
const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.HOST || "0.0.0.0";

const PROGRAMS = {
  kettlebell: {
    id: "kettlebell",
    ex: [
      { name: "Swing kettlebell", sets: 4, reps: "15 rép.", repCount: 15, perSide: false, kg: 16 },
      { name: "Squat gobelet", sets: 3, reps: "12 rép.", repCount: 12, perSide: false, kg: 16 },
      { name: "Rowing à un bras", sets: 3, reps: "10 / côté", repCount: 10, perSide: true, kg: 16 },
      { name: "Développé épaulé", sets: 3, reps: "8 / côté", repCount: 8, perSide: true, kg: 12 },
      { name: "Levé turc", sets: 3, reps: "2–3 / côté", repCount: 2, perSide: true, kg: 12 },
      { name: "Moulin à vent", sets: 2, reps: "10 / côté", repCount: 10, perSide: true, kg: 8 },
    ],
  },
  gym: {
    id: "gym",
    ex: [
      { name: "Soulevé roumain", sets: 3, reps: "8–10 rép.", repCount: 8, perSide: false, kg: 40 },
      { name: "Développé haltères", sets: 3, reps: "8–10 rép.", repCount: 8, perSide: false, kg: 20 },
      { name: "Fente bulgare", sets: 3, reps: "8–10 / côté", repCount: 8, perSide: true, kg: 12 },
      { name: "Tirage vertical", sets: 3, reps: "8–10 rép.", repCount: 8, perSide: false, kg: 40 },
      { name: "Rowing assis", sets: 3, reps: "8–10 rép.", repCount: 8, perSide: false, kg: 40 },
      { name: "Développé épaules", sets: 3, reps: "8–10 rép.", repCount: 8, perSide: false, kg: 12 },
    ],
  },
};

const FILES = new Map([
  ["/", "index.html"],
  ["/index.html", "index.html"],
  ["/sw.js", "sw.js"],
  ["/manifest.webmanifest", "manifest.webmanifest"],
  ["/icon-180.png", "icon-180.png"],
  ["/icon-192.png", "icon-192.png"],
  ["/icon-512.png", "icon-512.png"],
]);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".png": "image/png",
};

let db;

function pair(value, fallback) {
  if (Array.isArray(value)) return [num(value[0], fallback), num(value[1] ?? value[0], fallback)];
  if (typeof value === "number") return [value, value];
  return [fallback, fallback];
}

function num(value, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.round(n * 2) / 2;
}

function cleanWeights(program, raw) {
  return program.ex.map((exercise, index) => {
    const [left, right] = pair(raw && raw[index], exercise.kg);
    return [clampKg(left, exercise.kg), clampKg(right, exercise.kg)];
  });
}

function clampKg(value, fallback) {
  if (!Number.isFinite(value) || value <= 0 || value > 400) return fallback;
  return value;
}

function summarize(program, logged, weights) {
  let sets = 0;
  let reps = 0;
  let tonnage = 0;
  let lifts = 0;
  const detail = program.ex.map((exercise, index) => {
    const taps = Math.max(0, Math.min(exercise.sets * (exercise.perSide ? 2 : 1), Math.floor(Number(logged[index]) || 0)));
    const per = exercise.perSide ? 2 : 1;
    const setsDone = Math.floor(taps / per);
    sets += setsDone;
    reps += setsDone * exercise.repCount * per;
    const kg = pair(weights[index], exercise.kg);
    if (taps) {
      if (!exercise.perSide) tonnage += taps * kg[0];
      else tonnage += (Math.ceil(taps / 2) * kg[0] + Math.floor(taps / 2) * kg[1]) / 2;
    }
    if (setsDone >= exercise.sets) lifts += 1;
    return {
      name: exercise.name,
      setsDone,
      sets: exercise.sets,
      reps: exercise.reps,
      kg,
    };
  });
  return { sets, reps, tonnage: Math.round(tonnage), lifts, detail };
}

function isoDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  const today = new Date();
  const local = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()));
  const diff = (date.getTime() - local.getTime()) / 86400000;
  if (diff > 1 || diff < -3660) return null;
  return value;
}

function serverToday() {
  const today = new Date();
  return today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
}

function asToday(value) {
  const iso = isoDate(value);
  if (!iso) return serverToday();
  const diff = (Date.parse(iso + "T00:00:00Z") - Date.parse(serverToday() + "T00:00:00Z")) / 86400000;
  if (Math.abs(diff) > 1) return serverToday();
  return iso;
}

function shiftIso(iso, days) {
  const date = new Date(Date.parse(iso + "T00:00:00Z") + days * 86400000);
  return date.toISOString().slice(0, 10);
}

function streakFrom(dates, todayIso) {
  const unique = [...new Set(dates)].sort();
  if (!unique.length) return { current: 0, best: 0 };
  let best = 1;
  let run = 1;
  for (let i = 1; i < unique.length; i++) {
    const prev = Date.parse(unique[i - 1] + "T00:00:00Z");
    const cur = Date.parse(unique[i] + "T00:00:00Z");
    if (cur - prev === 86400000) run += 1;
    else run = 1;
    if (run > best) best = run;
  }
  const anchor = todayIso || serverToday();
  const latest = unique[unique.length - 1];
  if (latest !== anchor && latest !== shiftIso(anchor, -1)) return { current: 0, best };
  let current = 1;
  for (let i = unique.length - 1; i > 0; i--) {
    const prev = Date.parse(unique[i - 1] + "T00:00:00Z");
    const cur = Date.parse(unique[i] + "T00:00:00Z");
    if (cur - prev !== 86400000) break;
    current += 1;
  }
  return { current, best };
}

function rowToSession(row) {
  const detail = row.detail || [];
  const weights = row.weights || [];
  return {
    id: Number(row.id),
    date: new Date(row.logged_at).getTime(),
    loggedOn: typeof row.logged_on === "string" ? row.logged_on.slice(0, 10) : row.logged_on.toISOString().slice(0, 10),
    secs: row.duration_secs,
    program: row.program,
    sets: row.sets_done,
    lifts: row.lifts_done,
    tonnage: row.tonnage,
    reps: row.reps,
    weights,
    effort: row.effort || [],
    detail,
  };
}

async function openDb() {
  const url = process.env.DATABASE_URL;
  if (url) {
    const { default: pg } = await import("pg");
    const pool = new pg.Pool({ connectionString: url, max: 4 });
    return {
      kind: "postgres",
      async query(sql, params = []) {
        const result = await pool.query(sql, params);
        return result.rows;
      },
      async exec(sql) {
        await pool.query(sql);
      },
    };
  }
  const { PGlite } = await import("@electric-sql/pglite");
  const dataDir = join(ROOT, ".data", "pglite");
  await mkdir(dataDir, { recursive: true });
  const pglite = new PGlite(dataDir);
  await pglite.waitReady;
  return {
    kind: "pglite",
    async query(sql, params = []) {
      const result = await pglite.query(sql, params);
      return result.rows;
    },
    async exec(sql) {
      await pglite.exec(sql);
    },
  };
}

async function migrate() {
  await db.exec(`
    CREATE TABLE IF NOT EXISTS loads (
      user_sub TEXT NOT NULL,
      stage TEXT NOT NULL,
      program TEXT NOT NULL,
      weights JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      PRIMARY KEY (user_sub, stage, program)
    );
    CREATE TABLE IF NOT EXISTS sessions (
      id BIGSERIAL PRIMARY KEY,
      user_sub TEXT NOT NULL,
      stage TEXT NOT NULL,
      program TEXT NOT NULL,
      logged_on DATE NOT NULL,
      logged_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      duration_secs INTEGER NOT NULL,
      sets_done INTEGER NOT NULL,
      lifts_done INTEGER NOT NULL,
      reps INTEGER NOT NULL,
      tonnage INTEGER NOT NULL,
      weights JSONB NOT NULL,
      effort JSONB NOT NULL,
      detail JSONB NOT NULL
    );
    CREATE INDEX IF NOT EXISTS sessions_owner_idx
      ON sessions (user_sub, stage, logged_on DESC, logged_at DESC);
  `);
}

async function viewerOf(req) {
  const identity = await requireIdentity(req, { onFailure: "throw" });
  return identity;
}

async function loadState(identity, today) {
  const loads = await db.query(
    "SELECT program, weights FROM loads WHERE user_sub = $1 AND stage = $2",
    [identity.sub, identity.stage],
  );
  const sessions = await db.query(
    `SELECT id, program, logged_on, logged_at, duration_secs, sets_done, lifts_done,
            reps, tonnage, weights, effort, detail
     FROM sessions
     WHERE user_sub = $1 AND stage = $2
     ORDER BY logged_at DESC
     LIMIT 80`,
    [identity.sub, identity.stage],
  );
  const dates = await db.query(
    "SELECT DISTINCT logged_on FROM sessions WHERE user_sub = $1 AND stage = $2",
    [identity.sub, identity.stage],
  );
  const byProgram = {};
  for (const id of Object.keys(PROGRAMS)) {
    const found = loads.find((row) => row.program === id);
    byProgram[id] = {
      weights: found ? found.weights : null,
      history: [],
    };
  }
  for (const row of sessions) {
    if (byProgram[row.program]) byProgram[row.program].history.push(rowToSession(row));
  }
  return {
    viewer: {
      name: identity.name || "",
      sub: identity.sub,
      simulated: identity.simulated === true,
    },
    streak: streakFrom(dates.map((row) => (typeof row.logged_on === "string" ? row.logged_on.slice(0, 10) : row.logged_on.toISOString().slice(0, 10))), today),
    programs: byProgram,
  };
}

async function saveWeights(identity, body) {
  const program = PROGRAMS[body && body.program];
  if (!program) return { error: "programme inconnu" };
  const weights = cleanWeights(program, body.weights);
  await db.query(
    `INSERT INTO loads (user_sub, stage, program, weights, updated_at)
     VALUES ($1, $2, $3, $4::jsonb, now())
     ON CONFLICT (user_sub, stage, program)
     DO UPDATE SET weights = EXCLUDED.weights, updated_at = now()`,
    [identity.sub, identity.stage, program.id, JSON.stringify(weights)],
  );
  return { ok: true, weights };
}

function cleanEffort(value, length) {
  const source = Array.isArray(value) ? value : [];
  return Array.from({ length }, (_, index) => {
    const effort = source[index];
    return effort === "easy" || effort === "right" || effort === "hard" ? effort : null;
  });
}

async function saveSession(identity, body) {
  const program = PROGRAMS[body && body.program];
  if (!program) return { error: "programme inconnu" };
  const loggedOn = isoDate(body.loggedOn);
  if (!loggedOn) return { error: "date invalide" };
  const weights = cleanWeights(program, body.weights);
  const logged = program.ex.map((_, index) => {
    const n = Math.floor(Number(body.logged && body.logged[index]) || 0);
    return Math.max(0, Math.min(n, program.ex[index].sets * (program.ex[index].perSide ? 2 : 1)));
  });
  if (!logged.some((n) => n > 0)) return { error: "séance vide" };
  const secs = Math.max(0, Math.min(6 * 3600, Math.floor(Number(body.secs) || 0)));
  const effort = cleanEffort(body.effort, program.ex.length);
  const summary = summarize(program, logged, weights);
  await db.query(
    `INSERT INTO sessions
      (user_sub, stage, program, logged_on, duration_secs, sets_done, lifts_done, reps, tonnage, weights, effort, detail)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb, $11::jsonb, $12::jsonb)`,
    [
      identity.sub,
      identity.stage,
      program.id,
      loggedOn,
      secs,
      summary.sets,
      summary.lifts,
      summary.reps,
      summary.tonnage,
      JSON.stringify(weights),
      JSON.stringify(effort),
      JSON.stringify(summary.detail),
    ],
  );
  await saveWeights(identity, { program: program.id, weights });
  const state = await loadState(identity, asToday(body.today || loggedOn));
  return { ok: true, history: state.programs[program.id].history, streak: state.streak };
}

async function saveEffort(identity, body) {
  const program = PROGRAMS[body && body.program];
  if (!program) return { error: "programme inconnu" };
  const effort = cleanEffort(body.effort, program.ex.length);
  const rows = await db.query(
    `UPDATE sessions SET effort = $4::jsonb
     WHERE id = (
       SELECT id FROM sessions
       WHERE user_sub = $1 AND stage = $2 AND program = $3
       ORDER BY logged_at DESC
       LIMIT 1
     )
     RETURNING id`,
    [identity.sub, identity.stage, program.id, JSON.stringify(effort)],
  );
  if (!rows.length) return { error: "aucune séance" };
  const state = await loadState(identity, asToday(body.today));
  return { ok: true, history: state.programs[program.id].history, streak: state.streak };
}

function send(res, status, body, type) {
  const payload = typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body);
  res.writeHead(status, {
    "content-type": type || "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
  });
  res.end(payload);
}

async function readBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 65536) throw new Error("payload trop gros");
    chunks.push(chunk);
  }
  if (!chunks.length) return {};
  const raw = Buffer.concat(chunks).toString("utf8");
  const parsed = JSON.parse(raw);
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error("json");
  return parsed;
}

async function handleApi(req, res) {
  let identity;
  try {
    identity = await viewerOf(req);
  } catch (error) {
    const status = error && error.status === 403 ? 403 : 401;
    send(res, status, { error: status === 401 ? "unauthorized" : "forbidden" });
    return;
  }
  try {
    const url = new URL(req.url, "http://localhost");
    if (req.method === "GET" && url.pathname === "/api/state") {
      send(res, 200, await loadState(identity, asToday(url.searchParams.get("today"))));
      return;
    }
    const body = req.method === "GET" ? {} : await readBody(req);
    if (req.method === "PUT" && url.pathname === "/api/weights") {
      const result = await saveWeights(identity, body);
      send(res, result.error ? 400 : 200, result);
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/sessions") {
      const result = await saveSession(identity, body);
      send(res, result.error ? 400 : 201, result);
      return;
    }
    if (req.method === "PATCH" && url.pathname === "/api/sessions/latest") {
      const result = await saveEffort(identity, body);
      send(res, result.error ? 400 : 200, result);
      return;
    }
    send(res, 404, { error: "introuvable" });
  } catch (error) {
    console.error(error);
    send(res, 400, { error: "requête refusée" });
  }
}

async function handleStatic(req, res) {
  const url = new URL(req.url, "http://localhost");
  const name = FILES.get(url.pathname);
  if (!name || req.method !== "GET" && req.method !== "HEAD") {
    send(res, 404, { error: "introuvable" });
    return;
  }
  const path = normalize(join(ROOT, name));
  if (!path.startsWith(ROOT)) {
    send(res, 404, { error: "introuvable" });
    return;
  }
  const file = await readFile(path);
  const type = TYPES[extname(name)] || "application/octet-stream";
  res.writeHead(200, {
    "content-type": type,
    "cache-control": name === "index.html" || name === "sw.js" ? "no-cache" : "public, max-age=86400",
    "x-content-type-options": "nosniff",
  });
  res.end(req.method === "HEAD" ? undefined : file);
}

const server = createServer((req, res) => {
  const url = new URL(req.url || "/", "http://localhost");
  const task = url.pathname.startsWith("/api/") ? handleApi(req, res) : handleStatic(req, res);
  task.catch((error) => {
    console.error(error);
    if (!res.headersSent) send(res, 500, { error: "erreur interne" });
    else res.end();
  });
});

await (async () => {
  db = await openDb();
  await migrate();
  await new Promise((resolve) => server.listen(PORT, HOST, resolve));
  console.log(`kettlebell http://${HOST}:${PORT} db=${db.kind}`);
})();

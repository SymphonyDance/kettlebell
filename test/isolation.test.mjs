import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import path from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";

process.env.DATABASE_URL = "postgresql:///kettlebell?host=/var/run/postgresql";
process.env.KETTLEBELL_DEV = "1";
delete process.env.CURSOR_APP_ID;
delete process.env.VERCEL;

after(async () => {
  const { pool } = await import("../db.js");
  await pool.end();
});

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const weights = [[16, 16], [16, 16], [16, 16], [12, 12], [12, 12], [8, 8]];
const effort = [null, null, null, null, null, null];
const logged = [1, 0, 0, 0, 0, 0];

function row(program, localDate) {
  return {
    program,
    doneAt: localDate + "T15:00:00.000Z",
    localDate,
    secs: 60,
    sets: 1,
    lifts: 1,
    reps: 15,
    tonnage: 16,
    weights,
    effort,
    logged,
  };
}

test("deux personnes et deux étapes ne se voient pas", async () => {
  process.env.DATABASE_URL = "postgresql:///kettlebell?host=/var/run/postgresql";
  process.env.KETTLEBELL_DEV = "1";
  delete process.env.CURSOR_APP_ID;
  delete process.env.VERCEL;
  const { deleteDraft, putDraft, listDrafts, insertSession, sessionsFor, exportBundle, pool } = await import("../store.js").then(async (store) => {
    const db = await import("../db.js");
    return { ...store, pool: db.pool };
  });
  const subs = ["iso-a", "iso-b"];
  await pool.query("DELETE FROM sessions WHERE user_sub = ANY($1)", [subs]);
  await pool.query("DELETE FROM session_drafts WHERE user_sub = ANY($1)", [subs]);
  try {
    const aProd = await insertSession("iso-a", "production", row("kettlebell", "2026-12-10"));
    const aPrev = await insertSession("iso-a", "preview", row("kettlebell", "2026-12-11"));
    const bProd = await insertSession("iso-b", "production", row("gym", "2026-12-12"));

    const seenA = (await sessionsFor("iso-a", "production")).map((item) => item.id);
    const seenPreview = (await sessionsFor("iso-a", "preview")).map((item) => item.id);
    const seenB = (await sessionsFor("iso-b", "production")).map((item) => item.id);
    assert.deepEqual(seenA, [aProd]);
    assert.deepEqual(seenPreview, [aPrev]);
    assert.deepEqual(seenB, [bProd]);

    const exported = await exportBundle("iso-a", "production");
    assert.deepEqual(exported.sessions.map((item) => item.id), [aProd]);
    assert.equal(exported.drafts.length, 0);

    const draft = {
      ex: 0,
      logged,
      status: ["pending", "pending", "pending", "pending", "pending", "pending"],
      effort,
      accum: 0,
      restEndsAt: null,
      restTotal: 0,
      restNext: "Swing au kettlebell — série 2",
      restKind: "set",
      savedAt: 1,
    };
    await putDraft("iso-a", "production", "kettlebell", draft);
    await putDraft("iso-a", "preview", "kettlebell", draft);
    await putDraft("iso-b", "production", "kettlebell", draft);
    await putDraft("iso-a", "production", "gym", draft);

    const removed = await deleteDraft("iso-a", "production", "kettlebell");
    assert.equal(removed, 1);
    const leftA = await listDrafts("iso-a", "production");
    const leftPreview = await listDrafts("iso-a", "preview");
    const leftB = await listDrafts("iso-b", "production");
    assert.deepEqual(leftA.map((item) => item.program), ["gym"]);
    assert.deepEqual(leftPreview.map((item) => item.program), ["kettlebell"]);
    assert.deepEqual(leftB.map((item) => item.program), ["kettlebell"]);
  } finally {
    await pool.query("DELETE FROM sessions WHERE user_sub = ANY($1)", [subs]);
    await pool.query("DELETE FROM session_drafts WHERE user_sub = ANY($1)", [subs]);
  }
});

test("l'export HTTP ne contient que la personne connectée", async () => {
  const port = 4183;
  const env = {
    ...process.env,
    PORT: String(port),
    DATABASE_URL: "postgresql:///kettlebell?host=/var/run/postgresql",
    KETTLEBELL_DEV: "1",
  };
  delete env.CURSOR_APP_ID;
  delete env.VERCEL;
  const child = spawn(process.execPath, ["server.js"], { cwd: root, env });
  let out = "";
  child.stdout.on("data", (chunk) => {
    out += chunk;
  });
  child.stderr.on("data", (chunk) => {
    out += chunk;
  });
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      child.kill("SIGKILL");
      reject(new Error(out));
    }, 8000);
    child.stdout.on("data", () => {
      if (out.includes("Kettlebell http")) {
        clearTimeout(timer);
        resolve();
      }
    });
    child.on("exit", (code) => {
      clearTimeout(timer);
      reject(new Error("sortie " + code + "\n" + out));
    });
  });
  const { insertSession, pool } = await import("../store.js").then(async (store) => {
    const db = await import("../db.js");
    return { ...store, pool: db.pool };
  });
  const hidden = await insertSession("iso-hidden", "production", row("kettlebell", "2026-12-09"));
  const mine = await insertSession("user:0", "production", row("kettlebell", "2026-12-08"));
  try {
    const res = await fetch("http://127.0.0.1:" + port + "/api/export.json", {
      headers: { "sec-fetch-site": "same-origin" },
    });
    assert.equal(res.status, 200);
    const body = await res.json();
    const ids = body.sessions.map((item) => item.id);
    assert.equal(ids.includes(mine), true);
    assert.equal(ids.includes(hidden), false);
    assert.equal(JSON.stringify(body).includes("iso-hidden"), false);
  } finally {
    await pool.query("DELETE FROM sessions WHERE id = ANY($1)", [[hidden, mine]]);
    child.kill("SIGTERM");
  }
});

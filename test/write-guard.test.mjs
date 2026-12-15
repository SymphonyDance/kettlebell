import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { writeGuard } from "../guards.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("POST, PUT et DELETE exigent JSON et same-origin", () => {
  assert.equal(writeGuard({ method: "GET", headers: {} }), null);
  assert.equal(writeGuard({ method: "PATCH", headers: {} }), 415);
  assert.equal(writeGuard({ method: "POST", headers: {} }), 415);
  assert.equal(writeGuard({ method: "PUT", headers: { "content-type": "text/plain" } }), 415);
  assert.equal(writeGuard({ method: "DELETE", headers: { "content-type": "application/json" } }), null);
  assert.equal(
    writeGuard({
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8", "sec-fetch-site": "cross-site" },
    }),
    403,
  );
  assert.equal(
    writeGuard({
      method: "PUT",
      headers: { "content-type": "application/json", "sec-fetch-site": "same-site" },
    }),
    403,
  );
  assert.equal(
    writeGuard({
      method: "POST",
      headers: { "content-type": "application/json", "sec-fetch-site": "same-origin" },
    }),
    null,
  );
    assert.equal(
    writeGuard({ method: "DELETE", headers: { "content-type": "application/json", "sec-fetch-site": "none" } }),
    403,
  );
  assert.equal(
    writeGuard({
      method: "PATCH",
      headers: { "content-type": "application/json", "sec-fetch-site": "cross-site" },
    }),
    403,
  );
});

test("le serveur refuse les écritures mal formées", async () => {
  const port = 4181;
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
  const ready = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      child.kill("SIGKILL");
      reject(new Error("démarrage impossible\n" + out));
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
  assert.equal(ready, undefined);
  const base = "http://127.0.0.1:" + port;
  try {
    const bare = await fetch(base + "/api/notices", { method: "POST", body: "{}" });
    assert.equal(bare.status, 415);
    const cross = await fetch(base + "/api/notices", {
      method: "PUT",
      headers: { "content-type": "application/json", "sec-fetch-site": "cross-site" },
      body: "{}",
    });
    assert.equal(cross.status, 403);
    const removed = await fetch(base + "/api/notices", {
      method: "DELETE",
      headers: { "sec-fetch-site": "same-origin" },
    });
    assert.equal(removed.status, 415);
    const ok = await fetch(base + "/api/notices", {
      method: "POST",
      headers: { "content-type": "application/json", "sec-fetch-site": "same-origin" },
      body: JSON.stringify({ notice: "nope" }),
    });
    assert.equal(ok.status, 400);
    const empty = await fetch(base + "/api/draft", {
      method: "PUT",
      headers: { "content-type": "application/json", "sec-fetch-site": "same-origin" },
      body: "null",
    });
    assert.equal(empty.status, 400);
    const badDraft = await fetch(base + "/api/draft", {
      method: "PUT",
      headers: { "content-type": "application/json", "sec-fetch-site": "same-origin" },
      body: JSON.stringify({
        program: "kettlebell",
        payload: { restNext: 12, logged: ["x", "y", "z", "a", "b", "c"] },
      }),
    });
    assert.equal(badDraft.status, 400);
    const patched = await fetch(base + "/api/draft", {
      method: "PATCH",
      headers: { "sec-fetch-site": "same-origin" },
      body: "{}",
    });
    assert.equal(patched.status, 415);
    const page = await fetch(base + "/");
    const csp = page.headers.get("content-security-policy") || "";
    assert.match(csp, /default-src 'self'/);
    assert.doesNotMatch(csp, /https?:\/\//);
  } finally {
    child.kill("SIGTERM");
  }
});

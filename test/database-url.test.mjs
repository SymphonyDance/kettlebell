import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("refuse de démarrer sans DATABASE_URL", async () => {
  const env = { ...process.env };
  delete env.DATABASE_URL;
  const child = spawn(process.execPath, ["server.js"], { cwd: root, env });
  let out = "";
  child.stdout.on("data", (chunk) => {
    out += chunk;
  });
  child.stderr.on("data", (chunk) => {
    out += chunk;
  });
  const code = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      child.kill("SIGKILL");
      reject(new Error("le serveur est resté vivant sans DATABASE_URL\n" + out));
    }, 4000);
    child.on("exit", (status) => {
      clearTimeout(timer);
      resolve(status);
    });
  });
  assert.notEqual(code, 0);
  assert.match(out, /DATABASE_URL est absent/);
  assert.match(out, /Démarrage refusé/);
  assert.match(out, /Aucun stockage local, en mémoire ou public/);
  assert.doesNotMatch(out, /Kettlebell http/);
});

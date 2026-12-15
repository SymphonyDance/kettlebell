import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import path from "node:path";
import test from "node:test";
import { pathToFileURL, fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("refuse de démarrer sans CURSOR_APP_ID ni KETTLEBELL_DEV=1", async () => {
  const env = { ...process.env, DATABASE_URL: "postgres://127.0.0.1:1/unused" };
  delete env.CURSOR_APP_ID;
  delete env.KETTLEBELL_DEV;
  delete env.VERCEL;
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
      reject(new Error("le serveur est resté vivant sans CURSOR_APP_ID\n" + out));
    }, 4000);
    child.on("exit", (status) => {
      clearTimeout(timer);
      resolve(status);
    });
  });
  assert.notEqual(code, 0);
  assert.match(out, /CURSOR_APP_ID est absent/);
  assert.match(out, /KETTLEBELL_DEV=1/);
  assert.match(out, /Démarrage refusé/);
  assert.doesNotMatch(out, /Kettlebell http/);
});

test("le helper de plateforme simule seulement hors déploiement", async () => {
  const code = `
    const { getIdentity } = await import(${JSON.stringify(pathToFileURL(path.join(root, "cursor/identity.js")).href)});
    delete process.env.KETTLEBELL_DEV;
    delete process.env.CURSOR_APP_ID;
    delete process.env.VERCEL;
    const local = await getIdentity({ headers: {} });
    if (!local.verified || !local.simulated || local.kind !== "person") {
      throw new Error("le helper de plateforme doit simuler hors déploiement");
    }
    process.env.CURSOR_APP_ID = "app_test";
    const deployed = await getIdentity({ headers: {} });
    if (deployed.verified) throw new Error("déployé sans jeton");
  `;
  const env = { ...process.env };
  delete env.KETTLEBELL_DEV;
  delete env.CURSOR_APP_ID;
  delete env.VERCEL;
  const child = spawn(process.execPath, ["--input-type=module", "-e", code], { cwd: root, env });
  let out = "";
  child.stdout.on("data", (chunk) => {
    out += chunk;
  });
  child.stderr.on("data", (chunk) => {
    out += chunk;
  });
  const status = await new Promise((resolve) => child.on("exit", resolve));
  assert.equal(status, 0, out);
});

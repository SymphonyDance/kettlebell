import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const root = path.dirname(fileURLToPath(import.meta.url));

function trimmed(value) {
  return typeof value === "string" ? value.trim() : "";
}

function databaseUrl() {
  const value = trimmed(process.env.DATABASE_URL);
  if (!value) {
    console.error(
      "DATABASE_URL est absent. Démarrage refusé : les données doivent rester dans la base de l'app. Aucun stockage local, en mémoire ou public n'est utilisé.",
    );
    process.exit(1);
  }
  const appId = trimmed(process.env.CURSOR_APP_ID);
  const dev = trimmed(process.env.KETTLEBELL_DEV);
  if (!appId && dev !== "1") {
    console.error(
      "CURSOR_APP_ID est absent. Démarrage refusé : le visiteur simulé exige KETTLEBELL_DEV=1. Aucun visiteur de développement n'est activé.",
    );
    process.exit(1);
  }
  return value;
}

const connectionString = databaseUrl();

export const pool = new pg.Pool({ connectionString, max: 5 });

export async function migrate() {
  const sql = fs.readFileSync(path.join(root, "migrations", "001_init.sql"), "utf8");
  await pool.query(sql);
}

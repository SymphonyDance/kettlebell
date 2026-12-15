import { pool } from "./db.js";

export async function deleteDraft(sub, stage, program, db = pool) {
  const result = await db.query(
    `DELETE FROM session_drafts WHERE user_sub = $1 AND stage = $2 AND program = $3`,
    [sub, stage, program],
  );
  return result.rowCount;
}

export async function putDraft(sub, stage, program, payload, db = pool) {
  await db.query(
    `INSERT INTO session_drafts (user_sub, stage, program, payload, updated_at)
     VALUES ($1, $2, $3, $4::jsonb, now())
     ON CONFLICT (user_sub, stage, program)
     DO UPDATE SET payload = EXCLUDED.payload, updated_at = now()`,
    [sub, stage, program, JSON.stringify(payload)],
  );
}

export async function listDrafts(sub, stage, db = pool) {
  const { rows } = await db.query(
    `SELECT program, payload FROM session_drafts WHERE user_sub = $1 AND stage = $2 ORDER BY program`,
    [sub, stage],
  );
  return rows;
}

export async function insertSession(sub, stage, row, db = pool) {
  const id = row.id || crypto.randomUUID();
  await db.query(
    `INSERT INTO sessions
       (id, user_sub, stage, program, done_at, local_date, secs, sets, lifts, reps, tonnage, weights, effort, logged)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12::jsonb,$13::jsonb,$14::jsonb)`,
    [
      id, sub, stage, row.program, row.doneAt, row.localDate,
      row.secs, row.sets, row.lifts, row.reps, row.tonnage,
      JSON.stringify(row.weights), JSON.stringify(row.effort), JSON.stringify(row.logged),
    ],
  );
  return id;
}

export async function sessionsFor(sub, stage, db = pool) {
  const { rows } = await db.query(
    `SELECT id, program, to_char(local_date, 'YYYY-MM-DD') AS local_date
     FROM sessions WHERE user_sub = $1 AND stage = $2 ORDER BY done_at`,
    [sub, stage],
  );
  return rows;
}

export async function exportBundle(sub, stage, db = pool) {
  const sessions = await sessionsFor(sub, stage, db);
  const weights = await db.query(
    `SELECT program FROM program_weights WHERE user_sub = $1 AND stage = $2`,
    [sub, stage],
  );
  const drafts = await listDrafts(sub, stage, db);
  return { sessions, weights: weights.rows, drafts };
}

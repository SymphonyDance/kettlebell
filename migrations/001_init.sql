-- Progression de l'app, une ligne par personne connectée (identity.sub)
-- et par étape (production ou preview). Le preview ne mélange pas ses données
-- avec la base de production.

CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  user_sub TEXT NOT NULL,
  stage TEXT NOT NULL,
  program TEXT NOT NULL,
  done_at TIMESTAMPTZ NOT NULL,
  local_date DATE NOT NULL,
  secs INTEGER NOT NULL,
  sets INTEGER NOT NULL,
  lifts INTEGER NOT NULL,
  reps INTEGER NOT NULL,
  tonnage INTEGER NOT NULL,
  weights JSONB NOT NULL,
  effort JSONB NOT NULL,
  logged JSONB NOT NULL
);

CREATE INDEX IF NOT EXISTS sessions_lookup
  ON sessions (user_sub, stage, program, done_at DESC);

CREATE INDEX IF NOT EXISTS sessions_days
  ON sessions (user_sub, stage, local_date DESC);

CREATE TABLE IF NOT EXISTS program_weights (
  user_sub TEXT NOT NULL,
  stage TEXT NOT NULL,
  program TEXT NOT NULL,
  weights JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_sub, stage, program)
);

CREATE TABLE IF NOT EXISTS session_drafts (
  user_sub TEXT NOT NULL,
  stage TEXT NOT NULL,
  program TEXT NOT NULL,
  payload JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_sub, stage, program)
);

CREATE TABLE IF NOT EXISTS user_notices (
  user_sub TEXT NOT NULL,
  stage TEXT NOT NULL,
  notice TEXT NOT NULL,
  seen_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_sub, stage, notice)
);

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  name text NOT NULL,
  role text NOT NULL CHECK (role IN ('employee', 'manager')),
  language text NOT NULL DEFAULT 'ru' CHECK (language IN ('ru', 'uz')),
  streak integer DEFAULT 0,
  manager_id uuid REFERENCES users(id),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE recordings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id),
  transcript text,
  audio_url text,
  duration_seconds integer,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE mistakes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  recording_id uuid REFERENCES recordings(id),
  user_id uuid NOT NULL REFERENCES users(id),
  type text NOT NULL,
  description text NOT NULL,
  moment_timestamp integer,
  script_fragment text,
  severity text CHECK (severity IN ('low', 'medium', 'high')),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE lessons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id),
  mistake_id uuid REFERENCES mistakes(id),
  world_best_practice text NOT NULL,
  bank_top_practice text NOT NULL,
  personal_note text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id),
  lesson_id uuid REFERENCES lessons(id),
  skill_scores jsonb,
  summary text,
  daily_tip text,
  completed_at timestamptz,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE practice_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid NOT NULL REFERENCES sessions(id),
  role text NOT NULL CHECK (role IN ('ai_client', 'employee')),
  content text NOT NULL,
  created_at timestamptz DEFAULT now()
);

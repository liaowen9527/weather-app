CREATE TABLE IF NOT EXISTS workflow_definitions (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  scope_summary TEXT NOT NULL,
  excluded_behaviors TEXT NOT NULL DEFAULT '[]',
  target_time_reduction_percent INTEGER NOT NULL DEFAULT 20,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS workflow_sessions (
  id TEXT PRIMARY KEY NOT NULL,
  workflow_id TEXT NOT NULL,
  user_key TEXT,
  status TEXT NOT NULL,
  current_step TEXT NOT NULL,
  progress_payload TEXT NOT NULL DEFAULT '{}',
  started_at INTEGER NOT NULL,
  last_saved_at INTEGER NOT NULL,
  completed_at INTEGER,
  resume_available_until INTEGER,
  FOREIGN KEY (workflow_id) REFERENCES workflow_definitions(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS workflow_events (
  id TEXT PRIMARY KEY NOT NULL,
  session_id TEXT NOT NULL,
  event_type TEXT NOT NULL,
  step_id TEXT,
  occurred_at INTEGER NOT NULL,
  metadata TEXT NOT NULL DEFAULT '{}',
  FOREIGN KEY (session_id) REFERENCES workflow_sessions(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS user_feedback_states (
  id TEXT PRIMARY KEY NOT NULL,
  session_id TEXT NOT NULL,
  state TEXT NOT NULL,
  message TEXT NOT NULL,
  next_action_label TEXT,
  next_action_target TEXT,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (session_id) REFERENCES workflow_sessions(id) ON DELETE CASCADE
);

CREATE UNIQUE INDEX IF NOT EXISTS user_feedback_states_session_id_idx
  ON user_feedback_states(session_id);

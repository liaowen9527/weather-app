import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

import Database from "better-sqlite3";
import { drizzle, type BetterSQLite3Database } from "drizzle-orm/better-sqlite3";

import * as schema from "./schema/index";

export type AppDatabase = BetterSQLite3Database<typeof schema>;

let sqlite: Database.Database | undefined;
let db: AppDatabase | undefined;

function getDatabasePath() {
  return resolve(process.cwd(), process.env.DATABASE_PATH || "./data/workflow.sqlite");
}

function ensureDatabaseDirectory() {
  mkdirSync(dirname(getDatabasePath()), { recursive: true });
}

export function getSqliteClient() {
  if (!sqlite) {
    ensureDatabaseDirectory();
    sqlite = new Database(getDatabasePath());
    sqlite.pragma("foreign_keys = ON");
    sqlite.pragma("journal_mode = WAL");
  }

  return sqlite;
}

export function getDb() {
  if (!db) {
    db = drizzle(getSqliteClient(), { schema });
  }

  return db;
}

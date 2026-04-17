import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

import { getSqliteClient } from "../db/client";

const MIGRATION_TABLE = "__schema_migrations";

function ensureMigrationTable() {
  const sqlite = getSqliteClient();
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS ${MIGRATION_TABLE} (
      name TEXT PRIMARY KEY NOT NULL,
      executed_at INTEGER NOT NULL
    )
  `);
}

function getPendingMigrationFiles() {
  const sqlite = getSqliteClient();
  const migrationDir = resolve(process.cwd(), "db/migrations");
  const executedRows = sqlite
    .prepare(`SELECT name FROM ${MIGRATION_TABLE}`)
    .all() as Array<{ name: string }>;
  const executed = new Set(executedRows.map((row) => row.name));

  return readdirSync(migrationDir)
    .filter((fileName) => fileName.endsWith(".sql"))
    .sort()
    .filter((fileName) => !executed.has(fileName));
}

function runMigration(fileName: string) {
  const sqlite = getSqliteClient();
  const migrationPath = join(process.cwd(), "db/migrations", fileName);
  const sql = readFileSync(migrationPath, "utf8");

  const transaction = sqlite.transaction(() => {
    sqlite.exec(sql);
    sqlite
      .prepare(`INSERT INTO ${MIGRATION_TABLE} (name, executed_at) VALUES (?, ?)`)
      .run(fileName, Date.now());
  });

  transaction();
}

ensureMigrationTable();

const pendingMigrations = getPendingMigrationFiles();

if (pendingMigrations.length === 0) {
  console.log("No pending migrations.");
  process.exit(0);
}

for (const fileName of pendingMigrations) {
  runMigration(fileName);
  console.log(`Applied migration: ${fileName}`);
}

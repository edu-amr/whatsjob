import { mkdirSync } from "node:fs";
import { join } from "node:path";

import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";

import * as schema from "./schema";

export type AppDatabase = ReturnType<typeof createDatabase>;

export const storageDir = () => process.env.STORAGE_DIR ?? "storage";

export function createDatabase(filename: string) {
  const client = new Database(filename);
  client.pragma("journal_mode = WAL");
  client.pragma("foreign_keys = ON");

  const database = drizzle(client, { schema });
  migrate(database, { migrationsFolder: "db/migrations" });

  return database;
}

let database: AppDatabase | undefined;

export function getDatabase() {
  if (!database) {
    mkdirSync(storageDir(), { recursive: true });
    database = createDatabase(join(storageDir(), "whatsjob.db"));
  }

  return database;
}

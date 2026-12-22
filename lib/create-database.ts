import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";

import * as schema from "@/config/database-schema";

export function createDatabase(filename: string) {
  const client = new Database(filename);
  client.pragma("journal_mode = WAL");
  client.pragma("foreign_keys = ON");

  const database = drizzle(client, { schema });
  migrate(database, { migrationsFolder: "drizzle" });

  return database;
}

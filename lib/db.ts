import { mkdirSync } from "node:fs";
import { join } from "node:path";

import { createDatabase } from "./create-database";

const storageDir = process.env.STORAGE_DIR ?? "storage";

let database: ReturnType<typeof createDatabase> | undefined;

export function getDatabase() {
  if (!database) {
    mkdirSync(storageDir, { recursive: true });
    database = createDatabase(join(storageDir, "whatsjob.db"));
  }

  return database;
}

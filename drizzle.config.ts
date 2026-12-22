import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "sqlite",
  schema: "./config/database-schema.ts",
  out: "./drizzle",
});

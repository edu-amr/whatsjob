import { sql } from "drizzle-orm";
import { integer, primaryKey, sqliteTable, text } from "drizzle-orm/sqlite-core";

const createdAt = () =>
  integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`);

export const subscribers = sqliteTable("subscribers", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  chatId: text("chat_id").notNull().unique(),
  phone: text("phone").unique(),
  name: text("name"),
  area: text("area"),
  level: text("level", { enum: ["junior", "pleno", "senior"] }),
  remoteOnly: integer("remote_only", { mode: "boolean" }).notNull().default(false),
  createdAt: createdAt(),
});

export const jobs = sqliteTable("jobs", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  company: text("company"),
  location: text("location"),
  mode: text("mode", { enum: ["remote", "hybrid", "onsite"] }),
  level: text("level", { enum: ["junior", "pleno", "senior"] }),
  description: text("description"),
  url: text("url").notNull().unique(),
  source: text("source").notNull(),
  publishedAt: integer("published_at", { mode: "timestamp" }).notNull(),
  createdAt: createdAt(),
});

export const deliveries = sqliteTable(
  "deliveries",
  {
    subscriberId: integer("subscriber_id")
      .notNull()
      .references(() => subscribers.id, { onDelete: "cascade" }),
    jobId: integer("job_id")
      .notNull()
      .references(() => jobs.id, { onDelete: "cascade" }),
    sentAt: createdAt(),
  },
  (table) => [primaryKey({ columns: [table.subscriberId, table.jobId] })],
);

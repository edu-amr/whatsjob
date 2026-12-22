import { eq, or } from "drizzle-orm";

import type { AppDatabase } from "@/db/client";
import { deliveries, subscribers } from "@/db/schema";
import { searchJobs } from "@/jobs/queries";
import type { JobFilters } from "@/jobs/types";

export type Chat = { id: string; phone: string | null; name: string | null };
export type Subscriber = typeof subscribers.$inferSelect;

export function listSubscribers(database: AppDatabase) {
  return database.select().from(subscribers).all();
}

export function saveSubscriber(database: AppDatabase, chat: Chat, filters: JobFilters) {
  const values = {
    phone: chat.phone,
    name: chat.name,
    area: filters.terms,
    level: filters.level,
    remoteOnly: filters.remoteOnly,
  };

  return database
    .insert(subscribers)
    .values({ chatId: chat.id, ...values })
    .onConflictDoUpdate({ target: subscribers.chatId, set: values })
    .returning()
    .get();
}

export function removeSubscriber(database: AppDatabase, chat: Chat) {
  const sameChat = eq(subscribers.chatId, chat.id);
  const condition = chat.phone ? or(sameChat, eq(subscribers.phone, chat.phone)) : sameChat;

  return database.delete(subscribers).where(condition).run().changes > 0;
}

export function recordDeliveries(database: AppDatabase, subscriberId: number, jobIds: number[]) {
  if (jobIds.length === 0) return;

  database
    .insert(deliveries)
    .values(jobIds.map((jobId) => ({ subscriberId, jobId })))
    .onConflictDoNothing()
    .run();
}

export function findPendingJobs(database: AppDatabase, subscriber: Subscriber) {
  const rows = database
    .select()
    .from(deliveries)
    .where(eq(deliveries.subscriberId, subscriber.id))
    .all();
  const sent = new Set(rows.map((delivery) => delivery.jobId));
  const { area: terms, level, remoteOnly } = subscriber;

  return searchJobs(database, { terms, level, remoteOnly }).filter((job) => !sent.has(job.id));
}

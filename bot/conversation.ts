import type { ModelMessage } from "ai";

import type { AppDatabase } from "@/db/client";
import { detectLevel, detectMode } from "@/jobs/classify";
import { formatMessage } from "@/jobs/format";
import { saveJobs, searchJobs } from "@/jobs/queries";
import { createSlug, normalizeText } from "@/jobs/text";
import type { JobFilters } from "@/jobs/types";

import { type Intent, understand } from "./intent";
import { isSamePhone } from "./phone";
import { REPLIES, SHORTCUTS } from "./replies";
import { type Chat, recordDeliveries, removeSubscriber, saveSubscriber } from "./subscribers";

export type Memory = {
  history: ModelMessage[];
  offer: { filters: JobFilters; jobIds: number[] } | null;
};

const ACCEPTED_OFFER = /^((sim|quero|pode( ser)?|aceito|claro)[\s,]*)+( por favor)?[.!]*$/;
const HISTORY_SIZE = 6;
const RESULTS = 5;

function addJob(database: AppDatabase, command: string) {
  const [title, url] = command
    .replace(/^adicionar\s+/i, "")
    .split("|")
    .map((part) => part.trim());

  if (!title || !url || !/^https?:\/\/\S+$/.test(url)) return REPLIES.jobRejected;

  const saved = saveJobs(database, [
    {
      slug: createSlug(title, url),
      title,
      url,
      level: detectLevel(title),
      mode: detectMode(title),
      source: "manual",
      publishedAt: new Date(),
    },
  ]);

  return saved ? REPLIES.jobAdded : REPLIES.jobRejected;
}

function subscribe(database: AppDatabase, chat: Chat, memory: Memory, filters: JobFilters) {
  const subscriber = saveSubscriber(database, chat, memory.offer?.filters ?? filters);
  recordDeliveries(database, subscriber.id, memory.offer?.jobIds ?? []);
  memory.offer = null;

  return [REPLIES.subscribed];
}

function search(database: AppDatabase, memory: Memory, { terms, level, remoteOnly }: Intent) {
  const filters = { terms, level, remoteOnly };
  const found = searchJobs(database, filters).slice(0, RESULTS);
  memory.offer = { filters, jobIds: found.map((job) => job.id) };
  const result = found.length ? formatMessage("Achei estas vagas:", found) : REPLIES.noJobs;

  return [result, REPLIES.offer];
}

function reply(database: AppDatabase, chat: Chat, memory: Memory, intent: Intent) {
  if (intent.action === "subscribe") return subscribe(database, chat, memory, intent);
  if (intent.action === "search") return search(database, memory, intent);
  if (intent.action === "unsubscribe") {
    memory.offer = null;
    const removed = removeSubscriber(database, chat);

    return [removed ? REPLIES.unsubscribed : REPLIES.notSubscribed];
  }

  return [intent.reply?.slice(0, 600) || REPLIES.help];
}

export async function answer(database: AppDatabase, chat: Chat, memory: Memory, message: string) {
  const text = normalizeText(message);
  const admin = process.env.ADMIN_PHONE;
  const isAdmin = Boolean(chat.phone && admin) && isSamePhone(chat.phone!, admin!);

  if (isAdmin && text.startsWith("adicionar ")) return [addJob(database, message.trim())];
  if (SHORTCUTS[text]) return [SHORTCUTS[text]];
  if (memory.offer && ACCEPTED_OFFER.test(text)) {
    return subscribe(database, chat, memory, memory.offer.filters);
  }

  const replies = reply(database, chat, memory, await understand(memory.history, message));
  const turn: ModelMessage[] = [
    { role: "user", content: message },
    { role: "assistant", content: replies.join("\n").slice(0, 500) },
  ];
  memory.history = [...memory.history, ...turn].slice(-HISTORY_SIZE);

  return replies;
}

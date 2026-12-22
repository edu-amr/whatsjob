import type { WAMessage, WASocket } from "baileys";

import { getDatabase } from "@/db/client";

import { answer, type Memory } from "./conversation";
import { isSamePhone } from "./phone";

const MAX_AGE_SECONDS = 10 * 60;
const RATE_WINDOW_MS = 10 * 60_000;
const RATE_LIMIT = 12;

const memories = new Map<string, Memory>();
const recentHits = new Map<string, number[]>();

function isWithinRate(chatId: string) {
  const now = Date.now();
  const hits = (recentHits.get(chatId) ?? []).filter((time) => now - time < RATE_WINDOW_MS);
  if (hits.length >= RATE_LIMIT) return false;
  recentHits.set(chatId, [...hits, now]);

  return true;
}

function getText({ message }: WAMessage) {
  const content = message?.ephemeralMessage?.message ?? message;
  const text =
    content?.conversation ??
    content?.extendedTextMessage?.text ??
    content?.imageMessage?.caption ??
    content?.documentMessage?.caption;

  return text?.slice(0, 500);
}

function getPhone(...ids: (string | null | undefined)[]) {
  const id = ids.find((value) => value?.endsWith("@s.whatsapp.net"));

  return id ? id.split("@")[0].split(":")[0] : null;
}

function isAllowed(phone: string | null) {
  const allowed = process.env.BOT_ALLOWED_PHONES;
  if (!allowed) return true;

  return phone !== null && allowed.split(",").some((value) => isSamePhone(value, phone));
}

export async function handleMessage(socket: WASocket, received: WAMessage) {
  const { remoteJid: chatId, remoteJidAlt, fromMe } = received.key;
  const isPrivate = chatId?.endsWith("@s.whatsapp.net") || chatId?.endsWith("@lid");
  const age = Date.now() / 1000 - Number(received.messageTimestamp);
  const text = getText(received);

  if (fromMe || !chatId || !isPrivate || !text || age > MAX_AGE_SECONDS) return;

  const phone = getPhone(chatId, remoteJidAlt);
  if (!isAllowed(phone)) {
    console.warn(`Mensagem ignorada: final ${phone?.slice(-4)} fora de BOT_ALLOWED_PHONES`);
    return;
  }
  if (!isWithinRate(chatId)) return;

  const memory = memories.get(chatId) ?? { history: [], offer: null };
  memories.set(chatId, memory);

  const chat = { id: chatId, phone, name: received.pushName ?? null };

  for (const reply of await answer(getDatabase(), chat, memory, text)) {
    await socket.sendPresenceUpdate("composing", chatId);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    await socket.sendMessage(chatId, { text: reply });
  }
}

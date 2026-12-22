import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import type { WAMessage, WASocket } from "baileys";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { sendAlerts } from "@/bot/alerts";
import { answer, type Memory } from "@/bot/conversation";
import { handleMessage } from "@/bot/handle-message";
import { REPLIES } from "@/bot/replies";
import { listSubscribers } from "@/bot/subscribers";
import { createDatabase } from "@/db/client";
import { saveJobs } from "@/jobs/queries";
import type { Level } from "@/jobs/types";

const chat = { id: "1@lid", phone: "5547000000000", name: "Ana" };

const job = (title: string, level: Level) => ({
  slug: title,
  title,
  url: `https://example.com/${encodeURIComponent(title)}`,
  level,
  mode: "remote" as const,
  source: "manual",
  publishedAt: new Date(),
});

beforeEach(() => vi.stubEnv("GOOGLE_GENERATIVE_AI_API_KEY", ""));

describe("conversation", () => {
  let database: ReturnType<typeof createDatabase>;
  let memory: Memory;
  const say = (message: string) => answer(database, chat, memory, message);

  beforeEach(() => {
    database = createDatabase(":memory:");
    memory = { history: [], offer: null };
    saveJobs(database, [job("Dev React Junior", "junior"), job("Dev Java Senior", "senior")]);
  });

  it("searches, offers an alert, subscribes and unsubscribes", async () => {
    const [result, offer] = await say("vaga react junior remoto");
    expect(result).toContain("Dev React Junior");
    expect(result).not.toContain("Java");
    expect(offer).toBe(REPLIES.offer);

    expect(await say("quero")).toEqual([REPLIES.subscribed]);
    expect(listSubscribers(database)).toMatchObject([
      { area: "react", level: "junior", remoteOnly: true },
    ]);
    expect(await say("Parar")).toEqual([REPLIES.unsubscribed]);
  });

  it("subscribes from the message sent by the site button", async () => {
    expect(await say("Olá, gostaria de me cadastrar na lista para receber as vagas!")).toEqual([
      REPLIES.subscribed,
    ]);
  });

  it("does not subscribe or unsubscribe from a loose sentence", async () => {
    await say("manda a lista de cursos");
    await say("como faço para cancelar uma assinatura?");

    expect(listSubscribers(database)).toHaveLength(0);
  });

  it.each([
    "não quero mais receber mensagem",
    "quero parar de receber",
    "para de me mandar isso, por favor",
    "me tira dessa lista",
    "chega de aviso",
  ])("unsubscribes without AI: %s", async (message) => {
    await say("vaga react");
    await say("quero");

    expect(await say(message.replace(",", ""))).toEqual([REPLIES.unsubscribed]);
    expect(listSubscribers(database)).toHaveLength(0);
  });

  it("does not take a sentence starting with quero as accepting the offer", async () => {
    await say("vaga react");
    await say("quero ver vagas de java");

    expect(listSubscribers(database)).toHaveLength(0);
  });

  it("alerts only jobs not sent before", async () => {
    await say("vaga react");
    await say("quero");
    const sendMessage = vi.fn();
    const socket = { sendMessage } as unknown as WASocket;
    const run = () => sendAlerts(database, socket, { min: 0, max: 0 });

    expect(await run()).toBe(0);
    saveJobs(database, [job("Pessoa Dev React", "junior")]);
    expect(await run()).toBe(1);
    expect(await run()).toBe(0);
    expect(sendMessage).toHaveBeenCalledTimes(1);
  });
});

describe("incoming messages", () => {
  const sendMessage = vi.fn();
  const socket = { sendMessage, sendPresenceUpdate: vi.fn() } as unknown as WASocket;

  const message = (remoteJid: string, ageSeconds = 0) =>
    ({
      key: { remoteJid, fromMe: false },
      message: { conversation: "postar" },
      messageTimestamp: Date.now() / 1000 - ageSeconds,
    }) as WAMessage;

  beforeEach(() => {
    vi.stubEnv("STORAGE_DIR", mkdtempSync(join(tmpdir(), "whatsjob-")));
    sendMessage.mockClear();
  });

  it("ignores status, groups, lists, channels and old messages", async () => {
    for (const jid of ["status@broadcast", "1@g.us", "1@broadcast", "1@newsletter"]) {
      await handleMessage(socket, message(jid));
    }
    await handleMessage(socket, message("1@s.whatsapp.net", 3600));

    expect(sendMessage).not.toHaveBeenCalled();
  });

  it("answers only allowed phones when the list is set", async () => {
    vi.stubEnv("BOT_ALLOWED_PHONES", "5547111111111");
    await handleMessage(socket, message("5547222222222@s.whatsapp.net"));
    expect(sendMessage).not.toHaveBeenCalled();

    await handleMessage(socket, message("5547111111111@s.whatsapp.net"));
    expect(sendMessage).toHaveBeenCalledTimes(1);
  });

  it("treats a Brazilian number with and without the ninth digit as the same", async () => {
    vi.stubEnv("BOT_ALLOWED_PHONES", "5547999999999");
    await handleMessage(socket, message("554799999999@s.whatsapp.net"));

    expect(sendMessage).toHaveBeenCalledTimes(1);
  });
});

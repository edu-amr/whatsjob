import type { WASocket } from "baileys";
import { Cron } from "croner";

import { type AppDatabase, getDatabase } from "@/db/client";
import { listJobs } from "@/jobs/queries";
import { refreshJobs } from "@/jobs/refresh";

import { sendAlerts } from "./alerts";
import { connectWhatsApp } from "./whatsapp";

const RETRY_MS = 10 * 60_000;

async function collectFirstJobs(database: AppDatabase) {
  await refreshJobs(database);
  if (listJobs(database).length === 0) setTimeout(() => collectFirstJobs(database), RETRY_MS);
}

const state = globalThis as typeof globalThis & { botStarted?: boolean };

export async function startBot() {
  if (state.botStarted) return;
  state.botStarted = true;

  let socket: WASocket | null = null;
  const database = getDatabase();
  const options = { timezone: "America/Sao_Paulo", protect: true, catch: true };

  new Cron("17 */6 * * *", options, () => refreshJobs(database));
  new Cron("0 9 * * 1", options, async () => {
    if (socket) await sendAlerts(database, socket);
  });

  void collectFirstJobs(database).catch((error) => console.error("Erro ao coletar vagas:", error));
  await connectWhatsApp((current) => (socket = current));
}

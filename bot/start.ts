import type { WASocket } from "baileys";
import { Cron } from "croner";

import { getDatabase } from "@/db/client";
import { refreshJobs } from "@/jobs/refresh";

import { sendAlerts } from "./alerts";
import { connectWhatsApp } from "./whatsapp";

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

  void refreshJobs(database).catch((error) => console.error("Erro ao coletar vagas:", error));
  await connectWhatsApp((current) => (socket = current));
}

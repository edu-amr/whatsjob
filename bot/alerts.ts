import type { WASocket } from "baileys";

import type { AppDatabase } from "@/db/client";
import { formatMessage } from "@/jobs/format";

import { REPLIES } from "./replies";
import { findPendingJobs, listSubscribers, recordDeliveries } from "./subscribers";

const PER_RUN = 80;
const RESULTS = 5;
const DELAY_MS = { min: 20_000, max: 60_000 };

export async function sendAlerts(
  database: AppDatabase,
  socket: Pick<WASocket, "sendMessage">,
  delay = DELAY_MS,
) {
  let sent = 0;

  for (const subscriber of listSubscribers(database)) {
    if (sent >= PER_RUN) break;

    const found = findPendingJobs(database, subscriber).slice(0, RESULTS);
    if (found.length === 0) continue;

    try {
      const text = formatMessage(REPLIES.alertsTitle, found);
      await socket.sendMessage(subscriber.chatId, { text });
      recordDeliveries(
        database,
        subscriber.id,
        found.map((job) => job.id),
      );
      sent += 1;
    } catch (error) {
      console.error(`Falha no alerta do inscrito ${subscriber.id}:`, error);
    }

    const pause = delay.min + Math.random() * (delay.max - delay.min);
    await new Promise((resolve) => setTimeout(resolve, pause));
  }

  return sent;
}

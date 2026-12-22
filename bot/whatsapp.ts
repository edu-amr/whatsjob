import { mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";

import makeWASocket, { DisconnectReason, useMultiFileAuthState, type WASocket } from "baileys";
import pino from "pino";
import QRCode from "qrcode";

import { storageDir } from "@/db/client";

import { handleMessage } from "./handle-message";

const loadAuthState = useMultiFileAuthState;

export async function connectWhatsApp(onSocket: (socket: WASocket | null) => void) {
  const folder = join(storageDir(), "whatsapp");
  mkdirSync(folder, { recursive: true });
  const { state, saveCreds } = await loadAuthState(folder);

  const socket = makeWASocket({
    auth: state,
    logger: pino({ level: "warn" }),
    markOnlineOnConnect: false,
  });

  socket.ev.on("creds.update", saveCreds);

  socket.ev.on("connection.update", async ({ qr, connection, lastDisconnect }) => {
    if (qr) console.warn(await QRCode.toString(qr, { type: "terminal", small: true }));

    if (connection === "open") {
      onSocket(socket);
      console.warn("WhatsApp conectado");
    }

    if (connection === "close") {
      onSocket(null);
      const error = lastDisconnect?.error as { output?: { statusCode: number } } | undefined;
      const code = error?.output?.statusCode;
      console.warn(`WhatsApp desconectado (${code})`);

      if (code === DisconnectReason.loggedOut) rmSync(folder, { recursive: true, force: true });

      if (code !== DisconnectReason.connectionReplaced) {
        setTimeout(() => connectWhatsApp(onSocket), 5000);
      }
    }
  });

  socket.ev.on("messages.upsert", async ({ messages, type }) => {
    if (type !== "notify") return;

    for (const message of messages) {
      await handleMessage(socket, message).catch((error) => console.error("Erro no bot:", error));
    }
  });
}

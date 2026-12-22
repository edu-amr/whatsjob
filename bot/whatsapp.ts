import { mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";

import makeWASocket, { DisconnectReason, useMultiFileAuthState, type WASocket } from "baileys";
import pino from "pino";
import QRCode from "qrcode";

import { storageDir } from "@/db/client";

import { handleMessage } from "./handle-message";

const loadAuthState = useMultiFileAuthState;

async function printPairing(socket: WASocket, qr: string, phone: string | undefined) {
  if (!phone) {
    console.warn(await QRCode.toString(qr, { type: "terminal", small: true }));
    return;
  }

  const code = await socket.requestPairingCode(phone);
  console.warn(`Código de pareamento: ${code.slice(0, 4)}-${code.slice(4)}`);
}

export async function connectWhatsApp(onSocket: (socket: WASocket | null) => void) {
  const folder = join(storageDir(), "whatsapp");
  mkdirSync(folder, { recursive: true });
  const { state, saveCreds } = await loadAuthState(folder);

  const socket = makeWASocket({
    auth: state,
    logger: pino({ level: "warn" }),
    markOnlineOnConnect: false,
    shouldIgnoreJid: (jid) => /@(g\.us|broadcast|newsletter)$/.test(jid),
  });

  socket.ev.on("creds.update", saveCreds);

  const pairingPhone = process.env.BOT_PAIRING_PHONE?.replace(/\D/g, "");
  let codeRequested = false;

  socket.ev.on("connection.update", async ({ qr, connection, lastDisconnect }) => {
    if (qr && !codeRequested) {
      codeRequested = Boolean(pairingPhone);
      await printPairing(socket, qr, pairingPhone).catch((error) =>
        console.error("Erro ao gerar o pareamento:", error),
      );
    }

    if (connection === "open") {
      onSocket(socket);
      console.warn("WhatsApp conectado");
    }

    if (connection === "close") {
      onSocket(null);
      const error = lastDisconnect?.error as { output?: { statusCode: number } } | undefined;
      const code = error?.output?.statusCode;
      console.warn(`WhatsApp desconectado (${code})`);

      if (code === DisconnectReason.connectionReplaced) return;

      const loggedOut = code === DisconnectReason.loggedOut;
      if (loggedOut) socket.ev.off("creds.update", saveCreds);

      setTimeout(
        () => {
          if (loggedOut) rmSync(folder, { recursive: true, force: true });
          void connectWhatsApp(onSocket);
        },
        loggedOut ? 30_000 : 5000,
      );
    }
  });

  socket.ev.on("messages.upsert", async ({ messages, type }) => {
    if (type !== "notify") return;

    for (const message of messages) {
      await handleMessage(socket, message).catch((error) => console.error("Erro no bot:", error));
    }
  });
}

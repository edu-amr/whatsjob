export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { getDatabase } = await import("./db/client");
    getDatabase();

    if (process.env.BOT_ENABLED === "true") {
      const { startBot } = await import("./bot/start");
      await startBot();
    }
  }
}

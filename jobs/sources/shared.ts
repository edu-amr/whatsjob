import type { ZodType } from "zod";

export async function fetchJson(url: string, token?: string): Promise<unknown> {
  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
      "User-Agent": "job-collector",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    signal: AbortSignal.timeout(15_000),
    cache: "no-store",
  });

  if (!response.ok) throw new Error(`Falha ao consultar ${url}: HTTP ${response.status}`);

  return response.json();
}

export function parseItems<Item>(items: unknown[], schema: ZodType<Item>) {
  const parsed = items.flatMap((item) => {
    const result = schema.safeParse(item);

    return result.success ? [result.data] : [];
  });

  if (items.length > 0 && parsed.length === 0) throw new Error("Formato de resposta inesperado");

  return parsed;
}

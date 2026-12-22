import { google } from "@ai-sdk/google";
import { generateText, type ModelMessage, tool } from "ai";
import { z } from "zod";

import { normalizeText } from "@/jobs/text";
import type { JobFilters } from "@/jobs/types";

const MODEL = "gemini-3.5-flash-lite";

const INSTRUCTIONS = `Você é o WhatsJob, um assistente de WhatsApp que ajuda a encontrar vagas de TI no Brasil.
Converse em português do Brasil, em até duas frases, como uma pessoa no WhatsApp.
Use as ferramentas sempre que a pessoa quiser vagas, alertas ou parar de receber. Ao refinar uma busca, mantenha o que ela já tinha dito.
Se ela só cumprimentar, pergunte que vaga procura. Se fugir do assunto, volte para vagas.
Nunca invente vagas, empresas, salários ou links: quem busca as vagas é o sistema.
Nunca diga que cadastrou, mudou ou cancelou algo sem chamar a ferramenta. Para mudar o filtro dos avisos, use subscribe com o filtro novo.`;

const filtersSchema = z.object({
  terms: z
    .string()
    .nullable()
    .describe('só tecnologias ou cargo, ex.: "react" ou "qa"; null se não disser'),
  level: z.enum(["junior", "pleno", "senior"]).nullable().describe("estágio conta como junior"),
  remoteOnly: z.boolean().describe("true apenas se a pessoa pedir trabalho remoto"),
});

const tools = {
  search: tool({ description: "Busca vagas de TI", inputSchema: filtersSchema }),
  subscribe: tool({
    description: "Cadastra a pessoa para receber vagas novas toda semana",
    inputSchema: filtersSchema,
  }),
  unsubscribe: tool({
    description:
      "Para de enviar alertas e apaga a inscrição, quando a pessoa não quiser mais receber",
    inputSchema: z.object({}),
  }),
};

export type Intent = JobFilters & {
  action: keyof typeof tools | "chat";
  reply: string | null;
};

const LEVELS = [
  { level: "junior", pattern: /\b(junior|jr|estagio|estagiario)\b/ },
  { level: "pleno", pattern: /\b(pleno|pl)\b/ },
  { level: "senior", pattern: /\b(senior|sr)\b/ },
] as const;

const FILLER =
  /\b(vagas?|de|da|do|para|pra|em|uma?|quero|procuro|busco|tem|alguma|remot[oa]|junior|jr|estagio|estagiario|pleno|pl|senior|sr|oi|ola|bom|boa|dia|tarde|noite)\b|[?!.,]/g;

const OPT_OUT_COMMAND = /^(parar|pare|sair|cancelar|descadastrar)[.!]*$/;

const OPT_OUT_SENTENCE =
  /\b(nao quero (mais )?receber|(parar|pare|para) de (me )?(mandar|enviar|avisar|receber)|(tira|tire|remove|remova) (da|dessa|desta) lista|cancel(a|e|ar) (os |as |meu |minha )?(alertas?|avisos?|inscricao|cadastro)|chega de (alertas?|avisos?|mensagens?))( mais)?( (mensagem|mensagens|alertas?|avisos?|vagas?|isso|nada))?( por favor)?[.!]*$/;

const EMPTY = { terms: null, level: null, remoteOnly: false, reply: null } satisfies Omit<
  Intent,
  "action"
>;

export function parseIntent(message: string): Intent {
  const text = normalizeText(message);

  if (OPT_OUT_COMMAND.test(text) || OPT_OUT_SENTENCE.test(text)) {
    return { ...EMPTY, action: "unsubscribe" };
  }

  if (/\bcadastrar\b/.test(text) && /\blista\b/.test(text)) {
    return { ...EMPTY, action: "subscribe" };
  }

  const level = LEVELS.find(({ pattern }) => pattern.test(text))?.level ?? null;
  const remoteOnly = /\bremot[oa]\b/.test(text);

  if (!level && !remoteOnly && !/\bvagas?\b/.test(text)) return { ...EMPTY, action: "chat" };

  const terms = text.replace(FILLER, " ").replace(/\s+/g, " ").trim() || null;

  return { ...EMPTY, action: "search", terms, level, remoteOnly };
}

export async function askAi(history: ModelMessage[], message: string): Promise<Intent> {
  const { toolCalls, text } = await generateText({
    model: google(MODEL),
    instructions: INSTRUCTIONS,
    messages: [...history, { role: "user", content: message }],
    tools,
    abortSignal: AbortSignal.timeout(15_000),
    maxRetries: 1,
  });
  const call = toolCalls.find((toolCall) => !toolCall.dynamic);

  if (!call) return { ...EMPTY, action: "chat", reply: text };

  return { ...EMPTY, ...call.input, action: call.toolName };
}

export async function understand(history: ModelMessage[], message: string) {
  const parsed = parseIntent(message);

  if (parsed.action === "unsubscribe" || !process.env.GOOGLE_GENERATIVE_AI_API_KEY) return parsed;

  try {
    return await askAi(history, message);
  } catch (error) {
    console.warn("IA indisponível:", error instanceof Error ? error.message : error);

    return parsed;
  }
}

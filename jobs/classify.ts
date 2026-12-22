import { normalizeText } from "./text";
import type { Job, JobFilters } from "./types";

const LEVELS = [
  {
    level: "junior",
    pattern: /\b(junior|jr|estagio|estagiari[oa]|intern|internship|trainee|entry level)\b/,
  },
  { level: "pleno", pattern: /\b(pleno|pl|mid level|midlevel)\b/ },
  { level: "senior", pattern: /\b(senior|sr)\b/ },
] as const;

const MODES = [
  { mode: "hybrid", pattern: /\b(hibrid[oa]|hybrid)\b/ },
  { mode: "remote", pattern: /\b(remot[oa]|remote|home[ -]office|anywhere)\b/ },
  { mode: "onsite", pattern: /\b(presencial|onsite|on[ -]site)\b/ },
] as const;

const TECH =
  /\b(developer|desenvolvedor[a]?|dev|programador[a]?|engineer|engineering|engenheir[oa]|software|data|dados|devops|sre|qa|front ?end|back ?end|full ?stack|mobile|android|ios|architect|arquitet[oa]|cloud|security|machine learning|tech lead|salesforce|servicenow)\b/;

const NOT_TECH =
  /\b(sales|vendas|marketing|recruiter|recruiting|translat\w*|writer|tutor|annotator|rater|ai trainer|garment|manufacturing|account executive|customer success|data entry)\b/;

export function detectLevel(text: string) {
  const normalized = normalizeText(text)
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\bpl sql\b|\bjr \d+\b/g, "");

  return LEVELS.find(({ pattern }) => pattern.test(normalized))?.level ?? null;
}

export function detectMode(text: string) {
  const normalized = normalizeText(text);

  return MODES.find(({ pattern }) => pattern.test(normalized))?.mode ?? null;
}

export function isTechRole(title: string) {
  const normalized = normalizeText(title).replace(/[^a-z0-9]+/g, " ");

  return TECH.test(normalized) && !NOT_TECH.test(normalized);
}

function includesWord(text: string, word: string) {
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  return new RegExp(`(^|[^a-z0-9])${escaped}($|[^a-z0-9+#])`).test(text);
}

export function matchesFilters(job: Job, { terms, level, remoteOnly }: JobFilters) {
  if (level && job.level !== level) return false;
  if (remoteOnly && job.mode !== "remote") return false;

  const text = normalizeText(`${job.title} ${job.description ?? ""}`);

  return normalizeText(terms ?? "")
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => includesWord(text, word));
}

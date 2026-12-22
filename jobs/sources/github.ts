import { z } from "zod";

import { detectLevel, detectMode } from "../classify";
import { createSlug, toPlainText } from "../text";
import type { NewJob } from "../types";
import { fetchJson, parseItems } from "./shared";

const REPOSITORIES = [
  "backend-br/vagas",
  "frontendbr/vagas",
  "soujava/vagas-java",
  "datascience-br/vagas",
  "phpdevbr/vagas",
  "react-brasil/vagas",
  "qa-brasil/vagas",
  "androiddevbr/vagas",
  "dotnetdevbr/vagas",
];

const COMPANY_PATTERNS = [
  /@\s*([^@|[\]]+)$/,
  /\s[Nn]a\s+(\p{Lu}[^|[\]]*)$/u,
  /\S\s*\[([^\]]+)\]\s*$/,
];

const issueSchema = z.object({
  title: z.string().trim().min(1),
  html_url: z.url(),
  body: z.string().nullish(),
  created_at: z.coerce.date(),
  labels: z.array(z.object({ name: z.string() })),
  pull_request: z.unknown().optional(),
});

export function extractCompany(title: string) {
  for (const pattern of COMPANY_PATTERNS) {
    const company = title.trim().match(pattern)?.[1].trim();
    if (company) return company;
  }

  return null;
}

export function extractLocation(title: string) {
  const prefix = title.match(/^\s*\[([^\]]+)\]/)?.[1] ?? "";
  const location = prefix
    .replace(/(100% )?(remoto|remote|h[ií]brido|hybrid|presencial|home office)/gi, "")
    .replace(/^[\s\-–|/,]+|[\s\-–|/,]+$/g, "");

  return location || null;
}

export function parseGithubIssues(data: unknown): NewJob[] {
  return parseItems(z.array(z.unknown()).parse(data), issueSchema)
    .filter((issue) => !issue.pull_request)
    .map((issue) => {
      const labels = issue.labels.map((label) => label.name).join(" ");

      return {
        slug: createSlug(issue.title, issue.html_url),
        title: issue.title,
        company: extractCompany(issue.title),
        location: extractLocation(issue.title),
        mode: detectMode(issue.title) ?? detectMode(labels),
        level: detectLevel(issue.title) ?? detectLevel(labels),
        description: toPlainText(issue.body ?? "") || null,
        url: issue.html_url,
        source: "github",
        publishedAt: issue.created_at,
      };
    });
}

export async function fetchGithubJobs() {
  const results = await Promise.allSettled(
    REPOSITORIES.map(async (repository) => {
      const url = `https://api.github.com/repos/${repository}/issues?state=open&per_page=50`;

      return parseGithubIssues(await fetchJson(url, process.env.GITHUB_TOKEN));
    }),
  );
  const fulfilled = results.filter((result) => result.status === "fulfilled");

  if (fulfilled.length === 0) throw new Error("Nenhum repositório do GitHub respondeu");

  return fulfilled.flatMap((result) => result.value);
}

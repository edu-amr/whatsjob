import { z } from "zod";

import { detectLevel, detectMode, isTechRole } from "../classify";
import { createSlug, decodeEntities, toPlainText } from "../text";
import type { NewJob } from "../types";
import { fetchJson, parseItems } from "./shared";

const URL = "https://jobicy.com/api/v2/remote-jobs?count=50&geo=brazil&industry=dev";

const responseSchema = z.object({ jobs: z.array(z.unknown()) });

const jobSchema = z.object({
  url: z.url(),
  jobTitle: z.string().trim().min(1),
  companyName: z.string().nullish(),
  jobGeo: z.string().nullish(),
  jobLevel: z.string().nullish(),
  jobDescription: z.string().nullish(),
  pubDate: z.coerce.date(),
});

export function parseJobicyJobs(data: unknown): NewJob[] {
  return parseItems(responseSchema.parse(data).jobs, jobSchema)
    .filter((job) => isTechRole(decodeEntities(job.jobTitle)))
    .map((job) => {
      const title = decodeEntities(job.jobTitle);
      const location = decodeEntities(job.jobGeo ?? "")
        .replace(/\s+/g, " ")
        .replace("Brazil", "Brasil")
        .replace("Anywhere", "Qualquer lugar")
        .trim();

      return {
        slug: createSlug(title, job.url),
        title,
        company: job.companyName ? decodeEntities(job.companyName) : null,
        location: location || null,
        mode: detectMode(title) ?? "remote",
        level: detectLevel(title) ?? detectLevel(job.jobLevel ?? ""),
        description: toPlainText(job.jobDescription ?? "") || null,
        url: job.url,
        source: "jobicy",
        publishedAt: job.pubDate,
      };
    });
}

export async function fetchJobicyJobs() {
  return parseJobicyJobs(await fetchJson(URL));
}

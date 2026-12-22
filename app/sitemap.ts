import type { MetadataRoute } from "next";

import { getDatabase } from "@/db/client";
import { isOwnListing } from "@/jobs/job-posting";
import { listJobs } from "@/jobs/queries";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/vagas", "/privacidade"].map((path) => ({ url: `${SITE_URL}${path}` }));
  const jobs = listJobs(getDatabase())
    .filter(isOwnListing)
    .map((job) => ({ url: `${SITE_URL}/vagas/${job.slug}`, lastModified: job.publishedAt }));

  return [...pages, ...jobs];
}

import type { Job } from "./types";

export const isOwnListing = (job: Job) => job.source === "github" || job.source === "manual";

function jobLocation(job: Job) {
  if (job.mode === "remote") {
    return {
      jobLocationType: "TELECOMMUTE",
      applicantLocationRequirements: { "@type": "Country", name: "Brasil" },
    };
  }

  const address = {
    "@type": "PostalAddress",
    addressLocality: job.location,
    addressCountry: "BR",
  };

  return { jobLocation: { "@type": "Place", address } };
}

export function createJobPosting(job: Job) {
  if (!isOwnListing(job) || !job.description || !job.company) return null;
  if (job.mode !== "remote" && !job.location) return null;

  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: job.publishedAt.toISOString(),
    hiringOrganization: { "@type": "Organization", name: job.company },
    ...jobLocation(job),
  };
}

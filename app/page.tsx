import type { Metadata } from "next";

import { getDatabase } from "@/db/client";
import { listJobs } from "@/jobs/queries";
import { GITHUB_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

import { CallToAction } from "./_components/call-to-action";
import { Hero } from "./_components/hero";
import { HowItWorks } from "./_components/how-it-works";
import { LatestJobs } from "./_components/latest-jobs";
import { Questions } from "./_components/questions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  inLanguage: "pt-BR",
  sameAs: [GITHUB_URL],
};

export default function HomePage() {
  const latestJobs = listJobs(getDatabase(), 3);

  return (
    <main className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Hero />
      <HowItWorks />
      <LatestJobs jobs={latestJobs} />
      <Questions />
      <CallToAction />
    </main>
  );
}

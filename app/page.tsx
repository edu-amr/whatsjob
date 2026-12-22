import type { Metadata } from "next";

import { getDatabase } from "@/db/client";
import { listJobs } from "@/jobs/queries";
import { GITHUB_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

import { Areas } from "./_components/areas";
import { CallToAction } from "./_components/call-to-action";
import { Hero } from "./_components/hero";
import { HowItWorks } from "./_components/how-it-works";
import { Questions } from "./_components/questions";
import { TechMarquee } from "./_components/tech-marquee";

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
  const jobs = listJobs(getDatabase());

  return (
    <main className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Hero />
      <TechMarquee />
      <Areas jobs={jobs} />
      <HowItWorks />
      <Questions />
      <CallToAction />
    </main>
  );
}

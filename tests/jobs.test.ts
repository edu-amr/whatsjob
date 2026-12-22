import { describe, expect, it } from "vitest";

import { createDatabase } from "@/db/client";
import { deliveries, subscribers } from "@/db/schema";
import { detectLevel, detectMode, isTechRole } from "@/jobs/classify";
import { saveJobs } from "@/jobs/queries";
import { removeDuplicates } from "@/jobs/refresh";
import { extractCompany, extractLocation, parseGithubIssues } from "@/jobs/sources/github";
import { parseHimalayasJobs } from "@/jobs/sources/himalayas";
import { parseJobicyJobs } from "@/jobs/sources/jobicy";
import { createSlug, toPlainText } from "@/jobs/text";

const job = {
  slug: "dev-senior",
  title: "Dev Sênior",
  company: "Acme",
  url: "https://example.com/1",
  source: "github",
  publishedAt: new Date("2026-12-20T00:00:00Z"),
};

describe("classification", () => {
  it.each([
    ["Dev Jr.", "junior"],
    ["Estágio em Engenharia", "junior"],
    ["Desenvolvedor PHP Pleno", "pleno"],
    ["Engenheiro Sênior", "senior"],
    ["JR-241866 Full stack Developer Senior", "senior"],
    ["Analista PL/SQL", null],
    ["Tech Lead, Mid Market", null],
  ])("detects the level of %s", (title, level) => {
    expect(detectLevel(title)).toBe(level);
  });

  it("detects the work mode and technology roles", () => {
    expect(detectMode("[São Paulo - Híbrido] Dev")).toBe("hybrid");
    expect(detectMode("[Home Office] Dev")).toBe("remote");
    expect(detectMode("Dev React")).toBeNull();
    expect(isTechRole("Senior Back-End Engineer")).toBe(true);
    expect(isTechRole("Sales Engineer")).toBe(false);
  });
});

describe("text", () => {
  it("creates a readable slug that is unique per url", () => {
    const first = createSlug("Desenvolvedor(a) Sênior C#", "https://example.com/1");

    expect(first).toMatch(/^desenvolvedor-a-senior-c-[0-9a-f]{10}$/);
    expect(createSlug("Desenvolvedor(a) Sênior C#", "https://example.com/2")).not.toBe(first);
  });

  it("converts markup into truncated plain text", () => {
    expect(toPlainText("## Vaga\n<!-- x -->\n**C#** &amp; [site](https://a.com)")).toBe(
      "Vaga\n\nC# & site",
    );
    expect(toPlainText("<ul><li>Java</li></ul>")).toBe("- Java");
    expect(toPlainText("a".repeat(20), 10)).toBe("aaaaaaa...");
  });
});

describe("sources", () => {
  it("parses github issues and skips pull requests", () => {
    const issue = {
      title: "[Remoto] Dev Java na Acme",
      html_url: "https://github.com/a/b/issues/1",
      body: null,
      created_at: "2026-12-20T10:00:00Z",
      labels: [{ name: "Pleno" }],
    };

    expect(parseGithubIssues([issue, { ...issue, pull_request: {} }])).toMatchObject([
      { company: "Acme", mode: "remote", level: "pleno", description: null },
    ]);
    expect(extractCompany("Dev React [Beyond Soluções]")).toBe("Beyond Soluções");
    expect(extractLocation("[São Paulo - Híbrido] Dev")).toBe("São Paulo");
  });

  it("parses himalayas jobs with dates in seconds", () => {
    const item = {
      title: "Android Engineer",
      seniority: ["Senior"],
      locationRestrictions: ["Brazil", "Chile"],
      pubDate: 1797882023,
      applicationLink: "https://himalayas.app/companies/acme/jobs/android",
    };

    expect(parseHimalayasJobs({ jobs: [item, { title: "invalid" }] })).toMatchObject([
      { level: "senior", location: "Brasil", publishedAt: new Date(1797882023000) },
    ]);
  });

  it("parses jobicy jobs and fails when the format changes", () => {
    const item = {
      url: "https://jobicy.com/jobs/1",
      jobTitle: "Software Engineer &#38; Architect",
      jobGeo: "Brazil",
      pubDate: "2026-12-19T02:46:56+00:00",
    };

    expect(parseJobicyJobs({ jobs: [item] })).toMatchObject([
      { title: "Software Engineer & Architect", location: "Brasil" },
    ]);
    expect(() => parseJobicyJobs({ jobs: [{ name: "x" }] })).toThrow();
  });
});

describe("storage", () => {
  it("drops repeated jobs", () => {
    const list = [
      job,
      { ...job, title: "Outra" },
      { ...job, title: "dev  senior", url: "https://example.com/2" },
      { ...job, company: "Outra", url: "https://example.com/3" },
    ];

    expect(removeDuplicates(list).map(({ url }) => url)).toEqual([
      "https://example.com/1",
      "https://example.com/3",
    ]);
  });

  it("saves a url once and delivers a job once", () => {
    const database = createDatabase(":memory:");

    expect(saveJobs(database, [job])).toBe(1);
    expect(saveJobs(database, [{ ...job, slug: "outra" }])).toBe(0);

    database.insert(subscribers).values({ chatId: "1@lid" }).run();
    database.insert(deliveries).values({ subscriberId: 1, jobId: 1 }).run();
    expect(() => database.insert(deliveries).values({ subscriberId: 1, jobId: 1 }).run()).toThrow();
  });
});

import { BotMessageSquare } from "lucide-react";
import Link from "next/link";

import { FEEDBACK_URL, GITHUB_URL, POST_JOB_URL, SITE_NAME } from "@/lib/site";

import { GithubIcon } from "./link-icons";
import { MobileMenu } from "./mobile-menu";

const PILL =
  "rounded-full border border-black transition-all duration-500 hover:bg-[#CCEC6029] flex items-center";

export function SiteHeader() {
  return (
    <header className="py-5">
      <nav className="flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-xl font-semibold text-black">
          <span className="rounded-full border border-[#CCEC6029] bg-ink p-2 text-lime">
            <BotMessageSquare size={28} aria-hidden />
          </span>
          {SITE_NAME}
        </Link>
        <MobileMenu />
        <ul className="hidden items-center gap-6 font-medium text-black md:flex">
          <li>
            <Link href="/vagas" className={`${PILL} px-4 py-1`}>
              Vagas
            </Link>
          </li>
          <li>
            <a href={FEEDBACK_URL} target="_blank" rel="noreferrer" className={`${PILL} px-4 py-1`}>
              Feedback
            </a>
          </li>
          <li>
            <a href={POST_JOB_URL} target="_blank" rel="noreferrer" className={`${PILL} px-4 py-1`}>
              Postar uma vaga
            </a>
          </li>
          <li>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className={`${PILL} p-2`}
            >
              <GithubIcon />
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

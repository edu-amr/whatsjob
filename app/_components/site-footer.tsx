import Link from "next/link";

import { Separator } from "@/components/ui/separator";
import { FEEDBACK_URL, GITHUB_URL, POST_JOB_URL, SITE_NAME } from "@/lib/site";

import { DonationDialog } from "./donation-dialog";
import { Logo } from "./logo";

const COLUMNS = [
  {
    title: "Vagas",
    links: [
      { href: "/vagas", label: "Vagas abertas" },
      { href: POST_JOB_URL, label: "Postar uma vaga" },
    ],
  },
  {
    title: "Projeto",
    links: [
      { href: GITHUB_URL, label: "Código no GitHub" },
      { href: FEEDBACK_URL, label: "Enviar feedback" },
    ],
  },
  {
    title: "Legal",
    links: [{ href: "/privacidade", label: "Privacidade" }],
  },
];

function FooterLink({ href, label }: { href: string; label: string }) {
  const className = "rounded focus-ring hover:underline";

  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {label}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-mint-faint pt-12 pb-8">
      <div className="container-page">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="space-y-4">
            <Logo />
            <p className="max-w-xs text-sm">Vagas de TI no Brasil direto no seu WhatsApp.</p>
            <DonationDialog />
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-16">
            {COLUMNS.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <p className="font-medium uppercase">{column.title}</p>
                <ul className="mt-4 space-y-4 text-sm">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <FooterLink {...link} />
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <Separator className="mt-10 bg-ink" />
        <p className="mt-4 text-xs text-ink-secondary">
          © {new Date().getFullYear()} {SITE_NAME} · Ícones{" "}
          <a href="https://solar-icons.dev" target="_blank" rel="noreferrer" className="underline">
            Solar
          </a>{" "}
          por 480 Design (CC BY 4.0)
        </p>
      </div>
    </footer>
  );
}

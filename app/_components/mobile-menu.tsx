"use client";

import { HamburgerMenuIcon } from "@solar-icons/react/linear";
import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { GITHUB_URL, WHATSAPP_URL } from "@/lib/site";

import { GithubIcon, WhatsappIcon } from "./brand-icons";
import { NAV_LINKS } from "./nav-links";

const ITEM =
  "flex items-center gap-3 rounded-xl px-3 py-3 font-medium transition-colors focus-ring hover:bg-accent-soft";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="secondary" size="icon-sm" aria-label="Abrir menu" className="lg:hidden">
          <HamburgerMenuIcon size={20} />
        </Button>
      </SheetTrigger>
      <SheetContent title="Menu">
        <nav aria-label="Menu" className="flex flex-col gap-1">
          {NAV_LINKS.map(({ icon: Icon, ...link }) => {
            const content = (
              <>
                <Icon size={24} aria-hidden className="text-forest" />
                {link.label}
              </>
            );

            return link.external ? (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className={ITEM}>
                {content}
              </a>
            ) : (
              <Link key={link.href} href={link.href} className={ITEM} onClick={close}>
                {content}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto flex flex-col gap-3">
          <Button asChild>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              <WhatsappIcon />
              Receber vagas
            </a>
          </Button>
          <Button asChild variant="secondary">
            <a href={GITHUB_URL} target="_blank" rel="noreferrer">
              <GithubIcon />
              GitHub
            </a>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

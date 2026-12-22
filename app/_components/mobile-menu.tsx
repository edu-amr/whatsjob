"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { Dialog } from "radix-ui";
import { useState } from "react";

import { FEEDBACK_URL, GITHUB_URL, POST_JOB_URL } from "@/lib/site";

import { ArrowIcon } from "./link-icons";

const LINKS = [
  { href: POST_JOB_URL, label: "Postar uma vaga" },
  { href: FEEDBACK_URL, label: "Feedback" },
  { href: GITHUB_URL, label: "GitHub" },
];

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label="Abrir menu"
        className="flex h-10 cursor-pointer items-center rounded-md border border-neutral-200 bg-white px-4 md:hidden"
      >
        <Menu size={24} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/10" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-50 flex w-[calc(100%-2.5rem)] max-w-md animate-slide-in flex-col gap-5 border-l border-neutral-100 bg-white p-5 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <Dialog.Title className="font-semibold">Menu</Dialog.Title>
            <Dialog.Close className="flex cursor-pointer items-center gap-1 rounded-md border border-neutral-200 px-3 py-2 text-xs font-medium text-neutral-600 uppercase">
              <X size={16} aria-hidden />
              Fechar
            </Dialog.Close>
          </div>
          <div className="flex flex-1 flex-col gap-6 rounded-md border border-dashed border-neutral-300 p-5">
            <Link href="/vagas" className="underline" onClick={() => setOpen(false)}>
              Vagas
            </Link>
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 underline"
              >
                {link.label}
                <ArrowIcon />
              </a>
            ))}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

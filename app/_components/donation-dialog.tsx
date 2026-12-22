"use client";

import { HeartIcon } from "@solar-icons/react/bold-duotone";
import { CardIcon, CheckCircleIcon, CopyIcon } from "@solar-icons/react/linear";
import Image from "next/image";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Notch } from "@/components/ui/notch";
import { DONATION_URL, PIX_CODE, PIX_KEY } from "@/lib/site";

export function DonationDialog() {
  const [copied, setCopied] = useState<string | null>(null);
  const CopyStateIcon = copied === PIX_CODE ? CheckCircleIcon : CopyIcon;

  async function copy(value: string) {
    await navigator.clipboard.writeText(value);
    setCopied(value);
  }

  return (
    <Dialog onOpenChange={() => setCopied(null)}>
      <DialogTrigger asChild>
        <Button variant="secondary" size="sm">
          <Image src="/images/pix.png" alt="" width={20} height={20} className="rounded-full" />
          Apoiar com PIX
        </Button>
      </DialogTrigger>
      <DialogContent
        title="Apoie o projeto"
        description="Sua doação mantém o bot, o site e o servidor no ar."
        className="gap-3 rounded-[2rem] sm:grid sm:max-w-3xl sm:grid-cols-[2fr_3fr] sm:gap-x-6 [&>[aria-label=Fechar]]:bg-white max-sm:[&>[aria-label=Fechar]]:top-8 max-sm:[&>[aria-label=Fechar]]:right-8"
      >
        <div className="relative -order-1 h-36 shrink-0 overflow-hidden rounded-2xl rounded-bl-none bg-forest-dark sm:col-start-1 sm:row-span-6 sm:row-start-1 sm:h-full">
          <Image
            src="/images/scenes/support.jpg"
            alt=""
            fill
            sizes="(min-width: 640px) 300px, 100vw"
            className="object-cover"
          />
          <Notch corner="bottom-left">
            <span className="grid size-12 place-items-center rounded-full bg-forest-dark text-leaf">
              <HeartIcon size={24} />
            </span>
          </Notch>
        </div>
        <div className="flex items-center gap-4 rounded-2xl bg-mint-faint p-3">
          <div className="size-28 shrink-0 overflow-hidden rounded-xl bg-white sm:size-36">
            <Image
              src="/brand/pix-qrcode.jpeg"
              alt="QR code do Pix"
              width={144}
              height={144}
              className="size-full scale-125"
            />
          </div>
          <p className="text-sm text-ink-secondary">
            Aponte a câmera do app do seu banco. No celular, use o copia e cola.
          </p>
        </div>
        <Button variant="brand" onClick={() => copy(PIX_CODE)}>
          <CopyStateIcon size={20} />
          {copied === PIX_CODE ? "Código copiado" : "Copiar Pix copia e cola"}
        </Button>
        <button
          type="button"
          onClick={() => copy(PIX_KEY)}
          className="cursor-pointer rounded-xl border border-line px-4 py-2 text-left focus-ring transition-colors hover:bg-mint-faint"
        >
          <span className="block text-xs text-ink-muted" aria-live="polite">
            {copied === PIX_KEY ? "Chave copiada" : "Chave Pix (toque para copiar)"}
          </span>
          <span className="block text-sm font-medium break-words text-forest">{PIX_KEY}</span>
        </button>
        <Button asChild variant="ghost">
          <a href={DONATION_URL} target="_blank" rel="noreferrer">
            <CardIcon size={20} />
            Doar com cartão
          </a>
        </Button>
      </DialogContent>
    </Dialog>
  );
}

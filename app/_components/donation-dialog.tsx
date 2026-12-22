"use client";

import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { DONATION_URL, PIX_KEY } from "@/lib/site";

export function DonationDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary" size="sm">
          <Image src="/images/pix.png" alt="" width={20} height={20} className="rounded-full" />
          Apoiar com PIX
        </Button>
      </DialogTrigger>
      <DialogContent
        title="Apoie o projeto"
        description="Sua doação ajuda a manter o bot, o site e o servidor no ar."
      >
        <Image
          src="/brand/pix-qrcode.jpeg"
          alt="QR code do Pix"
          width={312}
          height={312}
          className="mx-auto rounded-2xl"
        />
        <Separator />
        <p className="break-all">
          Chave Pix: <span className="font-medium text-forest">{PIX_KEY}</span>
        </p>
        <Button asChild variant="brand">
          <a href={DONATION_URL} target="_blank" rel="noreferrer">
            Doar com cartão
          </a>
        </Button>
      </DialogContent>
    </Dialog>
  );
}

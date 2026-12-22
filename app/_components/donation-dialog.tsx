"use client";

import Image from "next/image";

import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { DONATION_URL, PIX_KEY } from "@/lib/site";

export function DonationDialog() {
  return (
    <Dialog>
      <DialogTrigger className="fixed right-10 bottom-7 flex cursor-pointer items-center gap-2 rounded-full bg-ink p-2 px-4 text-white shadow-2xl transition-all duration-500 hover:bg-ink/80">
        <Image src="/images/pix.png" alt="" width={32} height={32} />
        Faça uma doação
      </DialogTrigger>
      <DialogContent title="Faça uma doação via PIX">
        <p>
          Fazendo uma doação via PIX, você ajuda a manter o nosso bot, o site, o servidor e todos os
          serviços online.
        </p>
        <Image
          src="/brand/pix-qrcode.jpeg"
          alt="QR code do Pix"
          width={312}
          height={312}
          className="mx-auto"
        />
        <hr />
        <p className="mt-6 break-all">
          Chave pix: <span className="font-medium text-[#0f9790]">{PIX_KEY}</span>
        </p>
        <p className="mt-4">
          Doação direta:{" "}
          <a
            href={DONATION_URL}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-[#0f9790]"
          >
            Clique aqui
          </a>
        </p>
      </DialogContent>
    </Dialog>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { GITHUB_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, WHATSAPP_URL } from "@/lib/site";

import { DonationDialog } from "./_components/donation-dialog";
import { ArrowIcon } from "./_components/link-icons";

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
  return (
    <main className="mt-20 flex flex-1 flex-col items-center justify-between gap-10 lg:mt-0 lg:flex-row">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="max-w-full flex-1 lg:max-w-[550px] xl:max-w-[590px]">
        <h1 className="text-center text-4xl font-semibold text-black lg:text-left xl:text-6xl">
          Encontre sua chance ainda hoje!
        </h1>
        <p className="mt-8 text-center text-base lg:text-left xl:text-xl">
          Este bot open source ajuda desenvolvedores a encontrar vagas de TI conversando pelo
          WhatsApp, e avisa quando aparecem novas oportunidades.
        </p>
        <div className="mt-8 flex w-full items-center justify-center gap-24 lg:justify-normal">
          <a
            aria-label="Inscreva-se para receber vagas de TI"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="flex w-full max-w-[260px] animate-ring items-center justify-center gap-1.5 rounded-full bg-lime px-6 py-1.5 text-lg leading-[55px] font-bold whitespace-nowrap text-ink transition-transform duration-300 hover:scale-110 focus:scale-110 sm:text-xl"
          >
            Inscreva-se
            <ArrowIcon size={24} />
          </a>
          <div className="hidden h-[130px] w-1 bg-slate-800 xl:block" />
          <Image
            src="/images/qrcode.png"
            alt="QR code para o bot"
            width={140}
            height={140}
            className="hidden lg:block"
          />
        </div>
        <p className="mt-8 text-center lg:text-left">
          <Link href="/vagas" className="underline">
            Ver as vagas abertas
          </Link>
          {" · "}
          <Link href="/privacidade" className="underline">
            Privacidade
          </Link>
        </p>
      </div>
      <Image
        src="/images/phone.png"
        alt="Celular mostrando uma conversa no WhatsApp"
        width={1280}
        height={2000}
        priority
        sizes="(min-width: 1280px) 480px, (min-width: 768px) 400px, 280px"
        className="h-auto w-[280px] md:w-[400px] xl:w-[480px]"
      />
      <DonationDialog />
    </main>
  );
}

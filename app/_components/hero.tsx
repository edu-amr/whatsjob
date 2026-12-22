import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { WHATSAPP_URL } from "@/lib/site";

import { WhatsappIcon } from "./brand-icons";

export function Hero() {
  return (
    <section className="-mt-header overflow-hidden rounded-b-[3rem] bg-mint pt-[calc(var(--spacing-header)+3rem)] pb-16 md:rounded-b-[5rem]">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <Badge variant="outline">Gratuito e de código aberto</Badge>
          <h1 className="mt-5 text-[2.5rem] leading-[1.15] text-balance xl:text-[3.5rem]">
            Encontre sua chance ainda hoje!
          </h1>
          <p className="mt-4 max-w-xl text-lg">
            Converse com o bot no WhatsApp, diga a vaga de TI que você procura e receba as
            oportunidades mais recentes, com aviso quando surgirem novas.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <WhatsappIcon width={24} height={24} />
                Receber vagas
              </a>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/vagas">Ver vagas abertas</Link>
            </Button>
          </div>
          <Card variant="strong" className="mt-10 hidden w-fit flex-row items-center lg:flex">
            <Image src="/images/qrcode.png" alt="QR code para o bot" width={96} height={96} />
            <p className="max-w-44 text-sm">Aponte a câmera do celular para abrir a conversa.</p>
          </Card>
        </div>
        <Image
          src="/images/hero.png"
          alt="Celular com uma conversa sobre vagas, cercado por cartões de vagas"
          width={1400}
          height={1200}
          preload
          sizes="(min-width: 1024px) 560px, 100vw"
          className="h-auto w-full"
        />
      </div>
    </section>
  );
}

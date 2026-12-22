import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { WHATSAPP_URL } from "@/lib/site";

import { WhatsappIcon } from "./brand-icons";
import { HeroPhone } from "./hero-phone";

export function Hero() {
  return (
    <section className="-mt-header bg-linear-to-b from-mint via-mint-soft to-white pt-[calc(var(--spacing-header)+3.5rem)]">
      <div className="container-page text-center">
        <Badge variant="outline" className="animate-rise">
          Gratuito e de código aberto
        </Badge>
        <h1 className="mx-auto mt-6 max-w-4xl animate-rise text-[clamp(2.75rem,7vw,5.5rem)] leading-[1.02] tracking-tight text-balance [animation-delay:80ms]">
          Encontre sua chance ainda hoje!
        </h1>
        <p className="mx-auto mt-6 max-w-2xl animate-rise text-lg text-balance [animation-delay:160ms] sm:text-xl">
          Converse com o bot no WhatsApp, diga a vaga de TI que você procura e receba as
          oportunidades mais recentes, com aviso quando surgirem novas.
        </p>
        <div className="mt-10 flex animate-rise flex-col justify-center gap-4 [animation-delay:240ms] sm:flex-row">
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
      </div>
      <Reveal variant="zoom" className="container-page mt-14">
        <div className="relative isolate flex animate-rise justify-center overflow-hidden rounded-[2rem] py-10 shadow-raised [animation-delay:320ms] sm:px-4 sm:py-14">
          <Image
            src="/images/scenes/landscape.jpg"
            alt=""
            fill
            preload
            sizes="(min-width: 1200px) 1152px, 100vw"
            className="-z-10 object-cover"
          />
          <HeroPhone className="max-w-[40rem]" />
          <Card className="absolute bottom-6 left-6 hidden w-44 items-center text-center shadow-raised lg:flex">
            <Image src="/images/qrcode.png" alt="QR code para o bot" width={128} height={128} />
            <p className="text-sm">Aponte a câmera para conversar</p>
          </Card>
        </div>
      </Reveal>
    </section>
  );
}

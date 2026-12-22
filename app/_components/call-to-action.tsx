import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { POST_JOB_URL, WHATSAPP_URL } from "@/lib/site";

import { WhatsappIcon } from "./brand-icons";

export function CallToAction() {
  return (
    <section className="relative isolate overflow-hidden rounded-t-[3rem] bg-mint px-6 py-28 text-center md:rounded-t-[5rem] md:py-40">
      <Image
        src="/images/scenes/landscape.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-b from-white/70 to-white/10"
      />
      <Reveal>
        <h2 className="mx-auto max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05] text-balance">
          Pronto para a próxima vaga?
        </h2>
        <p className="mt-6 text-lg font-medium">Mande uma mensagem e conte o que você procura.</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild size="lg">
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              <WhatsappIcon width={24} height={24} />
              Chamar no WhatsApp
            </a>
          </Button>
          <Button asChild size="lg" variant="secondary" className="bg-white">
            <a href={POST_JOB_URL} target="_blank" rel="noreferrer">
              Postar uma vaga
            </a>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}

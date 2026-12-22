import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Notch } from "@/components/ui/notch";
import { Reveal } from "@/components/ui/reveal";
import { POST_JOB_URL, WHATSAPP_URL } from "@/lib/site";

import { WhatsappIcon } from "./brand-icons";

export function CallToAction() {
  return (
    <section className="pt-16 pb-20 md:pt-28">
      <Reveal className="container-page">
        <div className="relative isolate grid grid-cols-[minmax(0,1fr)] rounded-[2.5rem] rounded-br-none bg-forest-dark text-white md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="p-6 sm:p-12 md:py-20 lg:pl-16">
            <h2 className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.05] text-balance">
              Pronto para a <span className="text-leaf">próxima vaga?</span>
            </h2>
            <p className="mt-6 text-lg text-white/85">
              Mande uma mensagem e conte o que você procura.
            </p>
            <Button
              asChild
              size="lg"
              variant="mint"
              className="mt-10 w-full max-sm:px-3 max-sm:text-base sm:w-auto"
            >
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <WhatsappIcon width={24} height={24} />
                Chamar no WhatsApp
              </a>
            </Button>
          </div>
          <div className="relative min-h-96 md:min-h-0">
            <div
              aria-hidden
              className="absolute bottom-10 left-1/2 aspect-square w-4/5 max-w-80 -translate-x-1/2 rounded-full bg-lilac md:bottom-20 md:w-[92%] md:max-w-[25rem]"
            />
            <div className="absolute inset-0 md:-top-20">
              <Image
                src="/images/people/cutout.png"
                alt=""
                fill
                sizes="(min-width: 768px) 460px, 100vw"
                className="object-contain object-bottom"
              />
            </div>
            <Notch corner="bottom-right">
              <Button asChild size="sm" variant="secondary">
                <a href={POST_JOB_URL} target="_blank" rel="noreferrer">
                  Postar uma vaga
                </a>
              </Button>
            </Notch>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

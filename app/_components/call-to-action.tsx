import { Button } from "@/components/ui/button";
import { POST_JOB_URL, WHATSAPP_URL } from "@/lib/site";

import { WhatsappIcon } from "./brand-icons";

export function CallToAction() {
  return (
    <section className="rounded-t-[3rem] bg-mint px-6 py-14 text-center md:rounded-t-[5rem]">
      <h2 className="text-3xl">Pronto para a próxima vaga?</h2>
      <p className="mt-4">Mande uma mensagem e conte o que você procura.</p>
      <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Button asChild>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            <WhatsappIcon />
            Chamar no WhatsApp
          </a>
        </Button>
        <Button asChild variant="secondary">
          <a href={POST_JOB_URL} target="_blank" rel="noreferrer">
            Postar uma vaga
          </a>
        </Button>
      </div>
    </section>
  );
}

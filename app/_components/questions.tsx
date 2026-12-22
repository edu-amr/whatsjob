import { QuestionCircleIcon } from "@solar-icons/react/bold-duotone";
import Image from "next/image";
import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Notch } from "@/components/ui/notch";
import { Reveal } from "@/components/ui/reveal";
import { SectionTag } from "@/components/ui/section-tag";

const QUESTIONS = [
  {
    question: "É pago?",
    answer: "Não. O WhatsJob é gratuito e o código é aberto.",
  },
  {
    question: "De onde vêm as vagas?",
    answer:
      "De repositórios de vagas da comunidade no GitHub, do Himalayas e do Jobicy. Cada vaga mostra a fonte e leva ao anúncio original.",
  },
  {
    question: "Com que frequência recebo avisos?",
    answer: "Uma vez por semana, apenas com vagas que você ainda não recebeu.",
  },
  {
    question: "Como paro de receber?",
    answer: "Envie “parar” na conversa. Seus dados de inscrição são apagados.",
  },
];

export function Questions() {
  return (
    <section id="perguntas" className="scroll-mt-header bg-cream py-20">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <Reveal className="order-last lg:order-first">
          <div className="relative isolate aspect-[4/3] overflow-hidden rounded-[2rem] rounded-br-none bg-mint lg:aspect-[4/5]">
            <Image
              src="/images/people/desk.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 460px, 100vw"
              className="object-cover object-top lg:object-center"
            />
            <Notch corner="bottom-right" className="[--notch:var(--color-cream)]">
              <Button asChild size="sm" variant="secondary">
                <Link href="/privacidade">Política de privacidade</Link>
              </Button>
            </Notch>
          </div>
        </Reveal>
        <Reveal>
          <SectionTag icon={<QuestionCircleIcon size={20} />}>Dúvidas</SectionTag>
          <h2 className="mt-6 text-4xl text-balance sm:text-5xl">Perguntas frequentes</h2>
          <Accordion type="single" collapsible className="mt-8">
            {QUESTIONS.map((item) => (
              <AccordionItem key={item.question} value={item.question}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

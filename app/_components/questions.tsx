import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/reveal";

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
      <Reveal className="container-page max-w-3xl">
        <h2 className="text-center text-4xl sm:text-5xl">Perguntas frequentes</h2>
        <p className="mt-4 text-center text-ink-muted">
          Quer saber o que guardamos?{" "}
          <Link href="/privacidade" className="text-forest underline underline-offset-4">
            Leia a política de privacidade
          </Link>
          .
        </p>
        <Accordion type="single" collapsible className="mt-10">
          {QUESTIONS.map((item) => (
            <AccordionItem key={item.question} value={item.question}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </section>
  );
}

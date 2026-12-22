import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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
    <section id="perguntas" className="mx-auto w-full max-w-[56rem] scroll-mt-header px-6 py-20">
      <h2 className="text-center text-3xl">Perguntas frequentes</h2>
      <Accordion type="single" collapsible className="mt-10">
        {QUESTIONS.map((item) => (
          <AccordionItem key={item.question} value={item.question}>
            <AccordionTrigger>{item.question}</AccordionTrigger>
            <AccordionContent>{item.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <p className="mt-6 text-center text-sm">
        Quer saber o que guardamos?{" "}
        <Link href="/privacidade" className="text-forest underline underline-offset-4">
          Leia a política de privacidade
        </Link>
        .
      </p>
    </section>
  );
}

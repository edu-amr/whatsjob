import Image from "next/image";

import { Card, CardDescription, CardTitle } from "@/components/ui/card";

const STEPS = [
  {
    icon: "/icons/chat.png",
    title: "Chame o bot",
    text: "Abra a conversa no WhatsApp. Não precisa instalar nada nem criar conta.",
  },
  {
    icon: "/icons/search.png",
    title: "Diga o que procura",
    text: "Escreva do seu jeito, como “react júnior remoto”. Sem menus numerados.",
  },
  {
    icon: "/icons/bell.png",
    title: "Receba os avisos",
    text: "Se quiser, o bot manda toda semana as vagas novas do seu perfil.",
  },
  {
    icon: "/icons/code.png",
    title: "Colabore",
    text: "O código é aberto. Melhore o bot, sugira fontes ou reporte problemas.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="container-page scroll-mt-header py-20">
      <h2 className="text-center text-3xl">Como funciona</h2>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step) => (
          <Card key={step.title} asChild>
            <li>
              <CardTitle>{step.title}</CardTitle>
              <CardDescription>{step.text}</CardDescription>
              <Image src={step.icon} alt="" width={112} height={112} className="mt-auto" />
            </li>
          </Card>
        ))}
      </ul>
    </section>
  );
}

import { UsersGroupRoundedIcon } from "@solar-icons/react/bold-duotone";
import { ArrowRightUpIcon } from "@solar-icons/react/linear";
import Image from "next/image";
import Link from "next/link";

import { Notch } from "@/components/ui/notch";
import { Reveal } from "@/components/ui/reveal";
import { SectionTag } from "@/components/ui/section-tag";
import type { Job } from "@/jobs/types";

import { Areas } from "./areas";

const PROFILES = [
  {
    image: "phone",
    title: "Primeiro emprego",
    description: "Estágio, trainee e vagas júnior para começar.",
    href: "/vagas?nivel=junior",
  },
  {
    image: "remote",
    title: "Trabalho remoto",
    description: "Só o que dá para fazer de onde você estiver.",
    href: "/vagas?remoto=on",
  },
  {
    image: "switch",
    title: "Mudança de área",
    description: "Veja tudo o que está aberto e descubra por onde entrar.",
    href: "/vagas",
  },
];

export function People({ jobs }: { jobs: Job[] }) {
  return (
    <section id="vagas" className="scroll-mt-header py-20">
      <div className="container-page text-center">
        <SectionTag icon={<UsersGroupRoundedIcon size={20} />}>Para quem é</SectionTag>
        <h2 className="mx-auto mt-6 max-w-2xl text-4xl text-balance sm:text-5xl">
          Tem vaga para o <span className="text-forest">seu momento.</span>
        </h2>
      </div>
      <ul className="container-page mt-12 flex snap-x snap-mandatory scroll-px-6 gap-5 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible">
        {PROFILES.map((profile, index) => (
          <li
            key={profile.image}
            className="w-[min(78vw,22rem)] shrink-0 snap-start md:w-auto md:even:mt-12"
          >
            <Reveal delay={index * 90}>
              <Link href={profile.href} className="group block rounded-[2rem] focus-ring">
                <div className="relative isolate aspect-[4/5] overflow-hidden rounded-tl-[2rem] rounded-br-[2rem] bg-mint">
                  <Image
                    src={`/images/people/${profile.image}.jpg`}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 370px, 78vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <Notch corner="top-right">
                    <span className="grid size-12 place-items-center rounded-full bg-forest-dark text-leaf transition-transform duration-300 group-hover:rotate-45">
                      <ArrowRightUpIcon size={24} />
                    </span>
                  </Notch>
                  <Notch corner="bottom-left" className="pr-5">
                    <h3 className="text-2xl md:text-xl lg:text-2xl">{profile.title}</h3>
                  </Notch>
                </div>
                <p className="mt-3 text-ink-secondary">{profile.description}</p>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="container-page mt-16 text-center font-medium text-balance">
        São {jobs.length} vagas abertas agora. Escolha pela área:
      </p>
      <Areas jobs={jobs} />
    </section>
  );
}

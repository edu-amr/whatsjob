"use client";

import { UsersGroupRoundedIcon } from "@solar-icons/react/bold-duotone";
import { useState } from "react";

import { AnimatedList } from "@/components/ui/animated-list";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselItem } from "@/components/ui/carousel";
import { Marquee } from "@/components/ui/marquee";
import { MediaCard } from "@/components/ui/media-card";
import { Neck } from "@/components/ui/neck";
import { Notch } from "@/components/ui/notch";
import { Reveal } from "@/components/ui/reveal";
import { SectionTag } from "@/components/ui/section-tag";

import { Example, Section } from "./showcase";

const ITEMS = ["Front-end", "Back-end", "Dados", "Mobile", "DevOps", "QA"];

export function Motion() {
  const [visible, setVisible] = useState(1);

  return (
    <Section title="Movimento e destaque">
      <Example name="Carousel" wide className="block">
        <Carousel label="Áreas">
          {ITEMS.map((item) => (
            <CarouselItem key={item}>
              <Card className="h-32 w-full">
                <CardTitle>{item}</CardTitle>
              </Card>
            </CarouselItem>
          ))}
        </Carousel>
      </Example>
      <Example name="AnimatedList" className="flex-col items-stretch">
        <Button size="sm" onClick={() => setVisible((visible % ITEMS.length) + 1)}>
          Adicionar
        </Button>
        <AnimatedList visible={visible}>
          {ITEMS.map((item) => (
            <div key={item} className="pb-2">
              <Card className="p-3">Nova vaga de {item}</Card>
            </div>
          ))}
        </AnimatedList>
      </Example>
      <Example name="Marquee" wide className="block">
        <Marquee label="Áreas em movimento" className="rounded-2xl bg-mint-soft">
          {ITEMS.map((item) => (
            <li key={item} className="font-display text-xl font-semibold">
              {item}
            </li>
          ))}
        </Marquee>
      </Example>
      <Example name="SectionTag">
        <SectionTag icon={<UsersGroupRoundedIcon size={20} />}>Para quem é</SectionTag>
      </Example>
      <Example name="Neck">
        <Neck className="z-0 mx-0 h-16 w-24 text-mint" />
      </Example>
      <Example name="Notch" wide className="block">
        <div className="relative h-48 rounded-[2rem] bg-forest-dark">
          {(["top-left", "top-right", "bottom-left", "bottom-right"] as const).map((corner) => (
            <Notch key={corner} corner={corner} className="text-xs font-medium">
              {corner}
            </Notch>
          ))}
        </div>
      </Example>
      <Example name="MediaCard">
        <MediaCard
          image="/images/scenes/search.jpg"
          title="Card com imagem"
          description="Texto sobre a imagem, com degradê nas bordas."
        />
      </Example>
      <Example name="Reveal" className="block">
        {(["rise", "zoom", "clip"] as const).map((variant) => (
          <Reveal key={variant} variant={variant} className="mt-3">
            <Card variant="mint">{variant}</Card>
          </Reveal>
        ))}
      </Example>
      <p className="text-sm text-ink-muted md:col-span-2">
        ScrollTrack depende da rolagem da página inteira e pode ser visto na home.
      </p>
    </Section>
  );
}

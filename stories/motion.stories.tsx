import { UsersGroupRoundedIcon } from "@solar-icons/react/bold-duotone";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";

import { AnimatedList } from "@/components/ui/animated-list";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Carousel, CarouselItem } from "@/components/ui/carousel";
import { Marquee } from "@/components/ui/marquee";
import { MediaCard } from "@/components/ui/media-card";
import { Neck } from "@/components/ui/neck";
import { Notch } from "@/components/ui/notch";
import { Reveal } from "@/components/ui/reveal";
import { ScrollTrack } from "@/components/ui/scroll-track";
import { SectionTag } from "@/components/ui/section-tag";

const meta = { title: "Movimento e formas" } satisfies Meta;

export default meta;

const ITEMS = ["Front-end", "Back-end", "Dados", "Mobile", "DevOps", "QA"];

function AnimatedListDemo() {
  const [visible, setVisible] = useState(1);

  return (
    <div className="max-w-sm">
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
    </div>
  );
}

export const AnimatedLists: StoryObj = {
  name: "AnimatedList",
  render: () => <AnimatedListDemo />,
};

export const Carousels: StoryObj = {
  name: "Carousel",
  render: () => (
    <Carousel label="Áreas">
      {ITEMS.map((item) => (
        <CarouselItem key={item}>
          <Card className="h-32 w-full">{item}</Card>
        </CarouselItem>
      ))}
    </Carousel>
  ),
};

export const Marquees: StoryObj = {
  name: "Marquee",
  render: () => (
    <Marquee label="Áreas em movimento" className="rounded-2xl bg-mint-soft">
      {ITEMS.map((item) => (
        <li key={item} className="font-display text-xl font-semibold">
          {item}
        </li>
      ))}
    </Marquee>
  ),
};

export const MediaCards: StoryObj<typeof MediaCard> = {
  name: "MediaCard",
  args: { title: "Card com imagem", description: "Texto sobre a imagem, com degradê." },
  render: (args) => (
    <div className="max-w-sm">
      <MediaCard {...args} image="/images/scenes/search.jpg" />
    </div>
  ),
};

export const Reveals: StoryObj<typeof Reveal> = {
  name: "Reveal",
  args: { variant: "rise" },
  argTypes: { variant: { control: "inline-radio", options: ["rise", "zoom", "clip"] } },
  render: ({ variant }) => (
    <Reveal key={variant} variant={variant}>
      <Card variant="mint">Aparece ao entrar na tela</Card>
    </Reveal>
  ),
};

export const ScrollTracks: StoryObj = {
  name: "ScrollTrack",
  parameters: { layout: "fullscreen" },
  render: () => (
    <ScrollTrack header={<h2 className="text-4xl">Role a página</h2>}>
      {ITEMS.map((item) => (
        <li key={item} className="w-80 shrink-0">
          <Card variant="mint" className="h-80">
            {item}
          </Card>
        </li>
      ))}
    </ScrollTrack>
  ),
};

export const SectionTags: StoryObj<typeof SectionTag> = {
  name: "SectionTag",
  args: { children: "Para quem é" },
  render: ({ children }) => (
    <SectionTag icon={<UsersGroupRoundedIcon size={20} />}>{children}</SectionTag>
  ),
};

export const Necks: StoryObj = {
  name: "Neck",
  render: () => <Neck className="z-0 mx-0 h-16 w-24 text-mint" />,
};

export const Notches: StoryObj<typeof Notch> = {
  name: "Notch",
  args: { corner: "bottom-left" },
  argTypes: {
    corner: {
      control: "select",
      options: ["top-left", "top-right", "bottom-left", "bottom-right"],
    },
  },
  render: ({ corner }) => (
    <div className="relative h-56 max-w-md rounded-[2rem] bg-forest-dark">
      <Notch corner={corner} className="text-sm font-medium">
        {corner}
      </Notch>
    </div>
  ),
};

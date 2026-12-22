import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Marquee } from "@/components/ui/marquee";

const ITEMS = ["Front-end", "Back-end", "Dados", "Mobile", "DevOps", "QA"];

const meta = {
  title: "Components/Basics/Marquee",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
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

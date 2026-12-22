import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";

const meta = {
  title: "Components/Basics/Reveal",
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof Reveal> = {
  args: { variant: "rise" },
  argTypes: { variant: { control: "inline-radio", options: ["rise", "zoom", "clip"] } },
  render: ({ variant }) => (
    <Reveal key={variant} variant={variant}>
      <Card variant="mint">Aparece ao entrar na tela</Card>
    </Reveal>
  ),
};

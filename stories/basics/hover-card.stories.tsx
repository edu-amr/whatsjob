import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "@/components/ui/button";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";

const meta = {
  title: "Components/Basics/Hover card",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <HoverCard openDelay={100}>
      <HoverCardTrigger asChild>
        <Button variant="link">Passe o mouse</Button>
      </HoverCardTrigger>
      <HoverCardContent>Vagas coletadas de fontes abertas.</HoverCardContent>
    </HoverCard>
  ),
};

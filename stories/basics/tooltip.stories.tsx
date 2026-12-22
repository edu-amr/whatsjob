import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const meta = {
  title: "Components/Basics/Tooltip",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <TooltipProvider delayDuration={100}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost">Tooltip</Button>
        </TooltipTrigger>
        <TooltipContent>Dica rápida sobre o botão.</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
};

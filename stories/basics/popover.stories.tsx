import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const meta = {
  title: "Components/Basics/Popover",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="secondary">Popover</Button>
      </PopoverTrigger>
      <PopoverContent>Avisos enviados uma vez por semana.</PopoverContent>
    </Popover>
  ),
};

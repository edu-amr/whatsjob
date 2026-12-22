import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ScrollArea } from "@/components/ui/scroll-area";

const meta = {
  title: "Components/Basics/Scroll area",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <ScrollArea className="h-48 max-w-sm rounded-2xl border-2 border-line-soft">
      <ul className="p-4">
        {Array.from({ length: 20 }, (_, index) => (
          <li key={index} className="border-b border-line-soft py-2 text-sm">
            Vaga {index + 1}
          </li>
        ))}
      </ul>
    </ScrollArea>
  ),
};

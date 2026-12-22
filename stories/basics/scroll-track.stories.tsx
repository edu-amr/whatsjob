import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Card } from "@/components/ui/card";
import { ScrollTrack } from "@/components/ui/scroll-track";

const ITEMS = ["Front-end", "Back-end", "Dados", "Mobile", "DevOps", "QA"];

const meta = {
  title: "Components/Basics/Scroll track",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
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

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Timeline, TimelineItem } from "@/components/ui/timeline";

const meta = {
  title: "Components/Basics/Timeline",
  decorators: [
    (Story) => (
      <div className="flex max-w-2xl flex-col items-start gap-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <Timeline>
      <TimelineItem title="Inscrição feita" time="1 de dez." dateTime="2026-12-01">
        Você passou a receber o aviso semanal.
      </TimelineItem>
      <TimelineItem title="Próximo aviso" />
    </Timeline>
  ),
};

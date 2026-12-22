import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Segmented, SegmentedItem } from "@/components/ui/segmented";

const meta = {
  title: "Components/Basics/Segmented",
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
    <Segmented defaultValue="remoto" aria-label="Modalidade">
      <SegmentedItem value="remoto">Remoto</SegmentedItem>
      <SegmentedItem value="hibrido">Híbrido</SegmentedItem>
      <SegmentedItem value="presencial">Presencial</SegmentedItem>
    </Segmented>
  ),
};

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Slider } from "@/components/ui/slider";

const meta = {
  title: "Components/Basics/Slider",
  decorators: [
    (Story) => (
      <div className="flex max-w-sm flex-col items-stretch gap-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <>
      <Slider defaultValue={[60]} thumbLabels={["Distância"]} />
      <Slider defaultValue={[20, 80]} thumbLabels={["Mínimo", "Máximo"]} />
    </>
  ),
};

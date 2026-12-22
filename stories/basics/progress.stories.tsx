import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Progress } from "@/components/ui/progress";

const meta = {
  title: "Components/Basics/Progress",
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof Progress> = {
  args: { value: 65 },
  argTypes: { value: { control: { type: "range", min: 0, max: 100 } } },
  render: (args) => <Progress {...args} aria-label="Progresso" />,
};

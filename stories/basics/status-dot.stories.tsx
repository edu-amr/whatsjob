import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { StatusDot } from "@/components/ui/status-dot";

const meta = {
  title: "Components/Basics/Status dot",
  decorators: [
    (Story) => (
      <div className="flex max-w-2xl flex-col items-start gap-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof StatusDot> = {
  args: { tone: "success", label: "Ativo", showLabel: true },
  argTypes: {
    tone: { control: "inline-radio", options: ["success", "info", "danger", "neutral"] },
  },
  render: (args) => <StatusDot {...args} />,
};

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { NumberInput } from "@/components/ui/number-input";

const meta = {
  title: "Components/Basics/Number input",
  decorators: [
    (Story) => (
      <div className="flex max-w-sm flex-col items-stretch gap-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof NumberInput> = {
  args: { min: 0, max: 40, step: 1, disabled: false, defaultValue: 2 },
  render: (args) => <NumberInput {...args} aria-label="Anos de experiência" />,
};

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Switch } from "@/components/ui/switch";

const meta = {
  title: "Components/Basics/Switch",
  decorators: [
    (Story) => (
      <div className="flex max-w-sm flex-col items-stretch gap-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof Switch> = {
  args: { size: "md", disabled: false },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md"] } },
  render: (args) => <Switch {...args} aria-label="Só remotas" />,
};

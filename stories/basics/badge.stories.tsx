import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Badge } from "@/components/ui/badge";

const meta = {
  title: "Components/Basics/Badge",
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof Badge> = {
  args: { children: "Remoto", variant: "mint", shape: "pill" },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "mint",
        "soft",
        "forest",
        "accent",
        "pale",
        "dark",
        "outline",
        "highlight",
        "danger",
      ],
    },
    shape: { control: "inline-radio", options: ["pill", "rounded"] },
  },
  render: (args) => <Badge {...args} />,
};

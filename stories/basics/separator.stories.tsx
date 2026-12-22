import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Separator } from "@/components/ui/separator";

const meta = {
  title: "Components/Basics/Separator",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => <Separator />,
};

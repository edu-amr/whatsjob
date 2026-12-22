import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Neck } from "@/components/ui/neck";

const meta = {
  title: "Components/Basics/Neck",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => <Neck className="z-0 mx-0 h-16 w-24 text-mint" />,
};

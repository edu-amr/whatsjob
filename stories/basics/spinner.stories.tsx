import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Spinner } from "@/components/ui/spinner";

const meta = {
  title: "Components/Basics/Spinner",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => <Spinner className="size-8 text-forest" />,
};

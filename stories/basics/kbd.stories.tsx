import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Kbd } from "@/components/ui/kbd";

const meta = {
  title: "Components/Basics/Kbd",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <span className="text-sm">
      <Kbd>⌘</Kbd> <Kbd>K</Kbd>
    </span>
  ),
};

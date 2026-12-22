import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { AspectRatio } from "@/components/ui/aspect-ratio";

const meta = {
  title: "Components/Basics/Aspect ratio",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <div className="max-w-sm">
      <AspectRatio ratio={16 / 9} className="rounded-2xl bg-mint-soft" />
    </div>
  ),
};

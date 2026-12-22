import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { MediaCard } from "@/components/ui/media-card";

const meta = {
  title: "Components/Basics/Media card",
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof MediaCard> = {
  args: { title: "Card com imagem", description: "Texto sobre a imagem, com degradê." },
  render: (args) => (
    <div className="max-w-sm">
      <MediaCard {...args} image="/images/scenes/search.jpg" />
    </div>
  ),
};

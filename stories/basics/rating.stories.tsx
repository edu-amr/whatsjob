import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Rating, RatingDisplay } from "@/components/ui/rating";

const meta = {
  title: "Components/Basics/Rating",
  decorators: [
    (Story) => (
      <div className="flex max-w-sm flex-col items-stretch gap-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <div className="flex flex-col items-start gap-4">
      <Rating defaultValue={3} />
      <RatingDisplay value={4.5} />
    </div>
  ),
};

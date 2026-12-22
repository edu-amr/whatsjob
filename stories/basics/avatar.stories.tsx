import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const meta = {
  title: "Components/Basics/Avatar",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <div className="flex items-center gap-3">
      {(["sm", "md", "lg"] as const).map((size) => (
        <Avatar key={size} size={size}>
          <AvatarFallback>WJ</AvatarFallback>
        </Avatar>
      ))}
      <Avatar>
        <AvatarImage src="/brand/mark.png" alt="WhatsJob" />
        <AvatarFallback>WJ</AvatarFallback>
      </Avatar>
    </div>
  ),
};

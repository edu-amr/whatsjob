import { UsersGroupRoundedIcon } from "@solar-icons/react/bold-duotone";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { SectionTag } from "@/components/ui/section-tag";

const meta = {
  title: "Components/Basics/Section tag",
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof SectionTag> = {
  args: { children: "Para quem é" },
  render: ({ children }) => (
    <SectionTag icon={<UsersGroupRoundedIcon size={20} />}>{children}</SectionTag>
  ),
};

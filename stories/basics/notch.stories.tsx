import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Notch } from "@/components/ui/notch";

const meta = {
  title: "Components/Basics/Notch",
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof Notch> = {
  args: { corner: "bottom-left" },
  argTypes: {
    corner: {
      control: "select",
      options: ["top-left", "top-right", "bottom-left", "bottom-right"],
    },
  },
  render: ({ corner }) => (
    <div className="relative h-56 max-w-md rounded-[2rem] bg-forest-dark">
      <Notch corner={corner} className="text-sm font-medium">
        {corner}
      </Notch>
    </div>
  ),
};

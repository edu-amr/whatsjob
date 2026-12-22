import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { DatePicker } from "@/components/ui/date-picker";

const meta = {
  title: "Components/Basics/Date picker",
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
  render: () => <DatePicker aria-label="Disponível a partir de" />,
};

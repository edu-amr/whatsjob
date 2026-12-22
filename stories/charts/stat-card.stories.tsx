import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { StatCard } from "@/components/ui/stat-card";

const meta = {
  title: "Components/Charts/Stat card",
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof StatCard> = {
  args: { label: "Vagas abertas", value: "92", delta: 12 },
  render: (args) => <StatCard {...args} trend={[61, 70, 66, 81, 84, 92]} className="max-w-xs" />,
};

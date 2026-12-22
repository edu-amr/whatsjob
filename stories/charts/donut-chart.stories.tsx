import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { AREAS } from "@/app/componentes/_components/chart-demos";
import { ChartCard } from "@/components/ui/chart";
import { DonutChart } from "@/components/ui/donut-chart";

const meta = {
  title: "Components/Charts/Donut chart",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <ChartCard title="Vagas por área" className="max-w-xl">
      <DonutChart data={AREAS} totalLabel="vagas" />
    </ChartCard>
  ),
};

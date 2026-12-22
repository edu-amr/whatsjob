import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { JOBS_BY_MODE, WEEKS } from "@/app/componentes/_components/chart-demos";
import { BarChart } from "@/components/ui/cartesian-chart";
import { ChartCard } from "@/components/ui/chart";

const meta = {
  title: "Components/Charts/Bar chart",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <ChartCard title="Vagas por modalidade" className="max-w-2xl">
      <BarChart categories={WEEKS} series={JOBS_BY_MODE} label="Vagas por modalidade" />
    </ChartCard>
  ),
};

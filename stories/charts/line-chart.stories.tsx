import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { JOBS_BY_MODE, SUBSCRIBERS, WEEKS } from "@/app/componentes/_components/chart-demos";
import { LineChart } from "@/components/ui/cartesian-chart";
import { ChartCard } from "@/components/ui/chart";

const meta = {
  title: "Components/Charts/Line chart",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <ChartCard title="Vagas por modalidade" className="max-w-2xl">
      <LineChart categories={WEEKS} series={JOBS_BY_MODE} label="Vagas por modalidade" />
    </ChartCard>
  ),
};

export const Area: StoryObj = {
  render: () => (
    <ChartCard title="Inscritos" className="max-w-2xl">
      <LineChart area categories={WEEKS} series={SUBSCRIBERS} label="Inscritos por semana" />
    </ChartCard>
  ),
};

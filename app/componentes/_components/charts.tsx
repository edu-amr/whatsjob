"use client";

import { BarChart, LineChart } from "@/components/ui/cartesian-chart";
import { ChartCard } from "@/components/ui/chart";
import { DonutChart } from "@/components/ui/donut-chart";
import { StatCard } from "@/components/ui/stat-card";

import { AREAS, JOBS_BY_MODE, SUBSCRIBERS, WEEKS } from "./chart-demos";
import { Section } from "./showcase";

export function Charts() {
  return (
    <Section title="Gráficos">
      <StatCard label="Vagas abertas" value="92" delta={12} trend={[61, 70, 66, 81, 84, 92]} />
      <StatCard label="Inscritos" value="402" delta={-3} trend={[380, 395, 420, 415, 410, 402]} />
      <ChartCard title="Vagas por modalidade" description="Últimas seis semanas">
        <BarChart categories={WEEKS} series={JOBS_BY_MODE} label="Vagas por modalidade e semana" />
      </ChartCard>
      <ChartCard title="Inscritos" description="Total acumulado">
        <LineChart area categories={WEEKS} series={SUBSCRIBERS} label="Inscritos por semana" />
      </ChartCard>
      <ChartCard title="Vagas por área" className="md:col-span-2">
        <DonutChart data={AREAS} totalLabel="vagas" />
      </ChartCard>
    </Section>
  );
}

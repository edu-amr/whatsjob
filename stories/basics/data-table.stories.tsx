import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { DataTable } from "@/components/ui/data-table";

const JOBS = [
  { title: "Front-end", level: "Júnior", salary: 3500 },
  { title: "Back-end", level: "Pleno", salary: 8000 },
  { title: "Dados", level: "Sênior", salary: 14000 },
  { title: "DevOps", level: "Pleno", salary: 9500 },
  { title: "QA", level: "Júnior", salary: 3200 },
  { title: "Mobile", level: "Sênior", salary: 13000 },
];

const meta = {
  title: "Components/Basics/Data table",
  decorators: [
    (Story) => (
      <div className="flex max-w-2xl flex-col items-start gap-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <DataTable
      columns={[
        { id: "title", header: "Vaga", value: (job) => job.title, sortable: true },
        { id: "level", header: "Nível", value: (job) => job.level },
        {
          id: "salary",
          header: "Salário",
          value: (job) => job.salary,
          cell: (job) => `R$ ${job.salary.toLocaleString("pt-BR")}`,
          sortable: true,
          align: "end",
        },
      ]}
      rows={JOBS}
      rowKey={(job) => job.title}
      pageSize={4}
    />
  ),
};

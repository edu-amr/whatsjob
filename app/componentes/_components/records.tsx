"use client";

import { BellIcon, CheckCircleIcon, InboxIcon } from "@solar-icons/react/bold-duotone";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { CodeBlock } from "@/components/ui/code-block";
import { DataTable, type DataTableColumn } from "@/components/ui/data-table";
import { EmptyState } from "@/components/ui/empty-state";
import { Segmented, SegmentedItem } from "@/components/ui/segmented";
import { StatusDot } from "@/components/ui/status-dot";
import { Timeline, TimelineItem } from "@/components/ui/timeline";

import { Example, Section } from "./showcase";

type Job = { id: number; title: string; level: string; salary: number };

const JOBS: Job[] = [
  { id: 1, title: "Front-end", level: "Júnior", salary: 3500 },
  { id: 2, title: "Back-end", level: "Pleno", salary: 8000 },
  { id: 3, title: "Dados", level: "Sênior", salary: 14000 },
  { id: 4, title: "DevOps", level: "Pleno", salary: 9500 },
  { id: 5, title: "QA", level: "Júnior", salary: 3200 },
  { id: 6, title: "Mobile", level: "Sênior", salary: 13000 },
];

const COLUMNS: DataTableColumn<Job>[] = [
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
];

const SNIPPET = `const vaga = {
  cargo: "Desenvolvedor front-end",
  modalidade: "remoto",
};`;

export function Records() {
  return (
    <Section title="Dados">
      <Example name="DataTable" wide>
        <DataTable columns={COLUMNS} rows={JOBS} rowKey={(job) => job.id} pageSize={4} />
      </Example>
      <Example name="EmptyState">
        <EmptyState
          icon={<InboxIcon size={28} />}
          title="Nenhuma vaga salva"
          description="As vagas que você salvar aparecem aqui."
          actions={<Button size="sm">Ver vagas</Button>}
        />
      </Example>
      <Example name="Timeline">
        <Timeline>
          <TimelineItem
            title="Inscrição feita"
            time="1 de dez."
            dateTime="2026-12-01"
            marker={<CheckCircleIcon size={18} />}
          >
            Você passou a receber o aviso semanal.
          </TimelineItem>
          <TimelineItem
            title="Primeiro aviso"
            time="7 de dez."
            dateTime="2026-12-07"
            marker={<BellIcon size={18} />}
          >
            Enviamos as vagas novas.
          </TimelineItem>
          <TimelineItem title="Próximo aviso" />
        </Timeline>
      </Example>
      <Example name="StatusDot" className="gap-5">
        <StatusDot label="Ativo" showLabel />
        <StatusDot tone="info" label="Novo" showLabel />
        <StatusDot tone="danger" label="Encerrado" showLabel />
        <StatusDot tone="neutral" label="Pausado" showLabel />
      </Example>
      <Example name="Segmented">
        {(["md", "sm"] as const).map((size) => (
          <Segmented key={size} size={size} defaultValue="remoto" aria-label="Modalidade">
            <SegmentedItem value="remoto">Remoto</SegmentedItem>
            <SegmentedItem value="hibrido">Híbrido</SegmentedItem>
            <SegmentedItem value="presencial">Presencial</SegmentedItem>
          </Segmented>
        ))}
      </Example>
      <Example name="ButtonGroup">
        <ButtonGroup aria-label="Período">
          <Button variant="secondary" size="sm">
            Hoje
          </Button>
          <Button variant="secondary" size="sm">
            Semana
          </Button>
          <Button variant="secondary" size="sm">
            Mês
          </Button>
        </ButtonGroup>
        <ButtonGroup orientation="vertical" aria-label="Ações da vaga">
          <Button variant="secondary" size="sm">
            Salvar
          </Button>
          <Button variant="secondary" size="sm">
            Compartilhar
          </Button>
        </ButtonGroup>
      </Example>
      <Example name="CodeBlock">
        <CodeBlock filename="vaga.ts" code={SNIPPET} />
      </Example>
    </Section>
  );
}

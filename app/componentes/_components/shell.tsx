"use client";

import { BellIcon, CaseIcon, HomeIcon, SettingsIcon } from "@solar-icons/react/bold-duotone";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Command, CommandDialog, type CommandGroup } from "@/components/ui/command";
import { TreeView, TreeViewItem } from "@/components/ui/tree-view";

import { Example, Section } from "./showcase";
import { SidebarDemo } from "./sidebar-demo";

const PAGES = [
  { label: "Início", icon: <HomeIcon size={20} /> },
  { label: "Vagas", icon: <CaseIcon size={20} /> },
  { label: "Alertas", icon: <BellIcon size={20} /> },
];

export function Shell() {
  const [chosen, setChosen] = useState<string>();

  const groups: CommandGroup[] = [
    {
      label: "Páginas",
      options: PAGES.map(({ label, icon }) => ({
        value: label,
        label,
        icon,
        onSelect: () => setChosen(label),
      })),
    },
    {
      label: "Ações",
      options: [
        {
          value: "preferences",
          label: "Preferências",
          keywords: ["configurações", "ajustes"],
          icon: <SettingsIcon size={20} />,
          onSelect: () => setChosen("Preferências"),
        },
      ],
    },
  ];

  return (
    <Section title="Estrutura">
      <Example name="Sidebar · Cmd/Ctrl+B" wide className="block">
        <SidebarDemo className="rounded-2xl border border-line-soft" />
      </Example>
      <Example name="Command">
        <Command groups={groups} />
        <CommandDialog
          groups={groups}
          trigger={<Button variant="secondary">Abrir busca rápida</Button>}
        />
        <p role="status" className="text-sm text-ink-muted">
          {chosen && `Escolhido: ${chosen}`}
        </p>
      </Example>
      <Example name="TreeView" className="block">
        <TreeView aria-label="Áreas de atuação" defaultExpanded={["development"]}>
          <TreeViewItem value="development" label="Desenvolvimento">
            <TreeViewItem value="front-end" label="Front-end" />
            <TreeViewItem value="back-end" label="Back-end" />
            <TreeViewItem value="mobile" label="Mobile" disabled />
          </TreeViewItem>
          <TreeViewItem value="data" label="Dados">
            <TreeViewItem value="analysis" label="Análise de dados" />
            <TreeViewItem value="engineering" label="Engenharia de dados" />
          </TreeViewItem>
          <TreeViewItem value="support" label="Suporte" />
        </TreeView>
      </Example>
    </Section>
  );
}

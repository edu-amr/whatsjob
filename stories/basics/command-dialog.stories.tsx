import { CaseIcon, HomeIcon } from "@solar-icons/react/bold-duotone";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "@/components/ui/button";
import { CommandDialog, type CommandGroup } from "@/components/ui/command";

const GROUPS: CommandGroup[] = [
  {
    label: "Páginas",
    options: [
      { value: "home", label: "Início", icon: <HomeIcon size={20} /> },
      { value: "jobs", label: "Vagas", icon: <CaseIcon size={20} />, keywords: ["emprego"] },
    ],
  },
];

const meta = {
  title: "Components/Basics/Command dialog",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <CommandDialog
      groups={GROUPS}
      trigger={<Button variant="secondary">Abrir busca rápida</Button>}
    />
  ),
};

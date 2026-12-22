import { CaseIcon, HomeIcon } from "@solar-icons/react/bold-duotone";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Command, type CommandGroup } from "@/components/ui/command";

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
  title: "Components/Basics/Command",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => <Command groups={GROUPS} className="max-w-md" />,
};

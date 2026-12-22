import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const meta = {
  title: "Components/Basics/Dropdown menu",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary">Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>Vaga</DropdownMenuLabel>
        <DropdownMenuItem>Abrir</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled>Arquivar</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

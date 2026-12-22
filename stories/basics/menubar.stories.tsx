import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";

const meta = {
  title: "Components/Basics/Menubar",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>Arquivo</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Nova vaga</MenubarItem>
          <MenubarItem>Exportar</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
};

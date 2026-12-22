import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";

const meta = {
  title: "Components/Basics/Context menu",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className="inline-block rounded-xl border-2 border-dashed border-line px-6 py-3 text-sm">
        Clique com o botão direito
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Copiar link</ContextMenuItem>
        <ContextMenuItem>Denunciar</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
};

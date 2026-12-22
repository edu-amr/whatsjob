import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { TreeView, TreeViewItem } from "@/components/ui/tree-view";

const meta = {
  title: "Components/Basics/Tree view",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <TreeView aria-label="Áreas de atuação" defaultExpanded={["development"]} className="max-w-xs">
      <TreeViewItem value="development" label="Desenvolvimento">
        <TreeViewItem value="front-end" label="Front-end" />
        <TreeViewItem value="back-end" label="Back-end" />
      </TreeViewItem>
      <TreeViewItem value="support" label="Suporte" />
    </TreeView>
  ),
};

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { SidebarDemo } from "@/app/componentes/_components/sidebar-demo";

const meta = {
  title: "Components/Basics/Sidebar",
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof SidebarDemo> = {
  parameters: { layout: "fullscreen" },
  args: { defaultOpen: true },
  render: (args) => <SidebarDemo {...args} className="h-dvh" />,
};

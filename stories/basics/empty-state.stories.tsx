import { InboxIcon } from "@solar-icons/react/bold-duotone";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

const meta = {
  title: "Components/Basics/Empty state",
  decorators: [
    (Story) => (
      <div className="flex max-w-2xl flex-col items-start gap-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof EmptyState> = {
  args: { title: "Nenhuma vaga salva", description: "As vagas que você salvar aparecem aqui." },
  render: (args) => (
    <EmptyState
      {...args}
      icon={<InboxIcon size={28} />}
      actions={<Button size="sm">Ver vagas</Button>}
    />
  ),
};

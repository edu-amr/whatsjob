import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { FloatingInput, Input } from "@/components/ui/input";

const meta = {
  title: "Components/Basics/Input",
  decorators: [
    (Story) => (
      <div className="flex max-w-sm flex-col items-stretch gap-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <>
      <Input aria-label="Cargo" placeholder="Desenvolvedor front-end" />
      <FloatingInput label="Cidade" />
      <Input aria-label="Campo desabilitado" placeholder="Desabilitado" disabled />
    </>
  ),
};

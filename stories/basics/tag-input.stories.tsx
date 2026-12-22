import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { TagInput } from "@/components/ui/tag-input";

const meta = {
  title: "Components/Basics/Tag input",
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
    <TagInput
      aria-label="Tecnologias"
      defaultValue={["React", "Node.js"]}
      placeholder="Adicionar tecnologia"
    />
  ),
};

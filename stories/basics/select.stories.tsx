import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const meta = {
  title: "Components/Basics/Select",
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
    <Select>
      <SelectTrigger aria-label="Nível">
        <SelectValue placeholder="Escolha o nível" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="junior">Júnior</SelectItem>
        <SelectItem value="pleno">Pleno</SelectItem>
        <SelectItem value="senior">Sênior</SelectItem>
      </SelectContent>
    </Select>
  ),
};

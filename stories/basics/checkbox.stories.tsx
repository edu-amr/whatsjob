import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const meta = {
  title: "Components/Basics/Checkbox",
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
    <div className="flex items-center gap-3">
      <Checkbox id="aviso" defaultChecked />
      <Label htmlFor="aviso">Receber aviso semanal</Label>
    </div>
  ),
};

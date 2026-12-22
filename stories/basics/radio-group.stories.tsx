import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const meta = {
  title: "Components/Basics/Radio group",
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
    <RadioGroup defaultValue="remoto" aria-label="Modalidade">
      {["remoto", "híbrido", "presencial"].map((mode) => (
        <div key={mode} className="flex items-center gap-3">
          <RadioGroupItem id={mode} value={mode} />
          <Label htmlFor={mode} className="capitalize">
            {mode}
          </Label>
        </div>
      ))}
    </RadioGroup>
  ),
};

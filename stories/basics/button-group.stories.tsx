import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

const meta = {
  title: "Components/Basics/Button group",
  decorators: [
    (Story) => (
      <div className="flex max-w-2xl flex-col items-start gap-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <ButtonGroup aria-label="Período">
      {["Hoje", "Semana", "Mês"].map((period) => (
        <Button key={period} variant="secondary" size="sm">
          {period}
        </Button>
      ))}
    </ButtonGroup>
  ),
};

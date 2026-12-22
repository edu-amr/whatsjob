import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Combobox } from "@/components/ui/combobox";

const CITIES = ["São Paulo", "Brasília", "Belém", "Florianópolis", "Goiânia", "Recife"].map(
  (city) => ({ value: city, label: city }),
);

const meta = {
  title: "Components/Basics/Combobox",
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
  render: () => <Combobox aria-label="Cidade" options={CITIES} placeholder="Escolha a cidade" />,
};

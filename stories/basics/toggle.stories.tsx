import { HeartIcon } from "@solar-icons/react/linear";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Toggle } from "@/components/ui/toggle";

const meta = {
  title: "Components/Basics/Toggle",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <div className="flex gap-3">
      <Toggle aria-label="Favoritar">
        <HeartIcon size={18} />
        Favoritar
      </Toggle>
      <Toggle variant="outline" defaultPressed>
        Ativo
      </Toggle>
      <Toggle variant="outline" size="sm" disabled>
        Inativo
      </Toggle>
    </div>
  ),
};

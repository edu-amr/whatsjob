import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const meta = {
  title: "Components/Basics/Toggle group",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <ToggleGroup type="multiple" variant="outline" size="sm" defaultValue={["react"]}>
      <ToggleGroupItem value="react">React</ToggleGroupItem>
      <ToggleGroupItem value="java">Java</ToggleGroupItem>
      <ToggleGroupItem value="dados">Dados</ToggleGroupItem>
    </ToggleGroup>
  ),
};

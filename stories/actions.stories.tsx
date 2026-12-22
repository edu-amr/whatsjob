import { BellIcon, HeartIcon } from "@solar-icons/react/linear";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { Spinner } from "@/components/ui/spinner";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const meta = { title: "Ações" } satisfies Meta;

export default meta;

const VARIANTS = ["primary", "brand", "mint", "danger", "secondary", "ghost", "link"] as const;
const SIZES = ["sm", "md", "lg"] as const;

export const ButtonPlayground: StoryObj<typeof Button> = {
  name: "Button",
  args: { children: "Receber vagas", variant: "primary", size: "md", loading: false },
  argTypes: {
    variant: { control: "select", options: VARIANTS },
    size: { control: "inline-radio", options: SIZES },
    disabled: { control: "boolean" },
  },
  render: (args) => <Button {...args} />,
};

export const ButtonVariants: StoryObj = {
  name: "Button · todas",
  render: () => (
    <div className="flex flex-col items-start gap-4">
      {SIZES.map((size) => (
        <div key={size} className="flex flex-wrap items-center gap-3">
          {VARIANTS.map((variant) => (
            <Button key={variant} variant={variant} size={size}>
              {variant}
            </Button>
          ))}
        </div>
      ))}
      <div className="flex gap-3">
        <Button size="icon" aria-label="Avisos">
          <BellIcon size={20} />
        </Button>
        <Button size="icon-sm" variant="secondary" aria-label="Favoritar">
          <HeartIcon size={18} />
        </Button>
      </div>
    </div>
  ),
};

export const BadgePlayground: StoryObj<typeof Badge> = {
  name: "Badge",
  args: { children: "Remoto", variant: "mint", shape: "pill" },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "mint",
        "soft",
        "forest",
        "accent",
        "pale",
        "dark",
        "outline",
        "highlight",
        "danger",
      ],
    },
    shape: { control: "inline-radio", options: ["pill", "rounded"] },
  },
  render: (args) => <Badge {...args} />,
};

export const Toggles: StoryObj = {
  name: "Toggle",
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

export const ToggleGroups: StoryObj = {
  name: "ToggleGroup",
  render: () => (
    <ToggleGroup type="multiple" variant="outline" size="sm" defaultValue={["react"]}>
      <ToggleGroupItem value="react">React</ToggleGroupItem>
      <ToggleGroupItem value="java">Java</ToggleGroupItem>
      <ToggleGroupItem value="dados">Dados</ToggleGroupItem>
    </ToggleGroup>
  ),
};

export const Spinners: StoryObj = {
  name: "Spinner",
  render: () => <Spinner className="size-8 text-forest" />,
};

export const Keys: StoryObj = {
  name: "Kbd",
  render: () => (
    <span className="text-sm">
      <Kbd>⌘</Kbd> <Kbd>K</Kbd>
    </span>
  ),
};

import { BellIcon, HeartIcon } from "@solar-icons/react/linear";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "@/components/ui/button";

const VARIANTS = ["primary", "brand", "mint", "danger", "secondary", "ghost", "link"] as const;

const SIZES = ["sm", "md", "lg"] as const;

const meta = {
  title: "Components/Basics/Button",
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof Button> = {
  args: { children: "Receber vagas", variant: "primary", size: "md", loading: false },
  argTypes: {
    variant: { control: "select", options: VARIANTS },
    size: { control: "inline-radio", options: SIZES },
    disabled: { control: "boolean" },
  },
  render: (args) => <Button {...args} />,
};

export const Variants: StoryObj = {
  render: () => (
    <div className="flex flex-col items-start gap-4">
      {VARIANTS.map((variant) => (
        <div key={variant} className="flex flex-wrap items-center gap-3">
          {SIZES.map((size) => (
            <Button key={size} variant={variant} size={size}>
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

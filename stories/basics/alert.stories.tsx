import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Alert } from "@/components/ui/alert";

const meta = {
  title: "Components/Basics/Alert",
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof Alert> = {
  args: { variant: "info", title: "Aviso", children: "Texto de apoio do aviso." },
  argTypes: {
    variant: { control: "inline-radio", options: ["info", "success", "warning", "danger"] },
  },
  render: (args) => <Alert {...args} />,
};

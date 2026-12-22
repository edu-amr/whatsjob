import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const meta = {
  title: "Components/Basics/Field",
  decorators: [
    (Story) => (
      <div className="flex max-w-sm flex-col items-stretch gap-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof Field> = {
  args: { label: "Cargo", hint: "Como aparece no anúncio.", error: "" },
  render: (args) => (
    <Field {...args} htmlFor="cargo">
      <Input id="cargo" placeholder="Desenvolvedor front-end" />
    </Field>
  ),
};

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { InputOtp } from "@/components/ui/input-otp";

const meta = {
  title: "Components/Basics/Input otp",
  decorators: [
    (Story) => (
      <div className="flex max-w-sm flex-col items-stretch gap-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof InputOtp> = {
  args: { length: 6, disabled: false },
  render: (args) => <InputOtp {...args} aria-label="Código de verificação" />,
};

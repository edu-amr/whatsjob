import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { CodeBlock } from "@/components/ui/code-block";

const meta = {
  title: "Components/Basics/Code block",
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
  render: () => <CodeBlock filename="instalar.sh" code="npm install && npm run dev" />,
};

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { FileUpload } from "@/components/ui/file-upload";

const meta = {
  title: "Components/Basics/File upload",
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
  render: () => (
    <FileUpload
      accept=".pdf,.doc,.docx"
      maxSize={5 * 1024 * 1024}
      multiple
      hint="PDF ou Word, até 5 MB."
    />
  ),
};

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Pagination } from "@/components/ui/pagination";

const meta = {
  title: "Components/Basics/Pagination",
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof Pagination> = {
  args: { page: 3, totalPages: 8 },
  render: (args) => <Pagination {...args} hrefFor={(page) => `?pagina=${page}`} />,
};

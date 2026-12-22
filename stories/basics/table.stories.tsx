import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const meta = {
  title: "Components/Basics/Table",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Vaga</TableHead>
          <TableHead>Nível</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Front-end</TableCell>
          <TableCell>Júnior</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Back-end</TableCell>
          <TableCell>Pleno</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};

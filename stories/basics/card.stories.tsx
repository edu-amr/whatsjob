import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const meta = {
  title: "Components/Basics/Card",
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof Card> = {
  args: { variant: "outline", interactive: false },
  argTypes: {
    variant: { control: "select", options: ["outline", "strong", "mint", "soft", "cream"] },
  },
  render: (args) => (
    <Card {...args} className="max-w-xs">
      <CardHeader>
        <CardTitle>Front-end</CardTitle>
        <CardDescription>Desenvolvedor · Remoto</CardDescription>
      </CardHeader>
      <CardContent>Resumo da oportunidade.</CardContent>
      <CardFooter>
        <Button size="sm">Abrir</Button>
      </CardFooter>
    </Card>
  ),
};

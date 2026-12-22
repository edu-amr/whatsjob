import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function TabsDemo({ variant }: { variant: "pill" | "underline" }) {
  return (
    <Tabs defaultValue="junior">
      <TabsList variant={variant} aria-label="Nível">
        <TabsTrigger value="junior">Júnior</TabsTrigger>
        <TabsTrigger value="pleno">Pleno</TabsTrigger>
      </TabsList>
      <TabsContent value="junior">Primeiras oportunidades.</TabsContent>
      <TabsContent value="pleno">Para quem já tem estrada.</TabsContent>
    </Tabs>
  );
}

const meta = {
  title: "Components/Basics/Tabs",
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof TabsDemo> = {
  args: { variant: "pill" },
  argTypes: { variant: { control: "inline-radio", options: ["pill", "underline"] } },
  render: (args) => <TabsDemo {...args} />,
};

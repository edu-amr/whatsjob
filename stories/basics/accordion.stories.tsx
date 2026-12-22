import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const meta = {
  title: "Components/Basics/Accordion",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <Accordion type="single" collapsible defaultValue="um">
      <AccordionItem value="um">
        <AccordionTrigger>Primeiro item</AccordionTrigger>
        <AccordionContent>Conteúdo aberto por padrão.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="dois">
        <AccordionTrigger>Segundo item</AccordionTrigger>
        <AccordionContent>Conteúdo do segundo item.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert } from "@/components/ui/alert";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const meta = { title: "Conteúdo" } satisfies Meta;

export default meta;

export const CardPlayground: StoryObj<typeof Card> = {
  name: "Card",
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

export const AlertPlayground: StoryObj<typeof Alert> = {
  name: "Alert",
  args: { variant: "info", title: "Aviso", children: "Texto de apoio do aviso." },
  argTypes: {
    variant: { control: "inline-radio", options: ["info", "success", "warning", "danger"] },
  },
  render: (args) => <Alert {...args} />,
};

export const Accordions: StoryObj = {
  name: "Accordion",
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

export const Collapsibles: StoryObj = {
  name: "Collapsible",
  render: () => (
    <Collapsible>
      <CollapsibleTrigger asChild>
        <Button variant="secondary" size="sm">
          Ver requisitos
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <p className="pt-3 text-sm">Git, testes e inglês para leitura.</p>
      </CollapsibleContent>
    </Collapsible>
  ),
};

export const Avatars: StoryObj = {
  name: "Avatar",
  render: () => (
    <div className="flex items-center gap-3">
      {(["sm", "md", "lg"] as const).map((size) => (
        <Avatar key={size} size={size}>
          <AvatarFallback>WJ</AvatarFallback>
        </Avatar>
      ))}
      <Avatar>
        <AvatarImage src="/brand/mark.png" alt="WhatsJob" />
        <AvatarFallback>WJ</AvatarFallback>
      </Avatar>
    </div>
  ),
};

export const ProgressPlayground: StoryObj<typeof Progress> = {
  name: "Progress",
  args: { value: 65 },
  argTypes: { value: { control: { type: "range", min: 0, max: 100 } } },
  render: (args) => <Progress {...args} aria-label="Progresso" />,
};

export const Separators: StoryObj = {
  name: "Separator",
  render: () => <Separator />,
};

export const Skeletons: StoryObj = {
  name: "Skeleton",
  render: () => (
    <div className="flex max-w-sm items-center gap-3">
      <Skeleton className="size-11 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </div>
  ),
};

export const AspectRatios: StoryObj = {
  name: "AspectRatio",
  render: () => (
    <div className="max-w-sm">
      <AspectRatio ratio={16 / 9} className="rounded-2xl bg-mint-soft" />
    </div>
  ),
};

export const ScrollAreas: StoryObj = {
  name: "ScrollArea",
  render: () => (
    <ScrollArea className="h-48 max-w-sm rounded-2xl border-2 border-line-soft">
      <ul className="p-4">
        {Array.from({ length: 20 }, (_, index) => (
          <li key={index} className="border-b border-line-soft py-2 text-sm">
            Vaga {index + 1}
          </li>
        ))}
      </ul>
    </ScrollArea>
  ),
};

export const Tables: StoryObj = {
  name: "Table",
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

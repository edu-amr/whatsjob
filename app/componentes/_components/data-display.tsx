"use client";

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

import { Example, Section } from "./showcase";

const ALERTS = ["info", "success", "warning", "danger"] as const;
const CARDS = ["outline", "strong", "mint", "soft", "cream"] as const;

export function DataDisplay() {
  return (
    <Section title="Conteúdo">
      <Example name="Card" wide className="grid sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map((variant) => (
          <Card key={variant} variant={variant} interactive={variant === "outline"}>
            <CardHeader>
              <CardTitle>{variant}</CardTitle>
              <CardDescription>Desenvolvedor · Remoto</CardDescription>
            </CardHeader>
            <CardContent>Resumo da oportunidade.</CardContent>
            <CardFooter>
              <Button size="sm">Abrir</Button>
            </CardFooter>
          </Card>
        ))}
      </Example>
      <Example name="Alert" wide className="grid md:grid-cols-2">
        {ALERTS.map((variant) => (
          <Alert key={variant} variant={variant} title={`Aviso ${variant}`}>
            Texto de apoio do aviso.
          </Alert>
        ))}
      </Example>
      <Example name="Accordion" className="block">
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
      </Example>
      <Example name="Collapsible, Avatar e Progress" className="flex-col items-stretch">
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
        <Separator />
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
        <Progress value={65} aria-label="Progresso do perfil" />
      </Example>
      <Example name="Skeleton e AspectRatio" className="flex-col items-stretch">
        <div className="flex items-center gap-3">
          <Skeleton className="size-11 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-3 w-1/3" />
          </div>
        </div>
        <AspectRatio ratio={16 / 9} className="rounded-2xl bg-mint-soft" />
      </Example>
      <Example name="ScrollArea">
        <ScrollArea className="h-48 w-full rounded-2xl border-2 border-line-soft">
          <ul className="p-4">
            {Array.from({ length: 20 }, (_, index) => (
              <li key={index} className="border-b border-line-soft py-2 text-sm">
                Vaga {index + 1}
              </li>
            ))}
          </ul>
        </ScrollArea>
      </Example>
      <Example name="Table" wide>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Vaga</TableHead>
              <TableHead>Nível</TableHead>
              <TableHead>Modalidade</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[
              ["Front-end", "Júnior", "Remoto"],
              ["Back-end", "Pleno", "Híbrido"],
              ["Dados", "Sênior", "Presencial"],
            ].map((row) => (
              <TableRow key={row[0]}>
                {row.map((cell) => (
                  <TableCell key={cell}>{cell}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Example>
    </Section>
  );
}

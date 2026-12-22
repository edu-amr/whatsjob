"use client";

import { useState } from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Toast, ToastProvider, ToastViewport } from "@/components/ui/toast";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

import { Example, Section } from "./showcase";

const SIDES = ["right", "left", "top", "bottom"] as const;

export function Overlays() {
  const [toast, setToast] = useState<"success" | "danger">("success");
  const [open, setOpen] = useState(false);

  function show(variant: "success" | "danger") {
    setToast(variant);
    setOpen(true);
  }

  return (
    <Section title="Sobreposições">
      <Example name="Dialog e AlertDialog">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="secondary">Abrir diálogo</Button>
          </DialogTrigger>
          <DialogContent title="Nova vaga" description="Conte o essencial sobre a oportunidade.">
            <Button>Continuar</Button>
          </DialogContent>
        </Dialog>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="danger">Excluir</Button>
          </AlertDialogTrigger>
          <AlertDialogContent
            title="Parar de receber?"
            description="Seus dados de inscrição serão apagados."
          >
            <AlertDialogCancel>Voltar</AlertDialogCancel>
            <AlertDialogAction variant="danger">Parar</AlertDialogAction>
          </AlertDialogContent>
        </AlertDialog>
      </Example>
      <Example name="Sheet">
        {SIDES.map((side) => (
          <Sheet key={side}>
            <SheetTrigger asChild>
              <Button variant="secondary" size="sm">
                {side}
              </Button>
            </SheetTrigger>
            <SheetContent title={`Painel ${side}`} side={side}>
              <p>Conteúdo do painel.</p>
            </SheetContent>
          </Sheet>
        ))}
      </Example>
      <Example name="Popover, HoverCard e Tooltip">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="secondary">Popover</Button>
          </PopoverTrigger>
          <PopoverContent>
            <p className="font-semibold">Avisos</p>
            <p className="text-sm">Enviados uma vez por semana.</p>
          </PopoverContent>
        </Popover>
        <HoverCard openDelay={100}>
          <HoverCardTrigger asChild>
            <Button variant="link">HoverCard</Button>
          </HoverCardTrigger>
          <HoverCardContent>
            <p className="text-sm">Vagas coletadas de fontes abertas.</p>
          </HoverCardContent>
        </HoverCard>
        <TooltipProvider delayDuration={100}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost">Tooltip</Button>
            </TooltipTrigger>
            <TooltipContent>Dica rápida sobre o botão.</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </Example>
      <Example name="DropdownMenu e ContextMenu">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="secondary">Menu</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuLabel>Vaga</DropdownMenuLabel>
            <DropdownMenuItem>Abrir</DropdownMenuItem>
            <DropdownMenuItem disabled>Arquivar</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem checked>Só remotas</DropdownMenuCheckboxItem>
            <DropdownMenuRadioGroup value="recentes">
              <DropdownMenuRadioItem value="recentes">Mais recentes</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="antigas">Mais antigas</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Compartilhar</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>Copiar link</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuContent>
        </DropdownMenu>
        <ContextMenu>
          <ContextMenuTrigger className="rounded-xl border-2 border-dashed border-line px-6 py-3 text-sm">
            Clique com o botão direito
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem>Copiar link</ContextMenuItem>
            <ContextMenuItem>Denunciar</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </Example>
      <Example name="Toast" wide>
        <ToastProvider>
          <Button variant="brand" onClick={() => show("success")}>
            Mostrar sucesso
          </Button>
          <Button variant="secondary" onClick={() => show("danger")}>
            Mostrar erro
          </Button>
          <Toast
            open={open}
            onOpenChange={setOpen}
            variant={toast}
            title={toast === "danger" ? "Não foi possível salvar" : "Alerta salvo"}
            description="Você pode mudar quando quiser."
          />
          <ToastViewport />
        </ToastProvider>
      </Example>
    </Section>
  );
}

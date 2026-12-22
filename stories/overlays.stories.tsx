import type { Meta, StoryObj } from "@storybook/nextjs-vite";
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
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Toast, ToastProvider, ToastViewport } from "@/components/ui/toast";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const meta = { title: "Sobreposições" } satisfies Meta;

export default meta;

export const Dialogs: StoryObj = {
  name: "Dialog",
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Abrir diálogo</Button>
      </DialogTrigger>
      <DialogContent title="Nova vaga" description="Conte o essencial sobre a oportunidade.">
        <Button>Continuar</Button>
      </DialogContent>
    </Dialog>
  ),
};

export const AlertDialogs: StoryObj = {
  name: "AlertDialog",
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="danger">Excluir</Button>
      </AlertDialogTrigger>
      <AlertDialogContent title="Parar de receber?" description="Seus dados serão apagados.">
        <AlertDialogCancel>Voltar</AlertDialogCancel>
        <AlertDialogAction variant="danger">Parar</AlertDialogAction>
      </AlertDialogContent>
    </AlertDialog>
  ),
};

export const Sheets: StoryObj = {
  name: "Sheet",
  render: () => (
    <div className="flex flex-wrap gap-3">
      {(["right", "left", "top", "bottom"] as const).map((side) => (
        <Sheet key={side}>
          <SheetTrigger asChild>
            <Button variant="secondary">{side}</Button>
          </SheetTrigger>
          <SheetContent title={`Painel ${side}`} side={side}>
            <p>Conteúdo do painel.</p>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  ),
};

export const Popovers: StoryObj = {
  name: "Popover",
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="secondary">Popover</Button>
      </PopoverTrigger>
      <PopoverContent>Avisos enviados uma vez por semana.</PopoverContent>
    </Popover>
  ),
};

export const HoverCards: StoryObj = {
  name: "HoverCard",
  render: () => (
    <HoverCard openDelay={100}>
      <HoverCardTrigger asChild>
        <Button variant="link">Passe o mouse</Button>
      </HoverCardTrigger>
      <HoverCardContent>Vagas coletadas de fontes abertas.</HoverCardContent>
    </HoverCard>
  ),
};

export const Tooltips: StoryObj = {
  name: "Tooltip",
  render: () => (
    <TooltipProvider delayDuration={100}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost">Tooltip</Button>
        </TooltipTrigger>
        <TooltipContent>Dica rápida sobre o botão.</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
};

export const DropdownMenus: StoryObj = {
  name: "DropdownMenu",
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary">Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>Vaga</DropdownMenuLabel>
        <DropdownMenuItem>Abrir</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled>Arquivar</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const ContextMenus: StoryObj = {
  name: "ContextMenu",
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className="inline-block rounded-xl border-2 border-dashed border-line px-6 py-3 text-sm">
        Clique com o botão direito
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Copiar link</ContextMenuItem>
        <ContextMenuItem>Denunciar</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
};

function ToastDemo({ variant }: { variant: "neutral" | "success" | "danger" }) {
  const [open, setOpen] = useState(false);

  return (
    <ToastProvider>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Mostrar aviso
      </Button>
      <Toast
        open={open}
        onOpenChange={setOpen}
        variant={variant}
        title="Alerta salvo"
        description="Você pode mudar quando quiser."
      />
      <ToastViewport />
    </ToastProvider>
  );
}

export const Toasts: StoryObj<typeof ToastDemo> = {
  name: "Toast",
  args: { variant: "success" },
  argTypes: { variant: { control: "inline-radio", options: ["neutral", "success", "danger"] } },
  render: (args) => <ToastDemo {...args} />,
};

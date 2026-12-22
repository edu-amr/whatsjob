import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

const meta = {
  title: "Components/Basics/Alert dialog",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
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

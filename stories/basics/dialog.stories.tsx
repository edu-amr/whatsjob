import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

const meta = {
  title: "Components/Basics/Dialog",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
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

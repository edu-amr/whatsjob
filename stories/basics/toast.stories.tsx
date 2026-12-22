import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Toast, ToastProvider, ToastViewport } from "@/components/ui/toast";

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

const meta = {
  title: "Components/Basics/Toast",
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof ToastDemo> = {
  args: { variant: "success" },
  argTypes: { variant: { control: "inline-radio", options: ["neutral", "success", "danger"] } },
  render: (args) => <ToastDemo {...args} />,
};

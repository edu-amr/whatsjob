import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const meta = {
  title: "Components/Basics/Sheet",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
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

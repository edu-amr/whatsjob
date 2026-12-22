import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";

import { AnimatedList } from "@/components/ui/animated-list";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const ITEMS = ["Front-end", "Back-end", "Dados", "Mobile", "DevOps", "QA"];

function AnimatedListDemo() {
  const [visible, setVisible] = useState(1);

  return (
    <div className="max-w-sm">
      <Button size="sm" onClick={() => setVisible((visible % ITEMS.length) + 1)}>
        Adicionar
      </Button>
      <AnimatedList visible={visible}>
        {ITEMS.map((item) => (
          <div key={item} className="pb-2">
            <Card className="p-3">Nova vaga de {item}</Card>
          </div>
        ))}
      </AnimatedList>
    </div>
  );
}

const meta = {
  title: "Components/Basics/Animated list",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => <AnimatedListDemo />,
};

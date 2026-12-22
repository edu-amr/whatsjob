import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

const meta = {
  title: "Components/Basics/Collapsible",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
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

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Card } from "@/components/ui/card";
import { Carousel, CarouselItem } from "@/components/ui/carousel";

const ITEMS = ["Front-end", "Back-end", "Dados", "Mobile", "DevOps", "QA"];

const meta = {
  title: "Components/Basics/Carousel",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <Carousel label="Áreas">
      {ITEMS.map((item) => (
        <CarouselItem key={item}>
          <Card className="h-32 w-full">{item}</Card>
        </CarouselItem>
      ))}
    </Carousel>
  ),
};

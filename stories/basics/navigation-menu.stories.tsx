import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const meta = {
  title: "Components/Basics/Navigation menu",
} satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <NavigationMenu aria-label="Exemplo">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Áreas</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-48">
              {["Front-end", "Back-end", "Dados"].map((area) => (
                <li key={area}>
                  <NavigationMenuLink href="#">{area}</NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
};

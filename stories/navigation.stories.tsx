import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Pagination } from "@/components/ui/pagination";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const meta = { title: "Navegação" } satisfies Meta;

export default meta;

function TabsDemo({ variant }: { variant: "pill" | "underline" }) {
  return (
    <Tabs defaultValue="junior">
      <TabsList variant={variant} aria-label="Nível">
        <TabsTrigger value="junior">Júnior</TabsTrigger>
        <TabsTrigger value="pleno">Pleno</TabsTrigger>
      </TabsList>
      <TabsContent value="junior">Primeiras oportunidades.</TabsContent>
      <TabsContent value="pleno">Para quem já tem estrada.</TabsContent>
    </Tabs>
  );
}

export const TabsPlayground: StoryObj<typeof TabsDemo> = {
  name: "Tabs",
  args: { variant: "pill" },
  argTypes: { variant: { control: "inline-radio", options: ["pill", "underline"] } },
  render: (args) => <TabsDemo {...args} />,
};

export const NavigationMenus: StoryObj = {
  name: "NavigationMenu",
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

export const Menubars: StoryObj = {
  name: "Menubar",
  render: () => (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>Arquivo</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Nova vaga</MenubarItem>
          <MenubarItem>Exportar</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
};

export const Breadcrumbs: StoryObj = {
  name: "Breadcrumb",
  render: () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Vagas</BreadcrumbLink>
          <BreadcrumbSeparator />
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>Desenvolvedor front-end</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
};

export const Paginations: StoryObj<typeof Pagination> = {
  name: "Pagination",
  args: { page: 3, totalPages: 8 },
  render: (args) => <Pagination {...args} hrefFor={(page) => `?pagina=${page}`} />,
};

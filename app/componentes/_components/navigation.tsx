"use client";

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
  MenubarSeparator,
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

import { Example, Section } from "./showcase";

const TABS = [
  { value: "junior", label: "Júnior", text: "Primeiras oportunidades." },
  { value: "pleno", label: "Pleno", text: "Para quem já tem estrada." },
  { value: "senior", label: "Sênior", text: "Referência técnica do time." },
];

export function Navigation() {
  return (
    <Section title="Navegação">
      {(["pill", "underline"] as const).map((variant) => (
        <Example key={variant} name={`Tabs · ${variant}`} className="block">
          <Tabs defaultValue="junior">
            <TabsList variant={variant} aria-label="Nível">
              {TABS.map((tab) => (
                <TabsTrigger key={tab.value} value={tab.value}>
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {TABS.map((tab) => (
              <TabsContent key={tab.value} value={tab.value}>
                {tab.text}
              </TabsContent>
            ))}
          </Tabs>
        </Example>
      ))}
      <Example name="NavigationMenu">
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
            <NavigationMenuItem>
              <NavigationMenuLink href="#">Empresas</NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </Example>
      <Example name="Menubar">
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>Arquivo</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Nova vaga</MenubarItem>
              <MenubarSeparator />
              <MenubarItem>Exportar</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Exibir</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Lista</MenubarItem>
              <MenubarItem>Grade</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </Example>
      <Example name="Breadcrumb">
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
      </Example>
      <Example name="Pagination">
        <Pagination page={3} totalPages={8} hrefFor={(page) => `?pagina=${page}`} />
      </Example>
    </Section>
  );
}

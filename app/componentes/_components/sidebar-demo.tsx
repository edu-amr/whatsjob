"use client";

import {
  BellIcon,
  CaseRoundIcon,
  HomeIcon,
  SettingsIcon,
  WidgetAddIcon,
} from "@solar-icons/react/bold-duotone";
import { CardIcon, Logout2Icon, UserIcon } from "@solar-icons/react/linear";
import Image from "next/image";
import { useEffect, useState } from "react";

import { CommandDialog } from "@/components/ui/command";
import {
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarAccount,
  SidebarBrand,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMobileHeader,
  SidebarProvider,
  SidebarSearch,
  SidebarTrigger,
  SidebarUsage,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/cn";

const GROUPS = [
  {
    label: "Vagas",
    items: [
      { label: "Início", icon: HomeIcon, tone: "text-forest-dark" },
      { label: "Vagas abertas", icon: CaseRoundIcon, tone: "text-lilac", badge: 92 },
      { label: "Alertas", icon: BellIcon, tone: "text-forest-dark", badge: 3 },
    ],
  },
  {
    label: "Projeto",
    items: [
      { label: "Postar vaga", icon: WidgetAddIcon, tone: "text-forest" },
      { label: "Ajustes", icon: SettingsIcon, tone: "text-ink" },
    ],
  },
];

const brand = <Image src="/brand/mark.png" alt="" width={36} height={36} className="rounded-xl" />;

export function SidebarDemo({
  defaultOpen = true,
  className,
}: {
  defaultOpen?: boolean;
  className?: string;
}) {
  const [page, setPage] = useState("Início");
  const [searching, setSearching] = useState(false);
  useEffect(() => {
    function openSearch(event: KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      setSearching(true);
    }

    window.addEventListener("keydown", openSearch);
    return () => window.removeEventListener("keydown", openSearch);
  }, []);

  const commands = GROUPS.map((group) => ({
    label: group.label,
    options: group.items.map(({ label, icon: Icon }) => ({
      value: label,
      label,
      icon: <Icon size={20} />,
      onSelect: () => setPage(label),
    })),
  }));

  return (
    <SidebarProvider
      defaultOpen={defaultOpen}
      className={cn("h-128 flex-col overflow-hidden md:flex-row", className)}
    >
      <SidebarMobileHeader>
        <SidebarBrand href="#" mark={brand}>
          WhatsJob
        </SidebarBrand>
      </SidebarMobileHeader>
      <Sidebar>
        <SidebarHeader>
          <SidebarBrand href="#" mark={brand}>
            WhatsJob
          </SidebarBrand>
          <SidebarTrigger />
        </SidebarHeader>
        <SidebarSearch shortcut="⌘K" onClick={() => setSearching(true)} />
        <SidebarContent>
          {GROUPS.map((group) => (
            <SidebarGroup key={group.label} label={group.label}>
              <SidebarMenu>
                {group.items.map(({ label, icon: Icon, tone, ...item }) => (
                  <SidebarMenuButton
                    key={label}
                    icon={<Icon size={20} />}
                    iconClassName={tone}
                    badge={"badge" in item ? item.badge : undefined}
                    active={page === label}
                    onClick={() => setPage(label)}
                  >
                    {label}
                  </SidebarMenuButton>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarFooter>
          <SidebarUsage label="Alertas da semana" used={42} total={80} />
          <SidebarAccount name="Marina Souza" detail="marina@exemplo.com" initials="MS">
            <DropdownMenuLabel>Minha conta</DropdownMenuLabel>
            <DropdownMenuItem>
              <UserIcon size={18} />
              Perfil
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CardIcon size={18} />
              Apoiar o projeto
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Logout2Icon size={18} />
              Sair
            </DropdownMenuItem>
          </SidebarAccount>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <h3 className="text-2xl">{page}</h3>
        <p className="mt-2 text-sm text-ink-muted">Conteúdo da página selecionada.</p>
      </SidebarInset>
      <CommandDialog open={searching} onOpenChange={setSearching} groups={commands} />
    </SidebarProvider>
  );
}

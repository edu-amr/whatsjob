"use client";

import {
  MagnifierIcon,
  SidebarMinimalisticIcon,
  SortVerticalIcon,
} from "@solar-icons/react/linear";
import Link from "next/link";
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  type RefObject,
  use,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { cn } from "@/lib/cn";

import { Avatar, AvatarFallback } from "./avatar";
import { Badge } from "./badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "./dropdown-menu";
import { Kbd } from "./kbd";
import { Sheet, SheetContent } from "./sheet";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip";

const MOBILE_QUERY = "(max-width: 767px)";

function subscribeToMobile(onChange: () => void) {
  const media = window.matchMedia(MOBILE_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function useIsMobile() {
  return useSyncExternalStore(
    subscribeToMobile,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false,
  );
}

type SidebarContextValue = {
  collapsed: boolean;
  isMobile: boolean;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  toggle: () => void;
  returnFocusRef: RefObject<HTMLElement | null>;
};

const SidebarContext = createContext<SidebarContextValue | null>(null);

export function useSidebar() {
  const context = use(SidebarContext);
  if (!context) throw new Error("useSidebar precisa de um SidebarProvider");
  return context;
}

type SidebarProviderProps = ComponentProps<"div"> & {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function SidebarProvider({
  className,
  open: openProp,
  defaultOpen = true,
  onOpenChange,
  ...props
}: SidebarProviderProps) {
  const [openState, setOpenState] = useState(defaultOpen);
  const [openMobile, setOpenMobileState] = useState(false);
  const isMobile = useIsMobile();
  const returnFocusRef = useRef<HTMLElement>(null);
  const open = openProp ?? openState;

  function setOpenMobile(next: boolean) {
    if (next) returnFocusRef.current = document.activeElement as HTMLElement | null;
    setOpenMobileState(next);
  }

  function toggle() {
    if (isMobile) {
      setOpenMobile(!openMobile);
      return;
    }
    setOpenState(!open);
    onOpenChange?.(!open);
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const isShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "b";
      const isEditing = event.target instanceof HTMLElement && event.target.isContentEditable;
      if (!isShortcut || event.repeat || isEditing) return;
      event.preventDefault();
      toggle();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  return (
    <SidebarContext
      value={{
        collapsed: !isMobile && !open,
        isMobile,
        openMobile,
        setOpenMobile,
        toggle,
        returnFocusRef,
      }}
    >
      <TooltipProvider delayDuration={100}>
        <div
          data-slot="sidebar-provider"
          className={cn("flex min-h-0 w-full", className)}
          {...props}
        />
      </TooltipProvider>
    </SidebarContext>
  );
}

type SidebarProps = ComponentProps<"aside"> & { title?: string };

export function Sidebar({ className, title = "Menu", children, ...props }: SidebarProps) {
  const { collapsed, isMobile, openMobile, setOpenMobile, returnFocusRef } = useSidebar();

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile}>
        <SheetContent
          side="left"
          title={title}
          className="max-w-80 gap-4 bg-mint-faint p-4"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            returnFocusRef.current?.focus();
          }}
        >
          <div
            data-slot="sidebar"
            className={cn(
              "flex min-h-0 flex-1 flex-col gap-4 [&_[data-slot=sidebar-header]]:hidden",
              className,
            )}
          >
            {children}
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <aside
      data-slot="sidebar"
      data-state={collapsed ? "collapsed" : "expanded"}
      className={cn(
        "group/sidebar hidden h-full w-68 shrink-0 flex-col gap-4 bg-mint-faint p-3 transition-[width] duration-300 data-[state=collapsed]:w-20 md:flex",
        className,
      )}
      {...props}
    >
      {children}
    </aside>
  );
}

export function SidebarTrigger({ className, onClick, ...props }: ComponentProps<"button">) {
  const { collapsed, isMobile, openMobile, toggle } = useSidebar();

  return (
    <button
      data-slot="sidebar-trigger"
      type="button"
      aria-label="Alternar barra lateral"
      aria-expanded={isMobile ? openMobile : !collapsed}
      className={cn(
        "inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl focus-ring transition-colors hover:bg-mint-faint",
        className,
      )}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) toggle();
      }}
      {...props}
    >
      <SidebarMinimalisticIcon size={20} aria-hidden />
    </button>
  );
}

export function SidebarHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-header"
      className={cn(
        "flex min-h-10 items-center justify-between gap-2 group-data-[state=collapsed]/sidebar:flex-col group-data-[state=collapsed]/sidebar:justify-center",
        className,
      )}
      {...props}
    />
  );
}

type SidebarBrandProps = { mark: ReactNode; href: string; children: string; className?: string };

export function SidebarBrand({ mark, href, children, className }: SidebarBrandProps) {
  const { collapsed } = useSidebar();

  return (
    <Link
      href={href}
      data-slot="sidebar-brand"
      className={cn("flex min-w-0 items-center gap-2.5 rounded-xl px-1 focus-ring", className)}
    >
      <span aria-hidden className="flex size-9 shrink-0 items-center justify-center">
        {mark}
      </span>
      <span className={cn("truncate font-display text-lg font-semibold", collapsed && "sr-only")}>
        {children}
      </span>
    </Link>
  );
}

type SidebarSearchProps = Omit<ComponentProps<"button">, "children"> & {
  label?: string;
  shortcut?: string;
};

export function SidebarSearch({
  label = "Busca rápida",
  shortcut,
  className,
  ...props
}: SidebarSearchProps) {
  const { collapsed } = useSidebar();

  return (
    <button
      data-slot="sidebar-search"
      type="button"
      aria-label={label}
      className={cn(
        "flex h-11 shrink-0 cursor-pointer items-center gap-3 rounded-xl bg-white px-3 text-sm text-ink-muted ring-1 ring-line-soft focus-ring transition-colors hover:text-ink hover:ring-line",
        collapsed && "justify-center px-0",
        className,
      )}
      {...props}
    >
      <MagnifierIcon size={20} aria-hidden />
      {!collapsed && (
        <>
          <span className="flex-1 text-left">{label}</span>
          {shortcut && <Kbd>{shortcut}</Kbd>}
        </>
      )}
    </button>
  );
}

type SidebarUsageProps = { label: string; used: number; total: number; className?: string };

export function SidebarUsage({ label, used, total, className }: SidebarUsageProps) {
  const { collapsed } = useSidebar();
  const percent = Math.min(100, Math.round((used / total) * 100));
  const text = `${used} de ${total}`;
  const ring = (
    <svg aria-hidden viewBox="0 0 36 36" className="size-9 shrink-0 -rotate-90 fill-none">
      <circle cx="18" cy="18" r="15" strokeWidth="4" className="stroke-mint" />
      <circle
        cx="18"
        cy="18"
        r="15"
        strokeWidth="4"
        strokeLinecap="round"
        pathLength="100"
        strokeDasharray={`${percent} 100`}
        className="stroke-forest"
      />
    </svg>
  );

  return (
    <div
      data-slot="sidebar-usage"
      title={collapsed ? `${label}: ${text}` : undefined}
      className={cn(
        "flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-line-soft",
        collapsed && "justify-center px-0",
        className,
      )}
    >
      <p className={cn("min-w-0 flex-1", collapsed && "sr-only")}>
        <span className="block truncate text-xs text-ink-muted">{label}</span>
        <span className="block text-sm font-semibold tabular-nums">{text}</span>
      </p>
      {ring}
    </div>
  );
}

type SidebarAccountProps = {
  name: string;
  detail: string;
  initials: string;
  children: ReactNode;
  className?: string;
};

export function SidebarAccount({
  name,
  detail,
  initials,
  children,
  className,
}: SidebarAccountProps) {
  const { collapsed } = useSidebar();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        data-slot="sidebar-account"
        aria-label={`Conta de ${name}`}
        className={cn(
          "flex w-full cursor-pointer items-center gap-3 rounded-2xl p-2 text-left focus-ring transition-colors hover:bg-white data-[state=open]:bg-white",
          collapsed && "justify-center px-0",
          className,
        )}
      >
        <Avatar size="sm">
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        {!collapsed && (
          <>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold">{name}</span>
              <span className="block truncate text-xs text-ink-muted">{detail}</span>
            </span>
            <SortVerticalIcon size={18} aria-hidden className="shrink-0 text-ink-muted" />
          </>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side={collapsed ? "right" : "top"}
        align={collapsed ? "end" : "start"}
        className="w-60"
      >
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function SidebarInset({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-inset"
      className={cn("min-w-0 flex-1 overflow-y-auto bg-white p-6", className)}
      {...props}
    />
  );
}

export function SidebarMobileHeader({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-mobile-header"
      className={cn(
        "flex items-center gap-3 border-b border-line-soft bg-white p-3 md:hidden",
        className,
      )}
      {...props}
    >
      <SidebarTrigger />
      {children}
    </div>
  );
}

export function SidebarContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-content"
      className={cn("-m-1 flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-1", className)}
      {...props}
    />
  );
}

export function SidebarFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-footer"
      className={cn("mt-auto flex flex-col gap-2", className)}
      {...props}
    />
  );
}

type SidebarGroupProps = ComponentProps<"div"> & { label?: string };

export function SidebarGroup({ className, label, children, ...props }: SidebarGroupProps) {
  const { collapsed } = useSidebar();
  const labelId = useId();

  return (
    <div
      data-slot="sidebar-group"
      role="group"
      aria-labelledby={label ? labelId : undefined}
      className={cn("flex flex-col gap-1", className)}
      {...props}
    >
      {label && (
        <div
          id={labelId}
          data-slot="sidebar-group-label"
          className={cn(
            "px-3 pt-1 pb-1.5 text-xs font-semibold tracking-wide text-ink-muted uppercase",
            collapsed && "sr-only",
          )}
        >
          {label}
        </div>
      )}
      {children}
    </div>
  );
}

export function SidebarMenu({ className, ...props }: ComponentProps<"ul">) {
  return (
    <ul data-slot="sidebar-menu" className={cn("flex flex-col gap-1", className)} {...props} />
  );
}

type SidebarMenuButtonProps = {
  icon: ReactNode;
  children: string;
  active?: boolean;
  badge?: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  iconClassName?: string;
};

export function SidebarMenuButton({
  icon,
  children,
  active = false,
  badge,
  href,
  onClick,
  className,
  iconClassName,
}: SidebarMenuButtonProps) {
  const { collapsed, setOpenMobile } = useSidebar();
  const shared = {
    "data-slot": "sidebar-menu-button",
    "data-active": active || undefined,
    "aria-current": active ? ("page" as const) : undefined,
    className: cn(
      "relative flex h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-left text-sm font-medium text-ink-secondary focus-ring transition-all hover:bg-white hover:text-ink data-active:bg-white data-active:font-semibold data-active:text-forest-dark data-active:shadow-xs",
      collapsed && "justify-center px-0",
      className,
    ),
    onClick: () => {
      onClick?.();
      setOpenMobile(false);
    },
  };
  const content = (
    <>
      <span aria-hidden className={cn("flex shrink-0 text-forest", iconClassName)}>
        {icon}
      </span>
      <span className={cn("min-w-0 flex-1 truncate", collapsed && "sr-only")}>{children}</span>
      {badge != null && (
        <Badge
          variant="pale"
          className={cn("px-2 py-0 text-xs tabular-nums", collapsed && "sr-only")}
        >
          {badge}
        </Badge>
      )}
      {badge != null && collapsed && (
        <span aria-hidden className="absolute top-2 right-3 size-2 rounded-full bg-accent-strong" />
      )}
    </>
  );
  const button = href ? (
    <Link href={href} {...shared}>
      {content}
    </Link>
  ) : (
    <button type="button" {...shared}>
      {content}
    </button>
  );

  return (
    <li data-slot="sidebar-menu-item">
      <Tooltip>
        <TooltipTrigger asChild>{button}</TooltipTrigger>
        {collapsed && <TooltipContent side="right">{children}</TooltipContent>}
      </Tooltip>
    </li>
  );
}

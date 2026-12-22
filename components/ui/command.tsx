"use client";

import { MagnifierIcon } from "@solar-icons/react/linear";
import { type ComponentProps, type KeyboardEvent, type ReactNode, useId, useState } from "react";

import { cn } from "@/lib/cn";

import { Dialog, DialogContent, DialogTrigger } from "./dialog";
import { Kbd } from "./kbd";
import { MENU_LABEL } from "./surface";

export type CommandOption = {
  value: string;
  label: string;
  keywords?: string[];
  icon?: ReactNode;
  shortcut?: string;
  disabled?: boolean;
  onSelect?: () => void;
};

export type CommandGroup = { label: string; options: CommandOption[] };

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

function filterGroups(groups: CommandGroup[], query: string) {
  const terms = normalize(query).split(/\s+/).filter(Boolean);

  return groups
    .map((group) => ({
      ...group,
      options: group.options.filter((option) => {
        const text = normalize([option.label, ...(option.keywords ?? [])].join(" "));
        return terms.every((term) => text.includes(term));
      }),
    }))
    .filter((group) => group.options.length > 0);
}

type CommandProps = ComponentProps<"div"> & {
  groups: CommandGroup[];
  label?: string;
  placeholder?: string;
  emptyText?: string;
};

export function Command({
  className,
  groups,
  label = "Buscar comando",
  placeholder = "O que você procura?",
  emptyText = "Nada encontrado.",
  ...props
}: CommandProps) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [activeValue, setActiveValue] = useState<string>();

  const results = filterGroups(groups, query);
  const enabled = results.flatMap((group) => group.options).filter((option) => !option.disabled);
  const active = enabled.find((option) => option.value === activeValue) ?? enabled[0];
  const optionId = (value: string) => `${id}-option-${value}`;

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return;

    if (event.key === "Enter") {
      event.preventDefault();
      active?.onSelect?.();
      return;
    }

    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    if (!active) return;

    const step = event.key === "ArrowDown" ? 1 : -1;
    const next = enabled[(enabled.indexOf(active) + step + enabled.length) % enabled.length];
    setActiveValue(next.value);
    document.getElementById(optionId(next.value))?.scrollIntoView({ block: "nearest" });
  }

  return (
    <div
      data-slot="command"
      className={cn(
        "flex w-full min-w-0 flex-col overflow-hidden rounded-2xl bg-white text-ink ring-1 ring-line",
        className,
      )}
      {...props}
    >
      <div
        data-slot="command-search"
        className="flex items-center gap-3 border-b-[1.5px] border-line px-4 transition-colors focus-within:border-accent-strong"
      >
        <MagnifierIcon size={20} aria-hidden className="shrink-0 text-ink-muted" />
        <input
          data-slot="command-input"
          role="combobox"
          aria-label={label}
          aria-expanded
          aria-controls={`${id}-list`}
          aria-activedescendant={active && optionId(active.value)}
          aria-autocomplete="list"
          autoComplete="off"
          spellCheck={false}
          placeholder={placeholder}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveValue(undefined);
          }}
          onKeyDown={handleKeyDown}
          className="h-12 w-full min-w-0 bg-transparent outline-none placeholder:text-ink-muted"
        />
      </div>
      <div
        id={`${id}-list`}
        role="listbox"
        aria-label={label}
        data-slot="command-list"
        className="max-h-72 overflow-y-auto"
      >
        {results.map((group, index) => (
          <div
            key={group.label}
            role="group"
            aria-labelledby={`${id}-group-${index}`}
            data-slot="command-group"
            className="p-2"
          >
            <div
              id={`${id}-group-${index}`}
              role="presentation"
              className={cn(MENU_LABEL, "px-3 py-1")}
            >
              {group.label}
            </div>
            {group.options.map((option) => (
              <div
                key={option.value}
                id={optionId(option.value)}
                role="option"
                aria-selected={option === active}
                aria-disabled={option.disabled || undefined}
                data-slot="command-item"
                onMouseDown={(event) => event.preventDefault()}
                onMouseMove={() => !option.disabled && setActiveValue(option.value)}
                onClick={() => !option.disabled && option.onSelect?.()}
                className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm select-none aria-disabled:cursor-default aria-disabled:opacity-50 aria-selected:bg-accent-soft"
              >
                {option.icon && (
                  <span aria-hidden className="flex shrink-0 text-forest">
                    {option.icon}
                  </span>
                )}
                <span className="min-w-0 flex-1 truncate">{option.label}</span>
                {option.shortcut && <Kbd>{option.shortcut}</Kbd>}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div role="status" data-slot="command-empty">
        {results.length === 0 && (
          <p className="px-4 py-8 text-center text-sm text-ink-muted">{emptyText}</p>
        )}
      </div>
    </div>
  );
}

type CommandDialogProps = Omit<CommandProps, "title"> & {
  title?: string;
  trigger?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function CommandDialog({
  title = "Busca rápida",
  trigger,
  open: openProp,
  onOpenChange,
  groups,
  ...props
}: CommandDialogProps) {
  const [openState, setOpenState] = useState(false);

  function setOpen(next: boolean) {
    setOpenState(next);
    onOpenChange?.(next);
  }

  const closingGroups = groups.map((group) => ({
    ...group,
    options: group.options.map((option) => ({
      ...option,
      onSelect: () => {
        setOpen(false);
        option.onSelect?.();
      },
    })),
  }));

  return (
    <Dialog open={openProp ?? openState} onOpenChange={setOpen}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent title={title} className="max-w-lg">
        <Command
          groups={closingGroups}
          {...props}
          className={cn("-mx-3 ring-0", props.className)}
        />
      </DialogContent>
    </Dialog>
  );
}

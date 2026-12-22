"use client";

import { AltArrowDownIcon, CheckIcon, MagnifierIcon } from "@solar-icons/react/linear";
import { type ComponentProps, type KeyboardEvent, useId, useState } from "react";

import { cn } from "@/lib/cn";

import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { FIELD, MENU_ITEM } from "./surface";

export type ComboboxOption = { value: string; label: string };

type ComboboxProps = Omit<ComponentProps<"button">, "value" | "defaultValue" | "name"> & {
  options: ComboboxOption[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  name?: string;
};

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

export function Combobox({
  options,
  value,
  defaultValue = null,
  onValueChange,
  placeholder = "Selecione",
  searchPlaceholder = "Buscar",
  emptyMessage = "Nada encontrado.",
  name,
  className,
  "aria-describedby": describedBy,
  ...props
}: ComboboxProps) {
  const id = useId();
  const [internal, setInternal] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const current = value !== undefined ? value : internal;
  const selected = options.find((option) => option.value === current);
  const matches = options.filter((option) => normalize(option.label).includes(normalize(query)));
  const optionId = (index: number) => `${id}-option-${index}`;

  function handleOpenChange(next: boolean) {
    setOpen(next);
    setQuery("");
    setActive(
      Math.max(
        0,
        options.findIndex((option) => option.value === current),
      ),
    );
  }

  function select(option: ComboboxOption) {
    if (value === undefined) setInternal(option.value);
    onValueChange?.(option.value);
    setOpen(false);
  }

  function move(index: number) {
    const next = Math.max(0, Math.min(index, matches.length - 1));
    setActive(next);
    document.getElementById(optionId(next))?.scrollIntoView({ block: "nearest" });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return;
    const targets: Record<string, number> = {
      ArrowDown: active + 1,
      ArrowUp: active - 1,
      PageDown: active + 8,
      PageUp: active - 8,
    };

    if (event.key in targets) {
      event.preventDefault();
      move(targets[event.key]);
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (matches[active]) select(matches[active]);
    }
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <button
          type="button"
          data-slot="combobox-trigger"
          aria-describedby={[`${id}-value`, describedBy].filter(Boolean).join(" ")}
          className={cn(
            FIELD,
            "group flex h-12 cursor-pointer items-center justify-between gap-3 px-5 text-left",
            className,
          )}
          {...props}
        >
          <span id={`${id}-value`} className={cn("truncate", !selected && "text-ink-muted")}>
            {selected?.label ?? placeholder}
          </span>
          <AltArrowDownIcon
            size={18}
            aria-hidden
            className="shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180"
          />
        </button>
      </PopoverTrigger>
      <PopoverContent
        data-slot="combobox-content"
        align="start"
        className="w-(--radix-popover-trigger-width) min-w-56 gap-1 p-0 py-2"
      >
        <div className="flex items-center gap-2 border-b border-line-soft px-4 pb-2">
          <MagnifierIcon size={18} aria-hidden className="shrink-0 text-ink-muted" />
          <input
            role="combobox"
            aria-label={searchPlaceholder}
            aria-expanded
            aria-controls={`${id}-list`}
            aria-autocomplete="list"
            aria-activedescendant={matches[active] ? optionId(active) : undefined}
            autoComplete="off"
            placeholder={searchPlaceholder}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={handleKeyDown}
            className="h-9 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-ink-muted"
          />
        </div>
        <div
          id={`${id}-list`}
          role="listbox"
          aria-label={placeholder}
          className="max-h-60 overflow-y-auto text-sm"
        >
          {matches.map((option, index) => (
            <div
              key={option.value}
              id={optionId(index)}
              role="option"
              aria-selected={option.value === current}
              data-highlighted={index === active ? "" : undefined}
              onPointerMove={() => setActive(index)}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => select(option)}
              className={cn(MENU_ITEM, "justify-between aria-selected:font-semibold")}
            >
              {option.label}
              {option.value === current && <CheckIcon size={18} aria-hidden />}
            </div>
          ))}
        </div>
        <p role="status" className={cn("px-4 text-sm text-ink-muted", !matches.length && "py-2")}>
          {matches.length ? "" : emptyMessage}
        </p>
      </PopoverContent>
      {name && <input type="hidden" name={name} value={current ?? ""} />}
    </Popover>
  );
}

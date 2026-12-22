"use client";

import { AddCircleIcon, MinusCircleIcon } from "@solar-icons/react/linear";
import { type ComponentProps, type KeyboardEvent, useState } from "react";

import { cn } from "@/lib/cn";

import { FIELD } from "./surface";

const STEP_BUTTON =
  "absolute top-1/2 flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-xl text-ink transition-colors focus-ring hover:bg-mint-faint disabled:pointer-events-none disabled:opacity-40";

type NumberInputProps = Omit<
  ComponentProps<"input">,
  "value" | "defaultValue" | "onChange" | "type" | "min" | "max" | "step" | "name"
> & {
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
  formatOptions?: Intl.NumberFormatOptions;
  name?: string;
};

function parseNumber(text: string, percent: boolean) {
  const normalized = text.replace(/[^\d,-]/g, "").replace(",", ".");
  const parsed = Number.parseFloat(normalized);
  if (Number.isNaN(parsed)) return null;
  return percent ? parsed / 100 : parsed;
}

export function NumberInput({
  value,
  defaultValue = null,
  onValueChange,
  min = -Infinity,
  max = Infinity,
  step = 1,
  formatOptions,
  name,
  disabled,
  readOnly,
  className,
  onBlur,
  onKeyDown,
  ...props
}: NumberInputProps) {
  const [internal, setInternal] = useState(defaultValue);
  const [draft, setDraft] = useState<string | null>(null);
  const committed = value !== undefined ? value : internal;
  const format = new Intl.NumberFormat("pt-BR", formatOptions);
  const clamp = (next: number) => Math.min(max, Math.max(min, next));
  const typed = draft === null ? null : parseNumber(draft, formatOptions?.style === "percent");
  const current = draft === null ? committed : typed === null ? null : clamp(typed);
  const locked = disabled || readOnly;

  function commit(next: number | null) {
    setDraft(null);
    if (next === committed) return;
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  }

  function stepBy(amount: number) {
    if (locked) return;
    const start = Number.isFinite(min) ? min : 0;
    const next = current === null ? start : Number((current + amount).toFixed(10));
    commit(clamp(next));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    onKeyDown?.(event);
    const steps: Record<string, number> = {
      ArrowUp: step,
      ArrowDown: -step,
      PageUp: step * 10,
      PageDown: -step * 10,
    };

    if (event.key in steps) {
      event.preventDefault();
      stepBy(steps[event.key]);
    } else if (event.key === "Enter") {
      commit(current);
    }
  }

  return (
    <div data-slot="number-input" className={cn("relative w-full", className)}>
      <button
        type="button"
        tabIndex={-1}
        aria-label="Diminuir"
        disabled={locked || (current !== null && current <= min)}
        onClick={() => stepBy(-step)}
        className={cn(STEP_BUTTON, "left-1.5")}
      >
        <MinusCircleIcon size={20} aria-hidden />
      </button>
      <input
        type="text"
        role="spinbutton"
        inputMode={min >= 0 ? "decimal" : "text"}
        autoComplete="off"
        aria-valuenow={current ?? undefined}
        aria-valuemin={Number.isFinite(min) ? min : undefined}
        aria-valuemax={Number.isFinite(max) ? max : undefined}
        aria-valuetext={current === null ? undefined : format.format(current)}
        disabled={disabled}
        readOnly={readOnly}
        value={draft ?? (committed === null ? "" : format.format(committed))}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={(event) => {
          onBlur?.(event);
          if (draft !== null) commit(current);
        }}
        onKeyDown={handleKeyDown}
        className={cn(FIELD, "h-12 px-12 text-center tabular-nums")}
        {...props}
      />
      <button
        type="button"
        tabIndex={-1}
        aria-label="Aumentar"
        disabled={locked || (current !== null && current >= max)}
        onClick={() => stepBy(step)}
        className={cn(STEP_BUTTON, "right-1.5")}
      >
        <AddCircleIcon size={20} aria-hidden />
      </button>
      {name && <input type="hidden" name={name} value={current ?? ""} disabled={disabled} />}
    </div>
  );
}

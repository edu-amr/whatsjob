"use client";

import { AltArrowLeftIcon, AltArrowRightIcon, CalendarIcon } from "@solar-icons/react/linear";
import { type ComponentProps, type KeyboardEvent, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";

import { cn } from "@/lib/cn";

import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { FIELD } from "./surface";

const MONTH = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" });
const SHORT_DATE = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short" });
const FULL_DATE = new Intl.DateTimeFormat("pt-BR", { dateStyle: "full" });
const WEEKDAY_SHORT = new Intl.DateTimeFormat("pt-BR", { weekday: "narrow" });
const WEEKDAY_LONG = new Intl.DateTimeFormat("pt-BR", { weekday: "long" });
// 1 de janeiro de 2023 foi um domingo.
const WEEKDAYS = Array.from({ length: 7 }, (_, index) => new Date(2023, 0, index + 1));

const NAV_BUTTON =
  "flex size-9 cursor-pointer items-center justify-center rounded-xl transition-colors focus-ring hover:bg-mint-faint disabled:pointer-events-none disabled:opacity-40";

function addDays(date: Date, amount: number) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount);
}

function addMonths(date: Date, amount: number) {
  const lastDay = new Date(date.getFullYear(), date.getMonth() + amount + 1, 0).getDate();
  return new Date(date.getFullYear(), date.getMonth() + amount, Math.min(date.getDate(), lastDay));
}

function startOfDay(date: Date) {
  return addDays(date, 0);
}

function isSameDay(first: Date, second: Date) {
  return startOfDay(first).getTime() === startOfDay(second).getTime();
}

function clampDate(date: Date, min?: Date, max?: Date) {
  if (min && date < startOfDay(min)) return startOfDay(min);
  if (max && date > startOfDay(max)) return startOfDay(max);
  return date;
}

function toFormValue(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

type CalendarProps = {
  value: Date | null;
  onSelect: (date: Date) => void;
  min?: Date;
  max?: Date;
};

function Calendar({ value, onSelect, min, max }: CalendarProps) {
  const titleId = useId();
  const gridRef = useRef<HTMLTableElement>(null);
  const [focused, setFocused] = useState(() =>
    clampDate(startOfDay(value ?? new Date()), min, max),
  );
  const year = focused.getFullYear();
  const month = focused.getMonth();
  const offset = new Date(year, month, 1).getDay();
  const length = new Date(year, month + 1, 0).getDate();
  const weeks = Array.from({ length: Math.ceil((offset + length) / 7) }, (_, week) =>
    Array.from({ length: 7 }, (_, weekday) => {
      const day = week * 7 + weekday - offset + 1;
      return day >= 1 && day <= length ? new Date(year, month, day) : null;
    }),
  );
  const move = (date: Date) => setFocused(clampDate(date, min, max));

  function handleKeyDown(event: KeyboardEvent<HTMLTableElement>) {
    const months = event.shiftKey ? 12 : 1;
    const targets: Record<string, () => Date> = {
      ArrowLeft: () => addDays(focused, -1),
      ArrowRight: () => addDays(focused, 1),
      ArrowUp: () => addDays(focused, -7),
      ArrowDown: () => addDays(focused, 7),
      Home: () => addDays(focused, -focused.getDay()),
      End: () => addDays(focused, 6 - focused.getDay()),
      PageUp: () => addMonths(focused, -months),
      PageDown: () => addMonths(focused, months),
    };
    if (!(event.key in targets)) return;
    event.preventDefault();
    flushSync(() => move(targets[event.key]()));
    gridRef.current?.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus();
  }

  return (
    <div data-slot="calendar" className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          aria-label="Mês anterior"
          disabled={min && new Date(year, month, 0) < startOfDay(min)}
          onClick={() => move(addMonths(focused, -1))}
          className={NAV_BUTTON}
        >
          <AltArrowLeftIcon size={18} aria-hidden />
        </button>
        <span id={titleId} aria-live="polite" className="font-semibold first-letter:uppercase">
          {MONTH.format(focused)}
        </span>
        <button
          type="button"
          aria-label="Próximo mês"
          disabled={max && new Date(year, month + 1, 1) > max}
          onClick={() => move(addMonths(focused, 1))}
          className={NAV_BUTTON}
        >
          <AltArrowRightIcon size={18} aria-hidden />
        </button>
      </div>
      <table ref={gridRef} role="grid" aria-labelledby={titleId} onKeyDown={handleKeyDown}>
        <thead>
          <tr>
            {WEEKDAYS.map((weekday) => (
              <th
                key={weekday.getDay()}
                scope="col"
                abbr={WEEKDAY_LONG.format(weekday)}
                className="size-9 text-xs font-semibold text-ink-muted uppercase"
              >
                {WEEKDAY_SHORT.format(weekday)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, index) => (
            <tr key={index}>
              {week.map((date, weekday) => {
                if (!date) return <td key={weekday} />;
                const selected = !!value && isSameDay(date, value);
                return (
                  <td key={weekday} aria-selected={selected} className="p-0 text-center">
                    <button
                      type="button"
                      tabIndex={isSameDay(date, focused) ? 0 : -1}
                      aria-label={FULL_DATE.format(date)}
                      aria-current={isSameDay(date, new Date()) ? "date" : undefined}
                      disabled={!isSameDay(clampDate(date, min, max), date)}
                      onClick={() => onSelect(date)}
                      className={cn(
                        "size-9 cursor-pointer rounded-xl text-sm tabular-nums focus-ring transition-colors hover:bg-mint-faint disabled:pointer-events-none disabled:opacity-40 aria-[current=date]:font-bold aria-[current=date]:text-forest",
                        selected &&
                          "bg-forest text-white hover:bg-forest-dark aria-[current=date]:text-white",
                      )}
                    >
                      {date.getDate()}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

type DatePickerProps = Omit<
  ComponentProps<"button">,
  "value" | "defaultValue" | "name" | "min" | "max"
> & {
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (date: Date) => void;
  min?: Date;
  max?: Date;
  placeholder?: string;
  name?: string;
};

export function DatePicker({
  value,
  defaultValue = null,
  onValueChange,
  min,
  max,
  placeholder = "dd/mm/aaaa",
  name,
  className,
  "aria-describedby": describedBy,
  ...props
}: DatePickerProps) {
  const id = useId();
  const [internal, setInternal] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const current = value !== undefined ? value : internal;

  function select(date: Date) {
    if (value === undefined) setInternal(date);
    onValueChange?.(date);
    setOpen(false);
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          data-slot="date-picker-trigger"
          aria-describedby={[`${id}-value`, describedBy].filter(Boolean).join(" ")}
          className={cn(
            FIELD,
            "flex h-12 cursor-pointer items-center justify-between gap-3 px-5 text-left",
            className,
          )}
          {...props}
        >
          <span id={`${id}-value`} className={cn(!current && "text-ink-muted")}>
            {current ? SHORT_DATE.format(current) : placeholder}
          </span>
          <CalendarIcon size={18} aria-hidden className="shrink-0" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        data-slot="date-picker-content"
        align="start"
        aria-label="Escolher data"
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          (event.currentTarget as HTMLElement)
            .querySelector<HTMLButtonElement>('table button[tabindex="0"]')
            ?.focus();
        }}
        className="w-auto p-3"
      >
        <Calendar value={current} onSelect={select} min={min} max={max} />
      </PopoverContent>
      {name && <input type="hidden" name={name} value={current ? toFormValue(current) : ""} />}
    </Popover>
  );
}

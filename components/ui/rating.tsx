"use client";

import { StarIcon } from "@solar-icons/react/bold";
import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import { type ComponentProps, useState } from "react";

import { cn } from "@/lib/cn";

const SIZES = { sm: "size-4", md: "size-6", lg: "size-8" };

type RatingSize = keyof typeof SIZES;

type RatingProps = Omit<
  ComponentProps<typeof RadioGroupPrimitive.Root>,
  "value" | "defaultValue" | "onValueChange"
> & {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  max?: number;
  size?: RatingSize;
};

export function Rating({
  value,
  defaultValue = 0,
  onValueChange,
  max = 5,
  size = "md",
  className,
  "aria-label": ariaLabel = "Avaliação",
  ...props
}: RatingProps) {
  const [internal, setInternal] = useState(defaultValue);
  const [hovered, setHovered] = useState(0);
  const current = value ?? internal;
  const shown = hovered || current;

  return (
    <RadioGroupPrimitive.Root
      data-slot="rating"
      orientation="horizontal"
      aria-label={ariaLabel}
      value={current ? String(current) : ""}
      onValueChange={(next) => {
        if (value === undefined) setInternal(Number(next));
        onValueChange?.(Number(next));
      }}
      onPointerLeave={() => setHovered(0)}
      className={cn("inline-flex data-disabled:opacity-50", className)}
      {...props}
    >
      {Array.from({ length: max }, (_, index) => index + 1).map((star) => (
        <RadioGroupPrimitive.Item
          key={star}
          value={String(star)}
          aria-label={`${star} de ${max} estrelas`}
          onPointerEnter={() => setHovered(star)}
          className="cursor-pointer rounded-md p-0.5 focus-ring disabled:cursor-not-allowed"
        >
          <StarIcon
            aria-hidden
            className={cn(
              "transition-colors",
              SIZES[size],
              star <= shown ? "text-accent-strong" : "text-line",
            )}
          />
        </RadioGroupPrimitive.Item>
      ))}
    </RadioGroupPrimitive.Root>
  );
}

type RatingDisplayProps = ComponentProps<"span"> & {
  value: number;
  max?: number;
  size?: RatingSize;
};

export function RatingDisplay({
  value,
  max = 5,
  size = "md",
  className,
  ...props
}: RatingDisplayProps) {
  const current = Math.min(max, Math.max(0, value));

  return (
    <span
      data-slot="rating-display"
      role="img"
      aria-label={`${current.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} de ${max} estrelas`}
      className={cn("inline-flex", className)}
      {...props}
    >
      {Array.from({ length: max }, (_, index) => (
        <span key={index} aria-hidden className="relative p-0.5">
          <StarIcon className={cn("text-line", SIZES[size])} />
          <span
            className="absolute inset-y-0.5 left-0.5 overflow-hidden"
            style={{
              width: `calc((100% - 0.25rem) * ${Math.min(1, Math.max(0, current - index))})`,
            }}
          >
            <StarIcon className={cn("max-w-none text-accent-strong", SIZES[size])} />
          </span>
        </span>
      ))}
    </span>
  );
}

import { Slot } from "radix-ui";
import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

const VARIANTS = {
  outline: "border-2 border-line-soft bg-white",
  strong: "border-2 border-line bg-white",
  mint: "bg-mint",
  soft: "bg-mint-faint",
  cream: "bg-cream-strong",
};

type CardProps = ComponentProps<"div"> & {
  variant?: keyof typeof VARIANTS;
  interactive?: boolean;
  asChild?: boolean;
};

export function Card({
  className,
  variant = "outline",
  interactive = false,
  asChild = false,
  ...props
}: CardProps) {
  const Component = asChild ? Slot.Root : "div";

  return (
    <Component
      data-slot="card"
      className={cn(
        "flex flex-col gap-4 rounded-2xl p-5",
        VARIANTS[variant],
        interactive &&
          "focus-ring transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:shadow-raised",
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-header" className={cn("space-y-1", className)} {...props} />;
}

export function CardTitle({
  as: Heading = "h3",
  className,
  ...props
}: ComponentProps<"h3"> & { as?: "h2" | "h3" }) {
  return (
    <Heading data-slot="card-title" className={cn("text-xl leading-6", className)} {...props} />
  );
}

export function CardDescription({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      data-slot="card-description"
      className={cn("text-sm text-ink-muted", className)}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-content" className={className} {...props} />;
}

export function CardFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("mt-auto flex flex-wrap items-center gap-3", className)}
      {...props}
    />
  );
}

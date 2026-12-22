import { CheckCircleIcon, DangerTriangleIcon, InfoCircleIcon } from "@solar-icons/react/linear";
import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

const VARIANTS = {
  info: { box: "border-forest bg-mint-faint", icon: InfoCircleIcon, tone: "text-forest" },
  success: { box: "border-forest bg-mint-soft", icon: CheckCircleIcon, tone: "text-forest" },
  warning: { box: "border-ink bg-cream-strong", icon: DangerTriangleIcon, tone: "text-ink" },
  danger: { box: "border-danger bg-danger-soft", icon: DangerTriangleIcon, tone: "text-danger" },
};

type AlertProps = Omit<ComponentProps<"div">, "title"> & {
  variant?: keyof typeof VARIANTS;
  title: string;
};

export function Alert({ className, variant = "info", title, children, ...props }: AlertProps) {
  const { box, icon: Icon, tone } = VARIANTS[variant];

  return (
    <div
      data-slot="alert"
      role={variant === "danger" ? "alert" : "status"}
      className={cn("flex gap-3 rounded-br-[2.5rem] border-l-4 p-6", box, className)}
      {...props}
    >
      <Icon size={24} aria-hidden className={cn("shrink-0", tone)} />
      <div className="min-w-0 space-y-1">
        <p className="font-semibold">{title}</p>
        {children && <div className="text-sm text-ink-secondary">{children}</div>}
      </div>
    </div>
  );
}

"use client";

import { CheckCircleIcon, CopyIcon } from "@solar-icons/react/linear";
import { type ComponentProps, useEffect, useState } from "react";

import { cn } from "@/lib/cn";

import { Button } from "./button";

const COPY_LABELS = { idle: "Copiar", copied: "Copiado", failed: "Falhou" };

type CodeBlockProps = Omit<ComponentProps<"figure">, "children"> & {
  code: string;
  filename?: string;
};

export function CodeBlock({ className, code, filename, ...props }: CodeBlockProps) {
  const [status, setStatus] = useState<keyof typeof COPY_LABELS>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timeout = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timeout);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  const Icon = status === "copied" ? CheckCircleIcon : CopyIcon;

  return (
    <figure
      data-slot="code-block"
      className={cn(
        "w-full min-w-0 overflow-hidden rounded-2xl border-2 border-line-soft bg-cream",
        className,
      )}
      {...props}
    >
      <figcaption
        data-slot="code-block-header"
        className="flex items-center justify-between gap-3 border-b-2 border-line-soft bg-white py-1 pr-1 pl-4"
      >
        <span className="min-w-0 truncate font-mono text-sm">{filename ?? "Código"}</span>
        <Button variant="ghost" size="sm" onClick={copy}>
          <Icon size={16} aria-hidden />
          <span aria-live="polite">{COPY_LABELS[status]}</span>
        </Button>
      </figcaption>
      <pre
        tabIndex={0}
        className="overflow-x-auto p-4 font-mono text-sm leading-6 focus-ring focus-visible:-outline-offset-2"
      >
        <code>{code}</code>
      </pre>
    </figure>
  );
}

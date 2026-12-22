"use client";

import { PauseIcon, PlayIcon } from "@solar-icons/react/linear";
import { type ComponentProps, type ReactNode, useState } from "react";

import { cn } from "@/lib/cn";

type MarqueeProps = ComponentProps<"div"> & { label: string; children: ReactNode };

function skipInTabOrder(list: HTMLUListElement | null) {
  list?.querySelectorAll("a, button").forEach((element) => element.setAttribute("tabindex", "-1"));
}

export function Marquee({ label, className, children, ...props }: MarqueeProps) {
  const [paused, setPaused] = useState(false);
  const Icon = paused ? PlayIcon : PauseIcon;

  return (
    <div
      data-slot="marquee"
      className={cn("group relative overflow-clip py-4 motion-reduce:overflow-x-auto", className)}
      {...props}
    >
      <div
        className={cn(
          "flex w-max animate-marquee group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused] motion-reduce:animate-none",
          paused && "[animation-play-state:paused]",
        )}
      >
        <ul aria-label={label} className="flex shrink-0 items-center gap-12 pr-12">
          {children}
        </ul>
        <ul aria-hidden ref={skipInTabOrder} className="flex shrink-0 items-center gap-12 pr-12">
          {children}
        </ul>
      </div>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? "Retomar animação" : "Pausar animação"}
        className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-full bg-white p-2 text-ink opacity-0 shadow-raised focus-ring transition-opacity group-hover:opacity-100 focus-visible:opacity-100 motion-reduce:hidden pointer-coarse:opacity-100"
      >
        <Icon size={14} />
      </button>
    </div>
  );
}

"use client";

import { ArrowLeftIcon, ArrowRightIcon } from "@solar-icons/react/linear";
import { type ComponentProps, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/cn";

import { Button } from "./button";

export function Carousel({
  label,
  className,
  children,
  ...props
}: ComponentProps<"div"> & { label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  function updateEdges() {
    const element = track.current;
    if (!element) return;
    const end = element.scrollLeft + element.clientWidth >= element.scrollWidth - 2;
    setEdges({ start: element.scrollLeft <= 2, end });
  }

  useEffect(() => {
    const observer = new ResizeObserver(updateEdges);
    if (track.current) observer.observe(track.current);
    return () => observer.disconnect();
  }, []);

  function move(direction: 1 | -1) {
    const element = track.current;
    const item = element?.firstElementChild;
    if (element && item) element.scrollBy({ left: direction * (item.clientWidth + 24) });
  }

  return (
    <div data-slot="carousel" className={cn("flex flex-col gap-6", className)} {...props}>
      <ul
        ref={track}
        onScroll={updateEdges}
        tabIndex={0}
        aria-label={label}
        className="flex snap-x snap-mandatory [scrollbar-width:none] gap-6 overflow-x-auto px-1 py-2 focus-ring motion-safe:scroll-smooth"
      >
        {children}
      </ul>
      <div className="flex justify-end gap-3">
        <Button
          size="icon"
          variant="secondary"
          aria-label="Anterior"
          disabled={edges.start}
          onClick={() => move(-1)}
        >
          <ArrowLeftIcon size={20} />
        </Button>
        <Button size="icon" aria-label="Próximo" disabled={edges.end} onClick={() => move(1)}>
          <ArrowRightIcon size={20} />
        </Button>
      </div>
    </div>
  );
}

export function CarouselItem({ className, ...props }: ComponentProps<"li">) {
  return (
    <li
      data-slot="carousel-item"
      className={cn("flex w-[85%] shrink-0 snap-start sm:w-90", className)}
      {...props}
    />
  );
}

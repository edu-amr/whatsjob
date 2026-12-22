"use client";

import {
  type ComponentProps,
  type FocusEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { cn } from "@/lib/cn";

const QUERY = "(min-height: 640px) and (prefers-reduced-motion: no-preference)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function ScrollTrack({
  header,
  className,
  children,
  ...props
}: ComponentProps<"section"> & { header: ReactNode }) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const [distance, setDistance] = useState(0);
  const pinned = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !pinned) return;
    const measure = () => setDistance(track.scrollWidth - document.documentElement.clientWidth);
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(document.documentElement);
    return () => observer.disconnect();
  }, [pinned]);

  useEffect(() => {
    const runway = runwayRef.current;
    const track = trackRef.current;
    if (!runway || !track || !pinned) return;
    const move = () => {
      const offset = Math.min(Math.max(-runway.getBoundingClientRect().top, 0), distance);
      track.style.translate = `${-offset}px`;
    };
    move();
    window.addEventListener("scroll", move, { passive: true });
    return () => {
      window.removeEventListener("scroll", move);
      track.style.translate = "";
    };
  }, [pinned, distance]);

  function reveal(event: FocusEvent<HTMLOListElement>) {
    const runway = runwayRef.current;
    const item = event.target.closest("li");
    if (!pinned || !runway || !item || !event.target.matches(":focus-visible")) return;
    const offset = Math.min(item.offsetLeft, distance);
    window.scrollTo({ top: runway.getBoundingClientRect().top + window.scrollY + offset });
  }

  return (
    <section
      data-slot="scroll-track"
      className={cn("scroll-mt-header", !pinned && "py-20", className)}
      {...props}
    >
      <div ref={runwayRef} style={pinned ? { height: `calc(100dvh + ${distance}px)` } : undefined}>
        <div
          className={cn(
            pinned && "sticky top-0 flex h-dvh flex-col justify-center overflow-clip pt-header",
          )}
        >
          <div className="container-page">{header}</div>
          <ol
            ref={trackRef}
            onFocus={reveal}
            className={cn(
              "relative flex gap-6 px-[max(1.5rem,calc((100vw-72rem)/2))]",
              "mt-8",
              pinned ? "w-max" : "snap-x snap-mandatory overflow-x-auto pb-4",
            )}
          >
            {children}
          </ol>
        </div>
      </div>
    </section>
  );
}

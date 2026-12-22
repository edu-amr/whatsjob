"use client";

import { type ComponentProps, useEffect, useRef } from "react";

import { cn } from "@/lib/cn";

const HIDDEN = {
  rise: { opacity: "0", translate: "0 2rem" },
  zoom: { opacity: "0", scale: "0.94" },
  clip: { clipPath: "inset(100% 0 0 0 round 2rem)" },
};

const SHOWN = {
  rise: { opacity: "1", translate: "0 0" },
  zoom: { opacity: "1", scale: "1" },
  clip: { clipPath: "inset(0 0 0 0 round 2rem)" },
};

type RevealProps = ComponentProps<"div"> & { variant?: keyof typeof HIDDEN; delay?: number };

export function Reveal({ variant = "rise", delay = 0, className, ...props }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const belowFold = element.getBoundingClientRect().top > window.innerHeight;
    if (!belowFold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animation = element.animate([HIDDEN[variant], SHOWN[variant]], {
      duration: 900,
      delay,
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      fill: "backwards",
    });
    animation.pause();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        animation.play();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      animation.cancel();
    };
  }, [variant, delay]);

  return <div ref={ref} data-slot="reveal" className={cn(className)} {...props} />;
}

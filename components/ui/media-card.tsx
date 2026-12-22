import Image from "next/image";
import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

type MediaCardProps = ComponentProps<"article"> & {
  image: string;
  title: string;
  description: string;
};

export function MediaCard({
  image,
  title,
  description,
  className,
  children,
  ...props
}: MediaCardProps) {
  return (
    <article
      data-slot="media-card"
      className={cn(
        "group relative isolate flex aspect-square w-full flex-col justify-end overflow-hidden rounded-[2rem] bg-forest-dark p-7 text-white sm:p-10",
        className,
      )}
      {...props}
    >
      <Image
        src={image}
        alt=""
        fill
        sizes="(min-width: 640px) 570px, 78vw"
        className="-z-20 object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-forest-dark via-forest-dark/70 via-35% to-transparent to-70% shadow-vignette"
      />
      <h3 className="text-2xl text-balance sm:text-3xl">{title}</h3>
      <p className="mt-3 max-w-md text-base text-white/90 sm:text-lg">{description}</p>
      {children && <div className="mt-5">{children}</div>}
    </article>
  );
}

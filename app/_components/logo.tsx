import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/cn";
import { SITE_NAME } from "@/lib/site";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "flex w-fit items-center gap-2.5 rounded-xl font-display text-2xl font-semibold text-forest-dark focus-ring",
        className,
      )}
    >
      <Image src="/brand/mark.png" alt="" width={36} height={36} className="rounded-lg" />
      {SITE_NAME}
    </Link>
  );
}

import { AltArrowLeftIcon, AltArrowRightIcon } from "@solar-icons/react/linear";
import Link from "next/link";

import { cn } from "@/lib/cn";

const ITEM = "flex size-10 items-center justify-center rounded-full text-sm font-medium focus-ring";

type PaginationProps = {
  page: number;
  totalPages: number;
  hrefFor: (page: number) => string;
  className?: string;
};

function visiblePages(page: number, totalPages: number) {
  const first = Math.max(1, Math.min(page - 2, totalPages - 4));
  return Array.from({ length: Math.min(5, totalPages) }, (_, index) => first + index);
}

type ArrowProps = { label: string; icon: typeof AltArrowLeftIcon; href: string | null };

function Arrow({ label, icon: Icon, href }: ArrowProps) {
  if (!href) {
    return (
      <span aria-hidden className={cn(ITEM, "opacity-30")}>
        <Icon size={16} />
      </span>
    );
  }

  return (
    <Link href={href} aria-label={label} className={cn(ITEM, "hover:bg-mint-faint")}>
      <Icon size={16} />
    </Link>
  );
}

export function Pagination({ page, totalPages, hrefFor, className }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav data-slot="pagination" aria-label="Paginação" className={className}>
      <ul className="flex items-center justify-center gap-1">
        <li>
          <Arrow
            label="Página anterior"
            icon={AltArrowLeftIcon}
            href={page > 1 ? hrefFor(page - 1) : null}
          />
        </li>
        {visiblePages(page, totalPages).map((number) => (
          <li key={number}>
            <Link
              href={hrefFor(number)}
              aria-current={number === page ? "page" : undefined}
              className={cn(
                ITEM,
                number === page
                  ? "bg-forest text-white hover:bg-forest-dark"
                  : "underline-offset-4 hover:underline",
              )}
            >
              {number}
            </Link>
          </li>
        ))}
        <li>
          <Arrow
            label="Próxima página"
            icon={AltArrowRightIcon}
            href={page < totalPages ? hrefFor(page + 1) : null}
          />
        </li>
      </ul>
    </nav>
  );
}

"use client";

import {
  AltArrowDownIcon,
  AltArrowLeftIcon,
  AltArrowRightIcon,
  AltArrowUpIcon,
  MagnifierIcon,
  SortVerticalIcon,
} from "@solar-icons/react/linear";
import { type ReactNode, useState } from "react";

import { cn } from "@/lib/cn";

import { Button } from "./button";
import { EmptyState } from "./empty-state";
import { Input } from "./input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./table";

export type DataTableColumn<Row> = {
  id: string;
  header: string;
  value: (row: Row) => string | number;
  cell?: (row: Row) => ReactNode;
  sortable?: boolean;
  align?: "start" | "end";
};

type Sort = { id: string; direction: "ascending" | "descending" } | null;

const SORT_ICONS = {
  none: SortVerticalIcon,
  ascending: AltArrowUpIcon,
  descending: AltArrowDownIcon,
};

const ALIGN = { start: "text-left", end: "text-right tabular-nums" };

const collator = new Intl.Collator("pt-BR", { numeric: true, sensitivity: "base" });

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

function nextSort(sort: Sort, id: string): Sort {
  if (sort?.id !== id) return { id, direction: "ascending" };
  return sort.direction === "ascending" ? { id, direction: "descending" } : null;
}

type DataTableProps<Row> = {
  columns: DataTableColumn<Row>[];
  rows: Row[];
  rowKey: (row: Row) => string | number;
  filterLabel?: string;
  pageSize?: number;
  empty?: ReactNode;
  className?: string;
};

export function DataTable<Row>({
  columns,
  rows,
  rowKey,
  filterLabel = "Filtrar",
  pageSize = 10,
  empty,
  className,
}: DataTableProps<Row>) {
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState<Sort>(null);
  const [page, setPage] = useState(1);

  const query = normalize(filter.trim());
  const filtered = rows.filter((row) =>
    columns.some((column) => normalize(String(column.value(row))).includes(query)),
  );

  const sortColumn = columns.find((column) => column.id === sort?.id);
  const sorted = sortColumn
    ? filtered.toSorted((a, b) => {
        const order = collator.compare(String(sortColumn.value(a)), String(sortColumn.value(b)));
        return sort?.direction === "descending" ? -order : order;
      })
    : filtered;

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const visible = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div
      data-slot="data-table"
      className={cn(
        "w-full min-w-0 overflow-hidden rounded-2xl border border-line-soft bg-white",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-soft p-3">
        <div className="relative w-full sm:max-w-xs">
          <MagnifierIcon
            size={18}
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-muted"
          />
          <Input
            type="search"
            aria-label={filterLabel}
            placeholder={filterLabel}
            value={filter}
            onChange={(event) => {
              setFilter(event.target.value);
              setPage(1);
            }}
            className="min-h-10 rounded-xl py-2 pl-10 text-sm"
          />
        </div>
        <p aria-live="polite" className="px-2 text-sm text-ink-muted">
          {sorted.length} {sorted.length === 1 ? "resultado" : "resultados"}
        </p>
      </div>
      <Table containerClassName="rounded-none border-0">
        <TableHeader>
          <TableRow>
            {columns.map((column) => {
              const direction = sort?.id === column.id ? sort.direction : "none";
              const SortIcon = SORT_ICONS[direction];

              return (
                <TableHead
                  key={column.id}
                  aria-sort={column.sortable ? direction : undefined}
                  className={ALIGN[column.align ?? "start"]}
                >
                  {column.sortable ? (
                    <button
                      type="button"
                      className={cn(
                        "inline-flex cursor-pointer items-center gap-1.5 rounded-md font-semibold tracking-wide uppercase focus-ring hover:text-forest",
                        direction !== "none" && "text-forest",
                      )}
                      onClick={() => {
                        setSort(nextSort(sort, column.id));
                        setPage(1);
                      }}
                    >
                      {column.header}
                      <SortIcon size={14} aria-hidden />
                    </button>
                  ) : (
                    column.header
                  )}
                </TableHead>
              );
            })}
          </TableRow>
        </TableHeader>
        <TableBody>
          {visible.map((row) => (
            <TableRow key={rowKey(row)}>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  className={cn(ALIGN[column.align ?? "start"], "first:font-medium")}
                >
                  {column.cell ? column.cell(row) : column.value(row)}
                </TableCell>
              ))}
            </TableRow>
          ))}
          {visible.length === 0 && (
            <TableRow>
              <TableCell colSpan={columns.length}>
                {empty ?? (
                  <EmptyState
                    icon={<MagnifierIcon size={28} />}
                    title="Nada encontrado"
                    description="Tente buscar por outro termo."
                  />
                )}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      {totalPages > 1 && (
        <nav
          aria-label="Paginação da tabela"
          className="flex items-center justify-between gap-3 border-t border-line-soft p-3"
        >
          <span className="px-2 text-sm text-ink-muted">
            Página {currentPage} de {totalPages}
          </span>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Página anterior"
              disabled={currentPage === 1}
              onClick={() => setPage(currentPage - 1)}
            >
              <AltArrowLeftIcon size={16} />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Próxima página"
              disabled={currentPage === totalPages}
              onClick={() => setPage(currentPage + 1)}
            >
              <AltArrowRightIcon size={16} />
            </Button>
          </div>
        </nav>
      )}
    </div>
  );
}

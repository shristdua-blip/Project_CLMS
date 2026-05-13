"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

export type Column<T> = {
  key: keyof T | string;
  header: React.ReactNode;
  className?: string;
  render?: (row: T) => React.ReactNode;
  sortable?: boolean;
  width?: string;
};

export function DataTable<T extends { id: string | number }>({
  columns,
  rows,
  pageSize = 10,
  selectable = false,
  onSelectionChange,
  empty,
  rowAction
}: {
  columns: Column<T>[];
  rows: T[];
  pageSize?: number;
  selectable?: boolean;
  onSelectionChange?: (ids: (string | number)[]) => void;
  empty?: React.ReactNode;
  rowAction?: (row: T) => React.ReactNode;
}) {
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<{ key: string; dir: "asc" | "desc" } | null>(
    null
  );
  const [selected, setSelected] = useState<Set<string | number>>(new Set());

  const sorted = useMemo(() => {
    if (!sort) return rows;
    const k = sort.key as keyof T;
    return [...rows].sort((a, b) => {
      const av = a[k];
      const bv = b[k];
      if (av == null) return 1;
      if (bv == null) return -1;
      const cmp =
        typeof av === "number" && typeof bv === "number"
          ? av - bv
          : String(av).localeCompare(String(bv));
      return sort.dir === "asc" ? cmp : -cmp;
    });
  }, [rows, sort]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const slice = sorted.slice((safePage - 1) * pageSize, safePage * pageSize);

  const toggleRow = (id: string | number) => {
    const next = new Set(selected);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelected(next);
    onSelectionChange?.(Array.from(next));
  };

  const allOnPageSelected =
    slice.length > 0 && slice.every((r) => selected.has(r.id));

  const toggleAll = () => {
    const next = new Set(selected);
    if (allOnPageSelected) slice.forEach((r) => next.delete(r.id));
    else slice.forEach((r) => next.add(r.id));
    setSelected(next);
    onSelectionChange?.(Array.from(next));
  };

  return (
    <div className="overflow-hidden rounded-xl border border-surface-border bg-white">
      <div className="overflow-x-auto">
        <table className="table-base">
          <thead>
            <tr>
              {selectable && (
                <th className="w-10 px-4 py-3">
                  <input
                    type="checkbox"
                    aria-label="Select all"
                    className="h-4 w-4 rounded border-surface-border accent-primary"
                    checked={allOnPageSelected}
                    onChange={toggleAll}
                  />
                </th>
              )}
              {columns.map((c) => (
                <th
                  key={String(c.key)}
                  className={cn(c.className)}
                  style={{ width: c.width }}
                >
                  {c.sortable ? (
                    <button
                      type="button"
                      onClick={() => {
                        const key = String(c.key);
                        setSort((prev) =>
                          prev?.key === key
                            ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
                            : { key, dir: "asc" }
                        );
                      }}
                      className="inline-flex items-center gap-1"
                    >
                      {c.header}
                      <Icon
                        name="chevron-down"
                        size={12}
                        className={cn(
                          "text-ink-subtle transition-transform",
                          sort?.key === c.key &&
                            sort.dir === "asc" &&
                            "rotate-180"
                        )}
                      />
                    </button>
                  ) : (
                    c.header
                  )}
                </th>
              ))}
              {rowAction && <th className="w-10 px-4 py-3" />}
            </tr>
          </thead>
          <tbody>
            {slice.length === 0 ? (
              <tr>
                <td
                  colSpan={
                    columns.length + (selectable ? 1 : 0) + (rowAction ? 1 : 0)
                  }
                  className="px-4 py-12 text-center text-sm text-ink-muted"
                >
                  {empty ?? "No data to display"}
                </td>
              </tr>
            ) : (
              slice.map((row) => (
                <tr key={String(row.id)}>
                  {selectable && (
                    <td className="w-10 px-4 py-3">
                      <input
                        type="checkbox"
                        aria-label={`Select row ${row.id}`}
                        className="h-4 w-4 rounded border-surface-border accent-primary"
                        checked={selected.has(row.id)}
                        onChange={() => toggleRow(row.id)}
                      />
                    </td>
                  )}
                  {columns.map((c) => (
                    <td key={String(c.key)} className={cn(c.className)}>
                      {c.render
                        ? c.render(row)
                        : (row[c.key as keyof T] as React.ReactNode)}
                    </td>
                  ))}
                  {rowAction && <td className="w-10 px-2 py-3">{rowAction(row)}</td>}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {sorted.length > pageSize && (
        <div className="flex items-center justify-between border-t border-surface-border bg-surface-alt px-4 py-2.5 text-xs text-ink-muted">
          <div>
            Showing {(safePage - 1) * pageSize + 1}–
            {Math.min(safePage * pageSize, sorted.length)} of {sorted.length}
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded border border-surface-border bg-white px-2 py-1 disabled:opacity-50"
            >
              Prev
            </button>
            <span className="px-2 font-medium text-ink">
              {safePage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="rounded border border-surface-border bg-white px-2 py-1 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

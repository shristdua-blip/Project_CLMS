"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

export type FilterDef = {
  key: string;
  label: string;
  options: { value: string; label: string }[];
};

export function FilterPanel({
  filters,
  values,
  onChange,
  onClear
}: {
  filters: FilterDef[];
  values: Record<string, string[]>;
  onChange: (key: string, values: string[]) => void;
  onClear: () => void;
}) {
  const [openKey, setOpenKey] = useState<string | null>(null);

  const activeCount = Object.values(values).reduce(
    (n, v) => n + v.length,
    0
  );

  return (
    <div className="flex flex-wrap items-center gap-2">
      {filters.map((f) => {
        const current = values[f.key] ?? [];
        const open = openKey === f.key;
        return (
          <div key={f.key} className="relative">
            <button
              type="button"
              onClick={() => setOpenKey(open ? null : f.key)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg border bg-white px-3 py-1.5 text-xs font-medium transition-colors",
                current.length > 0
                  ? "border-primary text-primary"
                  : "border-surface-border text-ink-muted hover:bg-surface-alt"
              )}
            >
              <Icon name="filter" size={12} />
              {f.label}
              {current.length > 0 && (
                <span className="rounded-full bg-primary-50 px-1.5 py-0 text-[10px] font-semibold">
                  {current.length}
                </span>
              )}
              <Icon name="chevron-down" size={12} />
            </button>
            {open && (
              <div className="absolute left-0 top-full z-30 mt-1 w-56 rounded-xl border border-surface-border bg-white p-2 shadow-pop animate-slide-up">
                {f.options.map((o) => {
                  const checked = current.includes(o.value);
                  return (
                    <label
                      key={o.value}
                      className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-surface-alt"
                    >
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-surface-border accent-primary"
                        checked={checked}
                        onChange={(e) => {
                          const next = e.target.checked
                            ? [...current, o.value]
                            : current.filter((v) => v !== o.value);
                          onChange(f.key, next);
                        }}
                      />
                      <span>{o.label}</span>
                    </label>
                  );
                })}
                <div className="mt-1 flex justify-between border-t border-surface-border pt-2">
                  <button
                    type="button"
                    onClick={() => onChange(f.key, [])}
                    className="text-xs text-ink-muted hover:text-ink"
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenKey(null)}
                    className="text-xs font-semibold text-primary hover:underline"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })}
      {activeCount > 0 && (
        <button
          type="button"
          onClick={onClear}
          className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-ink-muted hover:bg-surface-alt"
        >
          <Icon name="close" size={12} />
          Clear all ({activeCount})
        </button>
      )}
    </div>
  );
}

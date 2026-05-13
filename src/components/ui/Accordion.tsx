"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

export type AccordionItem = {
  id: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  content: React.ReactNode;
};

export function Accordion({
  items,
  defaultOpen
}: {
  items: AccordionItem[];
  defaultOpen?: string[];
}) {
  const [open, setOpen] = useState<Set<string>>(new Set(defaultOpen ?? []));
  const toggle = (id: string) => {
    setOpen((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="divide-y divide-surface-border overflow-hidden rounded-xl border border-surface-border bg-white">
      {items.map((it) => {
        const isOpen = open.has(it.id);
        return (
          <div key={it.id}>
            <button
              type="button"
              onClick={() => toggle(it.id)}
              className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-surface-alt"
              aria-expanded={isOpen}
            >
              <Icon
                name="chevron-right"
                size={16}
                className={cn(
                  "text-ink-muted transition-transform",
                  isOpen && "rotate-90"
                )}
              />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium text-ink">{it.title}</div>
                {it.subtitle && (
                  <div className="text-xs text-ink-muted">{it.subtitle}</div>
                )}
              </div>
            </button>
            {isOpen && (
              <div className="bg-surface-alt/50 px-4 py-3 text-sm text-ink animate-slide-up">
                {it.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

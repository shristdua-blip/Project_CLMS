"use client";

import { Icon } from "@/components/ui/Icon";

export function AppHeader({ onMenu }: { onMenu: () => void }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-surface-border bg-white/90 px-4 backdrop-blur lg:px-6">
      <button
        type="button"
        onClick={onMenu}
        className="rounded-md p-2 text-ink-muted hover:bg-surface-alt lg:hidden"
        aria-label="Open navigation"
      >
        <Icon name="menu" size={20} />
      </button>

      <div className="relative hidden flex-1 max-w-xl md:block">
        <Icon
          name="search"
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-subtle"
        />
        <input
          type="search"
          placeholder="Search questions, LOs, chapters, reviewers…"
          className="form-input pl-9"
        />
        <kbd className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-surface-border bg-surface-alt px-1.5 py-0.5 text-[10px] font-semibold text-ink-muted md:inline-block">
          /
        </kbd>
      </div>

      <div className="ml-auto flex items-center gap-1.5">
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg border border-surface-border bg-white px-3 py-1.5 text-xs font-medium text-ink-muted hover:bg-surface-alt"
        >
          <Icon name="globe" size={14} />
          <span className="hidden sm:inline">English</span>
          <Icon name="chevron-down" size={12} />
        </button>

        <button
          type="button"
          className="relative rounded-lg p-2 text-ink-muted hover:bg-surface-alt"
          aria-label="Notifications"
        >
          <Icon name="bell" size={18} />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-danger ring-2 ring-white" />
        </button>

        <button
          type="button"
          className="rounded-lg p-2 text-ink-muted hover:bg-surface-alt"
          aria-label="Help"
        >
          <Icon name="info" size={18} />
        </button>

        <div className="ml-2 hidden items-center gap-2 rounded-full border border-surface-border bg-white py-1 pl-1 pr-3 sm:flex">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-white">
            SD
          </div>
          <div className="leading-tight">
            <div className="text-xs font-semibold text-ink">Srishti Dua</div>
            <div className="text-[10px] text-ink-muted">Curriculum Admin</div>
          </div>
        </div>
      </div>
    </header>
  );
}

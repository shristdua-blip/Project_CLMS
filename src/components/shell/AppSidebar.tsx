"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/constants/navigation";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

type AppSidebarProps = {
  collapsed: boolean;
  onToggle: () => void;
};

export function AppSidebar({ collapsed, onToggle }: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "sticky top-0 z-30 hidden h-screen shrink-0 border-r border-surface-border bg-white transition-[width] duration-200 lg:flex lg:flex-col",
        collapsed ? "w-[76px]" : "w-[260px]"
      )}
      aria-label="Primary"
    >
      <div className="flex h-16 items-center gap-2 border-b border-surface-border px-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-white shadow-soft">
          <Icon name="sparkle" size={20} />
        </div>
        {!collapsed && (
          <div className="leading-tight">
            <div className="text-sm font-semibold text-ink">CLMS</div>
            <div className="text-[11px] text-ink-muted">
              Curriculum Intelligence
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={onToggle}
          className="ml-auto rounded-md p-1.5 text-ink-muted hover:bg-surface-alt"
          aria-label="Toggle sidebar"
        >
          <Icon name={collapsed ? "chevron-right" : "chevron-left"} size={16} />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {NAV.map((group) => (
          <div key={group.label} className="mb-4">
            {!collapsed && (
              <div className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                {group.label}
              </div>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active =
                  pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                        active
                          ? "bg-primary-50 text-primary"
                          : "text-ink-muted hover:bg-surface-alt hover:text-ink",
                        collapsed && "justify-center px-2"
                      )}
                      title={collapsed ? item.label : undefined}
                    >
                      <Icon name={item.icon as IconName} size={18} />
                      {!collapsed && (
                        <>
                          <span className="flex-1 truncate">{item.label}</span>
                          {item.badge && (
                            <span className="rounded-full bg-danger px-1.5 py-0.5 text-[10px] font-semibold leading-none text-white">
                              {item.badge}
                            </span>
                          )}
                        </>
                      )}
                      {active && (
                        <span className="absolute inset-y-1 left-0 w-1 rounded-r-full bg-primary" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-surface-border p-3">
        <div
          className={cn(
            "flex items-center gap-3 rounded-lg bg-surface-alt p-2.5",
            collapsed && "justify-center"
          )}
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white">
            SD
          </div>
          {!collapsed && (
            <div className="leading-tight">
              <div className="text-xs font-semibold text-ink">Srishti Dua</div>
              <div className="text-[10px] text-ink-muted">
                Curriculum Admin
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

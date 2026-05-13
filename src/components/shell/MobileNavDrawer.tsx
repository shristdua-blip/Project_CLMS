"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/constants/navigation";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

export function MobileNavDrawer({
  open,
  onClose
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 bg-ink/40 transition-opacity lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={onClose}
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-pop transition-transform lg:hidden",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center gap-2 border-b border-surface-border px-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
            <Icon name="sparkle" size={20} />
          </div>
          <div>
            <div className="text-sm font-semibold">CLMS</div>
            <div className="text-[11px] text-ink-muted">Curriculum Intelligence</div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="ml-auto rounded p-1.5 text-ink-muted hover:bg-surface-alt"
            aria-label="Close menu"
          >
            <Icon name="close" size={18} />
          </button>
        </div>
        <nav className="px-3 py-4">
          {NAV.map((group) => (
            <div key={group.label} className="mb-4">
              <div className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                {group.label}
              </div>
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const active =
                    pathname === item.href ||
                    pathname.startsWith(item.href + "/");
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium",
                          active
                            ? "bg-primary-50 text-primary"
                            : "text-ink-muted hover:bg-surface-alt"
                        )}
                      >
                        <Icon name={item.icon as IconName} size={18} />
                        <span className="flex-1">{item.label}</span>
                        {item.badge && (
                          <span className="rounded-full bg-danger px-1.5 py-0.5 text-[10px] font-semibold text-white">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}

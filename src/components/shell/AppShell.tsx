"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AppSidebar } from "./AppSidebar";
import { AppHeader } from "./AppHeader";
import { MobileNavDrawer } from "./MobileNavDrawer";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  // close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <div className="flex min-h-screen bg-surface-alt">
      <AppSidebar collapsed={collapsed} onToggle={() => setCollapsed((v) => !v)} />
      <MobileNavDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader onMenu={() => setMobileOpen(true)} />
        <main className="flex-1 px-4 py-6 lg:px-8">{children}</main>
        <footer className="border-t border-surface-border bg-white px-6 py-4 text-xs text-ink-muted">
          <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
            <div>© {new Date().getFullYear()} CLMS · Built with UX4G design system</div>
            <div className="flex gap-4">
              <span>v2.0.8 · Prototype</span>
              <span>Status: Operational</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

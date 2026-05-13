"use client";

import { create } from "zustand";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";

type Tone = "info" | "success" | "warn" | "danger";

type Toast = {
  id: string;
  title: string;
  description?: string;
  tone: Tone;
};

type ToastStore = {
  toasts: Toast[];
  push: (t: Omit<Toast, "id"> & { id?: string }) => void;
  dismiss: (id: string) => void;
};

const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  push: (t) => {
    const id = t.id ?? Math.random().toString(36).slice(2, 9);
    set((s) => ({ toasts: [...s.toasts, { ...t, id }] }));
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) }));
    }, 4000);
  },
  dismiss: (id) =>
    set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) }))
}));

export function toast(t: Omit<Toast, "id"> & { id?: string }) {
  useToastStore.getState().push(t);
}

const TONE_MAP: Record<Tone, { bg: string; ring: string; icon: IconName }> = {
  info: { bg: "bg-info-soft text-info", ring: "ring-info/30", icon: "info" },
  success: {
    bg: "bg-success-soft text-success",
    ring: "ring-success/30",
    icon: "success"
  },
  warn: {
    bg: "bg-warning-soft text-warning",
    ring: "ring-warning/30",
    icon: "warn"
  },
  danger: {
    bg: "bg-danger-soft text-danger",
    ring: "ring-danger/30",
    icon: "alert"
  }
};

export function ToastHost() {
  const toasts = useToastStore((s) => s.toasts);
  const dismiss = useToastStore((s) => s.dismiss);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-[60] flex flex-col items-center gap-2 px-4">
      {toasts.map((t) => {
        const tone = TONE_MAP[t.tone];
        return (
          <div
            key={t.id}
            className={cn(
              "pointer-events-auto flex w-full max-w-md items-start gap-3 rounded-xl border border-surface-border bg-white p-3 shadow-pop animate-slide-up ring-1",
              tone.ring
            )}
          >
            <div className={cn("rounded-lg p-1.5", tone.bg)}>
              <Icon name={tone.icon} size={16} />
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold text-ink">{t.title}</div>
              {t.description && (
                <div className="mt-0.5 text-xs text-ink-muted">
                  {t.description}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismiss(t.id)}
              className="rounded p-1 text-ink-muted hover:bg-surface-alt"
              aria-label="Dismiss"
            >
              <Icon name="close" size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}

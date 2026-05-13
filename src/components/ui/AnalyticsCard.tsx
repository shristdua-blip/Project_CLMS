import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";

type Tone = "primary" | "success" | "warn" | "danger" | "info" | "neutral";

const TONE_BG: Record<Tone, string> = {
  primary: "bg-primary-50 text-primary",
  success: "bg-success-soft text-success",
  warn: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
  info: "bg-info-soft text-info",
  neutral: "bg-surface-alt text-ink-muted"
};

export function AnalyticsCard({
  label,
  value,
  delta,
  deltaLabel = "vs last week",
  icon = "chart",
  tone = "primary",
  hint
}: {
  label: string;
  value: string | number;
  delta?: number;
  deltaLabel?: string;
  icon?: IconName;
  tone?: Tone;
  hint?: string;
}) {
  const positive = (delta ?? 0) >= 0;
  return (
    <div className="rounded-xl border border-surface-border bg-white p-5 shadow-card transition-shadow hover:shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs font-medium uppercase tracking-wide text-ink-muted">
            {label}
          </div>
          <div className="mt-2 text-2xl font-semibold text-ink">{value}</div>
          {typeof delta === "number" && (
            <div className="mt-1 flex items-center gap-1 text-xs">
              <span
                className={cn(
                  "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 font-semibold",
                  positive
                    ? "bg-success-soft text-success"
                    : "bg-danger-soft text-danger"
                )}
              >
                {positive ? "▲" : "▼"} {Math.abs(delta)}%
              </span>
              <span className="text-ink-muted">{deltaLabel}</span>
            </div>
          )}
          {hint && !delta && (
            <div className="mt-1 text-xs text-ink-muted">{hint}</div>
          )}
        </div>
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
            TONE_BG[tone]
          )}
        >
          <Icon name={icon} size={20} />
        </div>
      </div>
    </div>
  );
}

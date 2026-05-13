import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

export type Step = { id: string; label: string; description?: string };

export function Stepper({
  steps,
  current,
  onStep
}: {
  steps: Step[];
  current: number;
  onStep?: (i: number) => void;
}) {
  return (
    <ol className="flex w-full flex-col gap-2 md:flex-row md:items-stretch md:gap-0">
      {steps.map((step, i) => {
        const status =
          i < current ? "done" : i === current ? "current" : "upcoming";
        return (
          <li key={step.id} className="flex flex-1 items-center gap-3">
            <button
              type="button"
              onClick={() => onStep?.(i)}
              className="group flex flex-1 items-center gap-3 text-left"
            >
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-colors",
                  status === "done" &&
                    "border-success bg-success text-white",
                  status === "current" &&
                    "border-primary bg-primary text-white shadow-soft",
                  status === "upcoming" &&
                    "border-surface-border bg-white text-ink-muted"
                )}
              >
                {status === "done" ? <Icon name="check" size={14} /> : i + 1}
              </span>
              <span className="leading-tight">
                <span
                  className={cn(
                    "block text-sm font-medium",
                    status === "upcoming" ? "text-ink-muted" : "text-ink"
                  )}
                >
                  {step.label}
                </span>
                {step.description && (
                  <span className="block text-xs text-ink-muted">
                    {step.description}
                  </span>
                )}
              </span>
            </button>
            {i < steps.length - 1 && (
              <div
                className={cn(
                  "hidden h-px flex-1 md:block",
                  i < current ? "bg-success" : "bg-surface-border"
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}

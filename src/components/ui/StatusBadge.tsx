import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";

export type StatusKey =
  | "draft"
  | "submitted"
  | "in_review"
  | "approved"
  | "rejected"
  | "archived";

const STATUS: Record<
  StatusKey,
  { label: string; tone: string; dot: string; icon?: IconName }
> = {
  draft: {
    label: "Draft",
    tone: "bg-secondary-soft text-ink-muted",
    dot: "bg-ink-muted"
  },
  submitted: {
    label: "Submitted",
    tone: "bg-info-soft text-info",
    dot: "bg-info",
    icon: "send"
  },
  in_review: {
    label: "In Review",
    tone: "bg-warning-soft text-warning",
    dot: "bg-warning",
    icon: "eye"
  },
  approved: {
    label: "Approved",
    tone: "bg-success-soft text-success",
    dot: "bg-success",
    icon: "check"
  },
  rejected: {
    label: "Rejected",
    tone: "bg-danger-soft text-danger",
    dot: "bg-danger",
    icon: "x"
  },
  archived: {
    label: "Archived",
    tone: "bg-surface-alt text-ink-subtle",
    dot: "bg-ink-subtle"
  }
};

export function StatusBadge({
  status,
  size = "md",
  withIcon = false
}: {
  status: StatusKey;
  size?: "sm" | "md";
  withIcon?: boolean;
}) {
  const cfg = STATUS[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-medium",
        cfg.tone,
        size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-xs"
      )}
    >
      {withIcon && cfg.icon ? (
        <Icon name={cfg.icon} size={12} />
      ) : (
        <span className={cn("h-1.5 w-1.5 rounded-full", cfg.dot)} />
      )}
      {cfg.label}
    </span>
  );
}

export type DifficultyKey = "easy" | "medium" | "hard";

export function DifficultyBadge({ level }: { level: DifficultyKey }) {
  const tones: Record<DifficultyKey, string> = {
    easy: "bg-success-soft text-success",
    medium: "bg-warning-soft text-warning",
    hard: "bg-danger-soft text-danger"
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
        tones[level]
      )}
    >
      {level}
    </span>
  );
}

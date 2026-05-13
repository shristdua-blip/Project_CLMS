import { Icon, type IconName } from "@/components/ui/Icon";
import { formatDateTime } from "@/lib/format";
import { reviewerOf } from "@/services/contentService";
import type { ReviewEvent } from "@/types";

const ICONS: Record<string, { icon: IconName; tone: string }> = {
  created: { icon: "plus", tone: "bg-info-soft text-info" },
  submitted: { icon: "send", tone: "bg-info-soft text-info" },
  claimed: { icon: "user", tone: "bg-secondary-soft text-ink-muted" },
  comment: { icon: "comment", tone: "bg-warning-soft text-warning" },
  approved: { icon: "check", tone: "bg-success-soft text-success" },
  rejected: { icon: "x", tone: "bg-danger-soft text-danger" },
  returned: { icon: "history", tone: "bg-warning-soft text-warning" },
  archived: { icon: "trash", tone: "bg-surface-alt text-ink-muted" }
};

const LABELS: Record<string, string> = {
  created: "Created",
  submitted: "Submitted for review",
  claimed: "Reviewer assigned",
  comment: "Comment added",
  approved: "Approved",
  rejected: "Rejected",
  returned: "Returned for revision",
  archived: "Archived"
};

export function ReviewTimeline({ events }: { events: ReviewEvent[] }) {
  return (
    <ol className="relative space-y-4">
      <span className="absolute left-3.5 top-2 bottom-2 w-px bg-surface-border" />
      {events.map((e) => {
        const cfg = ICONS[e.action];
        const actor = reviewerOf(e.actorId);
        return (
          <li key={e.id} className="relative pl-10">
            <span
              className={
                "absolute left-0 top-0 flex h-7 w-7 items-center justify-center rounded-full ring-4 ring-white " +
                cfg.tone
              }
            >
              <Icon name={cfg.icon} size={14} />
            </span>
            <div className="text-xs text-ink">
              <span className="font-semibold">{LABELS[e.action]}</span>{" "}
              {actor && <span className="text-ink-muted">by {actor.name}</span>}
            </div>
            <div className="text-[10px] text-ink-subtle">
              {formatDateTime(e.at)}
            </div>
            {e.note && (
              <p className="mt-1 rounded-lg bg-surface-alt px-3 py-2 text-xs text-ink">
                {e.note}
              </p>
            )}
          </li>
        );
      })}
    </ol>
  );
}

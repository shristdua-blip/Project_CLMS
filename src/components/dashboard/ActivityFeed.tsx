import { Icon, type IconName } from "@/components/ui/Icon";
import { timeAgo } from "@/lib/format";
import { contentService } from "@/services/contentService";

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

const VERB: Record<string, string> = {
  created: "created",
  submitted: "submitted for review",
  claimed: "claimed for review",
  comment: "commented on",
  approved: "approved",
  rejected: "rejected",
  returned: "returned",
  archived: "archived"
};

export function ActivityFeed() {
  const items = contentService.recentActivity(8);
  return (
    <ul className="space-y-3">
      {items.map(({ event, question, actor }) => {
        const cfg = ICONS[event.action];
        return (
          <li key={event.id} className="flex items-start gap-3">
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${cfg.tone}`}
            >
              <Icon name={cfg.icon} size={14} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs text-ink">
                <span className="font-semibold">{actor.name}</span>{" "}
                <span className="text-ink-muted">{VERB[event.action]}</span>{" "}
                <span className="font-medium">{question.id}</span>
              </div>
              <div className="line-clamp-1 text-xs text-ink-muted">
                {question.title}
              </div>
              <div className="mt-0.5 text-[10px] text-ink-subtle">
                {timeAgo(event.at)}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

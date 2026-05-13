import Link from "next/link";
import { StatusBadge, DifficultyBadge } from "@/components/ui/StatusBadge";
import { timeAgo } from "@/lib/format";
import {
  reviewerOf,
  subjectOf,
  contentService
} from "@/services/contentService";
import { Icon } from "@/components/ui/Icon";

export function ReviewQueue() {
  const queue = contentService.reviewQueue().slice(0, 6);
  return (
    <ul className="divide-y divide-surface-border">
      {queue.map((q) => {
        const sub = subjectOf(q);
        const rev = reviewerOf(q.reviewerId);
        return (
          <li
            key={q.id}
            className="flex items-center gap-3 py-2.5"
          >
            <span
              className="hidden h-9 w-1 shrink-0 rounded-full md:block"
              style={{ background: sub?.color ?? "#613AF5" }}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-[11px] text-ink-muted">
                <span className="font-semibold text-ink">{q.id}</span>
                <span>· {sub?.code} G{q.grade}</span>
                <DifficultyBadge level={q.difficulty} />
              </div>
              <div className="line-clamp-1 text-xs text-ink">{q.title}</div>
              <div className="mt-0.5 text-[10px] text-ink-subtle">
                {rev ? `Reviewer · ${rev.name}` : "Unassigned"} ·{" "}
                {timeAgo(q.updatedAt)}
              </div>
            </div>
            <StatusBadge status={q.status} size="sm" />
            <Link
              href="/content/review"
              className="rounded-md p-1.5 text-ink-muted hover:bg-surface-alt hover:text-primary"
              aria-label="Open in review"
            >
              <Icon name="chevron-right" size={16} />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

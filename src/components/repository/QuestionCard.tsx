"use client";

import { Icon } from "@/components/ui/Icon";
import { StatusBadge, DifficultyBadge } from "@/components/ui/StatusBadge";
import { cn } from "@/lib/cn";
import { timeAgo } from "@/lib/format";
import {
  QUESTION_TYPE_LABEL,
  REVIEWERS
} from "@/mock/taxonomy";
import { loOf, subjectOf } from "@/services/contentService";
import type { Question } from "@/types";

export function QuestionCard({
  q,
  onPreview,
  onAddToCollection,
  selected
}: {
  q: Question;
  onPreview?: (q: Question) => void;
  onAddToCollection?: (q: Question) => void;
  selected?: boolean;
}) {
  const subject = subjectOf(q);
  const lo = loOf(q.loId);
  const author = REVIEWERS.find((r) => r.id === q.authorId);
  return (
    <div
      className={cn(
        "group flex h-full flex-col rounded-xl border bg-white p-4 transition-all hover:shadow-soft",
        selected ? "border-primary ring-2 ring-primary/20" : "border-surface-border"
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs text-ink-muted">
          <span
            className="rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase"
            style={{
              background: (subject?.color ?? "#613AF5") + "1A",
              color: subject?.color
            }}
          >
            {subject?.code}
          </span>
          <span>· Grade {q.grade}</span>
          <span>· {QUESTION_TYPE_LABEL[q.type]}</span>
        </div>
        <StatusBadge status={q.status} size="sm" />
      </div>

      <h4 className="mt-3 line-clamp-2 text-sm font-semibold text-ink">
        {q.title}
      </h4>
      <p className="mt-1 line-clamp-2 text-xs text-ink-muted">{q.stem}</p>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <DifficultyBadge level={q.difficulty} />
        <span className="chip">{q.cognitive}</span>
        <span className="chip">{q.marks} marks</span>
        <span className="chip">~{q.estTimeMin} min</span>
      </div>

      {lo && (
        <div className="mt-3 rounded-lg bg-surface-alt px-2.5 py-1.5 text-[11px] text-ink-muted">
          <span className="font-semibold text-ink">LO {lo.code}</span> ·{" "}
          {lo.description}
        </div>
      )}

      <div className="mt-auto flex items-center justify-between pt-4">
        <div className="flex items-center gap-2 text-xs text-ink-muted">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-50 text-[10px] font-semibold text-primary">
            {author?.avatar}
          </span>
          <span>{author?.name.split(" ")[0]}</span>
          <span>· {timeAgo(q.updatedAt)}</span>
        </div>
        <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
          <button
            type="button"
            onClick={() => onPreview?.(q)}
            className="rounded-md p-1.5 text-ink-muted hover:bg-surface-alt hover:text-primary"
            aria-label="Preview"
          >
            <Icon name="eye" size={14} />
          </button>
          <button
            type="button"
            onClick={() => onAddToCollection?.(q)}
            className="rounded-md p-1.5 text-ink-muted hover:bg-surface-alt hover:text-primary"
            aria-label="Add to collection"
          >
            <Icon name="plus" size={14} />
          </button>
          <button
            type="button"
            className="rounded-md p-1.5 text-ink-muted hover:bg-surface-alt"
            aria-label="More"
          >
            <Icon name="more" size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

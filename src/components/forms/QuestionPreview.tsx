"use client";

import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { DifficultyBadge } from "@/components/ui/StatusBadge";
import { Icon } from "@/components/ui/Icon";
import {
  QUESTION_TYPE_LABEL,
  SUBJECTS,
  THEMES,
  CHAPTERS,
  TOPICS,
  LOS
} from "@/mock/taxonomy";
import type { Metadata } from "./MetadataPanel";
import type { EditableOption } from "./OptionsEditor";

export function QuestionPreview({
  title,
  stemHtml,
  options,
  explanation,
  metadata,
  itemId
}: {
  title: string;
  stemHtml: string;
  options: EditableOption[];
  explanation?: string;
  metadata: Metadata;
  itemId: string;
}) {
  const subject = SUBJECTS.find((s) => s.id === metadata.subjectId);
  const theme = THEMES.find((t) => t.id === metadata.themeId);
  const chapter = CHAPTERS.find((c) => c.id === metadata.chapterId);
  const topic = TOPICS.find((t) => t.id === metadata.topicId);
  const lo = LOS.find((l) => l.id === metadata.loId);

  return (
    <Card>
      <CardHeader
        title={
          <span className="flex items-center gap-2">
            <Icon name="eye" size={14} className="text-primary" />
            Live Preview
          </span>
        }
        description="Learner-facing rendering of this item"
      />
      <CardBody>
        <div className="rounded-xl border border-surface-border bg-surface-alt p-4">
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-ink-muted">
            <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[10px] text-ink">
              {itemId}
            </span>
            <span
              className="rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase"
              style={{
                background: (subject?.color ?? "#613AF5") + "1A",
                color: subject?.color
              }}
            >
              {subject?.code}
            </span>
            <span>Grade {metadata.grade}</span>
            <span>· {metadata.board}</span>
            <span>· {QUESTION_TYPE_LABEL[metadata.type]}</span>
            <DifficultyBadge level={metadata.difficulty} />
          </div>

          <h3 className="mt-3 text-base font-semibold text-ink">
            {title || "Untitled question"}
          </h3>
          <div
            className="prose prose-sm mt-2 max-w-none text-sm text-ink"
            dangerouslySetInnerHTML={{
              __html:
                stemHtml ||
                "<span class='text-ink-subtle italic'>Stem preview will appear here…</span>"
            }}
          />

          {(metadata.type === "MCQ" || metadata.type === "Match") && (
            <ol className="mt-3 space-y-1.5 text-sm">
              {options.map((o, i) => (
                <li
                  key={o.id}
                  className="flex items-start gap-2 rounded-md bg-white px-3 py-2"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-surface-border text-[10px] font-semibold text-ink-muted">
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="text-sm text-ink">
                    {o.text || (
                      <span className="text-ink-subtle italic">Option text</span>
                    )}
                  </span>
                  {o.correct && (
                    <span className="ml-auto rounded-full bg-success-soft px-2 py-0.5 text-[10px] font-semibold text-success">
                      Correct
                    </span>
                  )}
                </li>
              ))}
            </ol>
          )}

          {metadata.type === "TrueFalse" && (
            <div className="mt-3 flex gap-2">
              {options.map((o) => (
                <span
                  key={o.id}
                  className={
                    o.correct
                      ? "rounded-lg border border-success bg-success-soft px-3 py-1.5 text-xs font-semibold text-success"
                      : "rounded-lg border border-surface-border bg-white px-3 py-1.5 text-xs text-ink-muted"
                  }
                >
                  {o.text}
                </span>
              ))}
            </div>
          )}

          {explanation && (
            <div className="mt-4 rounded-lg border border-dashed border-primary/30 bg-primary-50/40 p-3 text-xs text-ink">
              <div className="mb-1 flex items-center gap-1.5 font-semibold text-primary">
                <Icon name="sparkle" size={12} /> Solution & Explanation
              </div>
              <p>{explanation}</p>
            </div>
          )}

          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-surface-border pt-3 text-[11px] text-ink-muted">
            <div>
              <span className="block text-[10px] uppercase text-ink-subtle">
                Theme
              </span>
              {theme?.name ?? "—"}
            </div>
            <div>
              <span className="block text-[10px] uppercase text-ink-subtle">
                Chapter
              </span>
              {chapter?.name ?? "—"}
            </div>
            <div>
              <span className="block text-[10px] uppercase text-ink-subtle">
                Topic
              </span>
              {topic?.name ?? "—"}
            </div>
            <div>
              <span className="block text-[10px] uppercase text-ink-subtle">
                LO
              </span>
              <span className="font-mono">{lo?.code ?? "—"}</span>
            </div>
            {metadata.subLo && (
              <div className="col-span-2">
                <span className="block text-[10px] uppercase text-ink-subtle">
                  Sub LO
                </span>
                {metadata.subLo}
              </div>
            )}
          </div>
        </div>
      </CardBody>
    </Card>
  );
}

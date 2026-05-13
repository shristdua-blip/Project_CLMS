"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import {
  CHAPTERS,
  LOS,
  SUBJECTS,
  THEMES,
  TOPICS
} from "@/mock/taxonomy";
import { QUESTIONS } from "@/mock/questions";

function countQuestionsForLo(loId: string) {
  return QUESTIONS.filter((q) => q.loId === loId).length;
}

export function CurriculumTree({
  query = "",
  onSelect
}: {
  query?: string;
  onSelect?: (kind: string, id: string) => void;
}) {
  const [open, setOpen] = useState<Set<string>>(
    new Set(["sub-math", "th-m2"])
  );

  const lower = query.toLowerCase();

  const tree = useMemo(() => {
    return SUBJECTS.map((s) => {
      const themes = THEMES.filter((t) => t.subjectId === s.id).map((t) => {
        const chapters = CHAPTERS.filter((c) => c.themeId === t.id).map(
          (c) => {
            const topics = TOPICS.filter((tp) => tp.chapterId === c.id).map(
              (tp) => {
                const los = LOS.filter((l) => l.topicId === tp.id);
                return { ...tp, los };
              }
            );
            return { ...c, topics };
          }
        );
        return { ...t, chapters };
      });
      return { ...s, themes };
    });
  }, []);

  const toggle = (id: string) => {
    setOpen((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const match = (text: string) =>
    !lower || text.toLowerCase().includes(lower);

  return (
    <div className="text-sm">
      {tree.map((s) => {
        const subOpen = open.has(s.id);
        return (
          <div
            key={s.id}
            className="border-b border-surface-border last:border-b-0"
          >
            <button
              type="button"
              onClick={() => toggle(s.id)}
              className="flex w-full items-center gap-2 px-3 py-2 text-left hover:bg-surface-alt"
            >
              <Icon
                name="chevron-right"
                size={14}
                className={cn(
                  "text-ink-muted transition-transform",
                  subOpen && "rotate-90"
                )}
              />
              <span
                className="h-4 w-1 rounded-full"
                style={{ background: s.color }}
              />
              <span className="font-semibold text-ink">{s.name}</span>
              <span className="ml-auto chip">
                {s.themes.length} themes
              </span>
            </button>
            {subOpen && (
              <div className="pl-4">
                {s.themes.map((t) => {
                  const themeOpen = open.has(t.id);
                  return (
                    <div
                      key={t.id}
                      className="border-l border-dashed border-surface-border"
                    >
                      <button
                        type="button"
                        onClick={() => toggle(t.id)}
                        className="flex w-full items-center gap-2 py-1.5 pl-3 pr-3 text-left text-xs hover:bg-surface-alt"
                      >
                        <Icon
                          name="chevron-right"
                          size={12}
                          className={cn(
                            "text-ink-muted transition-transform",
                            themeOpen && "rotate-90"
                          )}
                        />
                        <Icon name="tag" size={12} className="text-primary" />
                        <span className="font-medium text-ink">{t.name}</span>
                        <span className="ml-auto text-[10px] text-ink-muted">
                          {t.chapters.length} chapters
                        </span>
                      </button>
                      {themeOpen && (
                        <div className="pl-5">
                          {t.chapters.map((c) => {
                            const chOpen = open.has(c.id);
                            return (
                              <div key={c.id}>
                                <button
                                  type="button"
                                  onClick={() => toggle(c.id)}
                                  className="flex w-full items-center gap-2 py-1 pl-2 pr-3 text-left text-xs hover:bg-surface-alt"
                                >
                                  <Icon
                                    name="chevron-right"
                                    size={10}
                                    className={cn(
                                      "text-ink-muted transition-transform",
                                      chOpen && "rotate-90"
                                    )}
                                  />
                                  <Icon
                                    name="book"
                                    size={11}
                                    className="text-ink-muted"
                                  />
                                  <span className="text-ink">
                                    {c.name}{" "}
                                    <span className="text-ink-muted">
                                      · G{c.grade}
                                    </span>
                                  </span>
                                </button>
                                {chOpen && (
                                  <div className="ml-3 pl-3">
                                    {c.topics.map((tp) => {
                                      const tpOpen = open.has(tp.id);
                                      return (
                                        <div key={tp.id}>
                                          <button
                                            type="button"
                                            onClick={() => toggle(tp.id)}
                                            className="flex w-full items-center gap-2 py-1 pl-1 pr-3 text-left text-[11px] hover:bg-surface-alt"
                                          >
                                            <Icon
                                              name="chevron-right"
                                              size={10}
                                              className={cn(
                                                "text-ink-muted transition-transform",
                                                tpOpen && "rotate-90"
                                              )}
                                            />
                                            <Icon
                                              name="list"
                                              size={11}
                                              className="text-ink-muted"
                                            />
                                            <span className="text-ink">
                                              {tp.name}
                                            </span>
                                          </button>
                                          {tpOpen && (
                                            <div className="ml-3 space-y-1 py-1 pl-3">
                                              {tp.los
                                                .filter((l) =>
                                                  match(
                                                    `${l.code} ${l.description}`
                                                  )
                                                )
                                                .map((l) => {
                                                  const count =
                                                    countQuestionsForLo(l.id);
                                                  return (
                                                    <button
                                                      key={l.id}
                                                      type="button"
                                                      onClick={() =>
                                                        onSelect?.("lo", l.id)
                                                      }
                                                      className="flex w-full items-start gap-2 rounded-md px-2 py-1.5 text-left text-[11px] hover:bg-primary-50 hover:text-primary"
                                                    >
                                                      <span className="rounded bg-surface-alt px-1.5 py-0.5 font-mono text-[10px] text-ink">
                                                        {l.code}
                                                      </span>
                                                      <span className="flex-1 text-ink">
                                                        {l.description}
                                                      </span>
                                                      <span className="rounded-full bg-primary-50 px-1.5 py-0 text-[10px] font-semibold text-primary">
                                                        {count} items
                                                      </span>
                                                    </button>
                                                  );
                                                })}
                                            </div>
                                          )}
                                        </div>
                                      );
                                    })}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

"use client";

import { useMemo } from "react";
import {
  BOARD_GROUPS,
  CHAPTERS,
  COGNITIVE_LEVELS,
  GRADE_GROUPS,
  LOS,
  QUESTION_TYPES,
  QUESTION_TYPE_LABEL,
  SUBJECTS,
  THEMES,
  TOPICS
} from "@/mock/taxonomy";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";

export type Metadata = {
  subjectId: string;
  themeId: string;
  chapterId: string;
  topicId: string;
  loId: string;
  subLo?: string;
  grade: number;
  board: string;
  textbook: string;
  type: string;
  difficulty: "easy" | "medium" | "hard";
  cognitive: string;
  marks: number;
  estTimeMin: number;
};

export function MetadataPanel({
  value,
  onChange
}: {
  value: Metadata;
  onChange: (v: Metadata) => void;
}) {
  const themes = useMemo(
    () => THEMES.filter((t) => t.subjectId === value.subjectId),
    [value.subjectId]
  );
  const chapters = useMemo(
    () => CHAPTERS.filter((c) => c.themeId === value.themeId),
    [value.themeId]
  );
  const topics = useMemo(
    () => TOPICS.filter((t) => t.chapterId === value.chapterId),
    [value.chapterId]
  );
  const los = useMemo(
    () => LOS.filter((l) => l.topicId === value.topicId),
    [value.topicId]
  );
  const subLos = useMemo(
    () => LOS.find((l) => l.id === value.loId)?.subOutcomes ?? [],
    [value.loId]
  );

  const set = <K extends keyof Metadata>(k: K, v: Metadata[K]) =>
    onChange({ ...value, [k]: v });

  const currentStage = GRADE_GROUPS.find((g) => g.grades.includes(value.grade));

  return (
    <Card>
      <CardHeader
        title="Metadata"
        description="Tag this item across the curriculum"
        action={<Icon name="tag" size={14} className="text-ink-muted" />}
      />
      <CardBody className="space-y-4">
        <div>
          <label className="form-label">Subject</label>
          <select
            className="form-select"
            value={value.subjectId}
            onChange={(e) => {
              const subjectId = e.target.value;
              const firstTheme =
                THEMES.find((t) => t.subjectId === subjectId)?.id ?? "";
              const firstChapter =
                CHAPTERS.find((c) => c.themeId === firstTheme)?.id ?? "";
              const firstTopic =
                TOPICS.find((t) => t.chapterId === firstChapter)?.id ?? "";
              const firstLo =
                LOS.find((l) => l.topicId === firstTopic)?.id ?? "";
              onChange({
                ...value,
                subjectId,
                themeId: firstTheme,
                chapterId: firstChapter,
                topicId: firstTopic,
                loId: firstLo
              });
            }}
          >
            {SUBJECTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="form-label">Grade</label>
            <select
              className="form-select"
              value={value.grade}
              onChange={(e) => set("grade", Number(e.target.value))}
            >
              {GRADE_GROUPS.map((g) => (
                <optgroup
                  key={g.label}
                  label={`${g.label}${g.hint ? ` · ${g.hint}` : ""}`}
                >
                  {g.grades.map((n) => (
                    <option key={n} value={n}>
                      Grade {n}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            {currentStage && (
              <div className="form-help">
                <span className="font-medium text-primary">
                  {currentStage.label}
                </span>
                {currentStage.hint && ` · ${currentStage.hint}`}
              </div>
            )}
          </div>
          <div>
            <label className="form-label">Board</label>
            <select
              className="form-select"
              value={value.board}
              onChange={(e) => set("board", e.target.value)}
            >
              {BOARD_GROUPS.map((g) => (
                <optgroup key={g.label} label={g.label}>
                  {g.items.map((b) => (
                    <option key={b.value} value={b.value}>
                      {b.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <div className="form-help">
              State boards include GCERT, HPBOSE, MSBSHSE and more.
            </div>
          </div>
        </div>

        <div>
          <label className="form-label">Textbook</label>
          <input
            className="form-input"
            value={value.textbook}
            onChange={(e) => set("textbook", e.target.value)}
            placeholder="e.g. NCERT Foundation"
          />
        </div>

        <div className="rounded-lg bg-surface-alt p-3">
          <div className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-ink-muted">
            <Icon name="tree" size={12} /> Curriculum Hierarchy
          </div>
          <div className="space-y-3">
            <div>
              <label className="form-label">Theme</label>
              <select
                className="form-select"
                value={value.themeId}
                onChange={(e) => {
                  const themeId = e.target.value;
                  const firstChapter =
                    CHAPTERS.find((c) => c.themeId === themeId)?.id ?? "";
                  const firstTopic =
                    TOPICS.find((t) => t.chapterId === firstChapter)?.id ?? "";
                  const firstLo =
                    LOS.find((l) => l.topicId === firstTopic)?.id ?? "";
                  onChange({
                    ...value,
                    themeId,
                    chapterId: firstChapter,
                    topicId: firstTopic,
                    loId: firstLo,
                    subLo: undefined
                  });
                }}
              >
                {themes.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="form-label">Chapter</label>
              <select
                className="form-select"
                value={value.chapterId}
                onChange={(e) => {
                  const chapterId = e.target.value;
                  const firstTopic =
                    TOPICS.find((t) => t.chapterId === chapterId)?.id ?? "";
                  const firstLo =
                    LOS.find((l) => l.topicId === firstTopic)?.id ?? "";
                  onChange({
                    ...value,
                    chapterId,
                    topicId: firstTopic,
                    loId: firstLo,
                    subLo: undefined
                  });
                }}
              >
                {chapters.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="form-label">Topic</label>
              <select
                className="form-select"
                value={value.topicId}
                onChange={(e) => {
                  const topicId = e.target.value;
                  const firstLo =
                    LOS.find((l) => l.topicId === topicId)?.id ?? "";
                  onChange({
                    ...value,
                    topicId,
                    loId: firstLo,
                    subLo: undefined
                  });
                }}
              >
                {topics.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="form-label">
                Learning Outcome (LO)
              </label>
              <select
                className="form-select"
                value={value.loId}
                onChange={(e) =>
                  onChange({ ...value, loId: e.target.value, subLo: undefined })
                }
              >
                {los.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.code} — {l.description.slice(0, 60)}
                  </option>
                ))}
              </select>
              {los.find((l) => l.id === value.loId)?.description && (
                <div className="form-help">
                  {los.find((l) => l.id === value.loId)!.description}
                </div>
              )}
            </div>
            <div>
              <label className="form-label">Sub Learning Outcome</label>
              <select
                className="form-select"
                value={value.subLo ?? ""}
                onChange={(e) =>
                  set("subLo", e.target.value || undefined)
                }
                disabled={subLos.length === 0}
              >
                <option value="">
                  {subLos.length === 0
                    ? "No sub-outcomes defined for this LO"
                    : "Select a sub-outcome (optional)"}
                </option>
                {subLos.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="form-label">Type</label>
            <select
              className="form-select"
              value={value.type}
              onChange={(e) => set("type", e.target.value)}
            >
              {QUESTION_TYPES.map((t) => (
                <option key={t} value={t}>
                  {QUESTION_TYPE_LABEL[t]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="form-label">Difficulty</label>
            <select
              className="form-select"
              value={value.difficulty}
              onChange={(e) =>
                set("difficulty", e.target.value as Metadata["difficulty"])
              }
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
        </div>

        <div>
          <label className="form-label">Cognitive Level</label>
          <select
            className="form-select"
            value={value.cognitive}
            onChange={(e) => set("cognitive", e.target.value)}
          >
            {COGNITIVE_LEVELS.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="form-label">Marks</label>
            <input
              type="number"
              min={1}
              className="form-input"
              value={value.marks}
              onChange={(e) => set("marks", Number(e.target.value))}
            />
          </div>
          <div>
            <label className="form-label">Est. Time (min)</label>
            <input
              type="number"
              min={1}
              className="form-input"
              value={value.estTimeMin}
              onChange={(e) => set("estTimeMin", Number(e.target.value))}
            />
          </div>
        </div>
      </CardBody>
    </Card>
  );
}

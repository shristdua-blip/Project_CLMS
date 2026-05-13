"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/shell/PageHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { SearchBar } from "@/components/ui/SearchBar";
import { Icon } from "@/components/ui/Icon";
import { DifficultyBadge, StatusBadge } from "@/components/ui/StatusBadge";
import { Modal } from "@/components/ui/Modal";
import { toast } from "@/components/ui/Toast";
import { useAssessmentBuilder } from "@/store/assessmentStore";
import { QUESTIONS } from "@/mock/questions";
import {
  GRADES,
  QUESTION_TYPE_LABEL,
  SUBJECTS
} from "@/mock/taxonomy";
import { subjectOf } from "@/services/contentService";
import type { Question } from "@/types";
import { cn } from "@/lib/cn";

export default function AssessmentBuilderPage() {
  const builder = useAssessmentBuilder();
  const [search, setSearch] = useState("");
  const [subjectFilter, setSubjectFilter] = useState<string>("");
  const [previewOpen, setPreviewOpen] = useState(false);

  const usedIds = useMemo(
    () => new Set(builder.sections.flatMap((s) => s.questionIds)),
    [builder.sections]
  );

  const available = useMemo(() => {
    let out = QUESTIONS.filter(
      (q) => q.status === "approved" && !usedIds.has(q.id)
    );
    if (subjectFilter) out = out.filter((q) => q.subjectId === subjectFilter);
    if (search) {
      const s = search.toLowerCase();
      out = out.filter(
        (q) =>
          q.title.toLowerCase().includes(s) ||
          q.id.toLowerCase().includes(s) ||
          q.stem.toLowerCase().includes(s)
      );
    }
    return out.slice(0, 40);
  }, [usedIds, search, subjectFilter]);

  const summary = useMemo(() => {
    const ids = Array.from(usedIds);
    const items = ids
      .map((id) => QUESTIONS.find((q) => q.id === id))
      .filter(Boolean) as Question[];
    return {
      count: items.length,
      marks: items.reduce((n, q) => n + q.marks, 0),
      minutes: items.reduce((n, q) => n + q.estTimeMin, 0),
      easy: items.filter((q) => q.difficulty === "easy").length,
      medium: items.filter((q) => q.difficulty === "medium").length,
      hard: items.filter((q) => q.difficulty === "hard").length
    };
  }, [usedIds]);

  const onDropToSection = (sectionId: string, qid: string, fromSection?: string) => {
    if (fromSection && fromSection !== sectionId) {
      builder.moveQuestion(fromSection, sectionId, qid);
    } else if (!fromSection) {
      builder.addQuestion(sectionId, qid);
    }
  };

  return (
    <div>
      <PageHeader
        title="Assessment Builder"
        description="Assemble approved questions into paper-ready assessments with section structure, marks balancing and difficulty distribution."
        crumbs={[{ label: "Assessments" }, { label: "Assessment Builder" }]}
        actions={
          <>
            <button
              className="btn-outline btn-sm"
              onClick={() => setPreviewOpen(true)}
            >
              <Icon name="eye" size={14} /> Preview Paper
            </button>
            <button
              className="btn-primary btn-sm"
              onClick={() =>
                toast({
                  tone: "success",
                  title: "Assessment saved",
                  description: `${builder.name} stored as a draft.`
                })
              }
            >
              <Icon name="check" size={14} /> Save Assessment
            </button>
          </>
        }
      />

      <Card className="mb-4">
        <CardBody className="grid grid-cols-1 gap-3 md:grid-cols-5">
          <div className="md:col-span-2">
            <label className="form-label">Assessment Name</label>
            <input
              className="form-input"
              value={builder.name}
              onChange={(e) => builder.setMeta({ name: e.target.value })}
            />
          </div>
          <div>
            <label className="form-label">Type</label>
            <select
              className="form-select"
              value={builder.type}
              onChange={(e) =>
                builder.setMeta({ type: e.target.value as any })
              }
            >
              {["Practice", "Unit Test", "Mock", "Homework", "Adaptive"].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="form-label">Subject</label>
            <select
              className="form-select"
              value={builder.subjectId}
              onChange={(e) => builder.setMeta({ subjectId: e.target.value })}
            >
              {SUBJECTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="form-label">Grade</label>
            <select
              className="form-select"
              value={builder.grade}
              onChange={(e) =>
                builder.setMeta({ grade: Number(e.target.value) })
              }
            >
              {GRADES.map((g) => (
                <option key={g} value={g}>
                  Grade {g}
                </option>
              ))}
            </select>
          </div>
        </CardBody>
      </Card>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[360px_1fr_280px]">
        {/* LEFT — Question Bank */}
        <Card className="h-fit">
          <CardHeader
            title="Approved Bank"
            description="Drag items into a section"
            action={<Icon name="library" size={14} className="text-ink-muted" />}
          />
          <CardBody className="space-y-3">
            <SearchBar value={search} onChange={setSearch} placeholder="Search questions…" />
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setSubjectFilter("")}
                className={cn(
                  "rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                  subjectFilter === ""
                    ? "bg-primary text-white"
                    : "bg-surface-alt text-ink-muted hover:bg-secondary-soft"
                )}
              >
                All
              </button>
              {SUBJECTS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSubjectFilter(s.id)}
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                    subjectFilter === s.id
                      ? "text-white"
                      : "bg-surface-alt text-ink-muted hover:bg-secondary-soft"
                  )}
                  style={
                    subjectFilter === s.id
                      ? { background: s.color }
                      : undefined
                  }
                >
                  {s.code}
                </button>
              ))}
            </div>
            <div className="max-h-[540px] space-y-2 overflow-y-auto pr-1">
              {available.map((q) => {
                const sub = subjectOf(q);
                return (
                  <div
                    key={q.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData("qid", q.id);
                      e.dataTransfer.setData("from", "");
                    }}
                    className="cursor-grab rounded-lg border border-surface-border bg-white p-2.5 hover:border-primary hover:bg-primary-50/40"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] text-ink-muted">
                      <span className="flex items-center gap-1.5">
                        <Icon name="drag" size={12} />
                        <span className="font-mono font-semibold text-ink">
                          {q.id}
                        </span>
                      </span>
                      <span
                        className="rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase"
                        style={{
                          background: (sub?.color ?? "#613AF5") + "1A",
                          color: sub?.color
                        }}
                      >
                        {sub?.code}
                      </span>
                    </div>
                    <div className="mt-1 line-clamp-2 text-xs font-medium text-ink">
                      {q.title}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      <DifficultyBadge level={q.difficulty} />
                      <span className="chip text-[10px]">{QUESTION_TYPE_LABEL[q.type]}</span>
                      <span className="chip text-[10px]">{q.marks}m</span>
                    </div>
                  </div>
                );
              })}
              {available.length === 0 && (
                <div className="rounded-lg border border-dashed border-surface-border p-6 text-center text-xs text-ink-muted">
                  No items match your filters.
                </div>
              )}
            </div>
          </CardBody>
        </Card>

        {/* CENTER — Paper builder */}
        <div className="space-y-3">
          {builder.sections.map((section, idx) => {
            const sectionItems = section.questionIds
              .map((qid) => QUESTIONS.find((q) => q.id === qid))
              .filter(Boolean) as Question[];
            const sectionMarks = sectionItems.reduce(
              (n, q) => n + q.marks,
              0
            );
            return (
              <Card key={section.id}>
                <CardHeader
                  title={
                    <input
                      value={section.name}
                      onChange={(e) =>
                        builder.renameSection(section.id, e.target.value)
                      }
                      className="bg-transparent text-sm font-semibold focus:outline-none"
                    />
                  }
                  description={`${sectionItems.length} items · ${sectionMarks} marks`}
                  action={
                    <div className="flex items-center gap-1.5">
                      <span className="chip">
                        <Icon name="stack" size={10} /> Section {idx + 1}
                      </span>
                      <button
                        onClick={() => builder.removeSection(section.id)}
                        className="rounded p-1.5 text-ink-muted hover:bg-surface-alt hover:text-danger"
                        aria-label="Remove section"
                      >
                        <Icon name="trash" size={14} />
                      </button>
                    </div>
                  }
                />
                <CardBody>
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      const qid = e.dataTransfer.getData("qid");
                      const from = e.dataTransfer.getData("from");
                      if (qid) onDropToSection(section.id, qid, from || undefined);
                    }}
                    className="min-h-[120px] rounded-xl border-2 border-dashed border-surface-border bg-surface-alt/40 p-2"
                  >
                    {sectionItems.length === 0 ? (
                      <div className="flex h-full min-h-[100px] flex-col items-center justify-center text-center text-xs text-ink-muted">
                        <Icon name="drag" size={20} />
                        Drop questions here
                      </div>
                    ) : (
                      <ol className="space-y-2">
                        {sectionItems.map((q, i) => {
                          const sub = subjectOf(q);
                          return (
                            <li
                              key={q.id}
                              draggable
                              onDragStart={(e) => {
                                e.dataTransfer.setData("qid", q.id);
                                e.dataTransfer.setData("from", section.id);
                              }}
                              className="flex cursor-grab items-start gap-3 rounded-lg border border-surface-border bg-white p-3 shadow-card"
                            >
                              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-50 text-xs font-semibold text-primary">
                                {i + 1}
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2 text-[11px] text-ink-muted">
                                  <span className="font-mono font-semibold text-ink">
                                    {q.id}
                                  </span>
                                  <span
                                    className="rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase"
                                    style={{
                                      background: (sub?.color ?? "#613AF5") + "1A",
                                      color: sub?.color
                                    }}
                                  >
                                    {sub?.code}
                                  </span>
                                  <DifficultyBadge level={q.difficulty} />
                                  <span className="chip text-[10px]">{q.marks}m</span>
                                </div>
                                <div className="mt-1 line-clamp-1 text-sm font-medium text-ink">
                                  {q.title}
                                </div>
                              </div>
                              <button
                                onClick={() =>
                                  builder.removeQuestion(section.id, q.id)
                                }
                                className="rounded p-1.5 text-ink-muted hover:bg-surface-alt hover:text-danger"
                                aria-label="Remove"
                              >
                                <Icon name="x" size={14} />
                              </button>
                            </li>
                          );
                        })}
                      </ol>
                    )}
                  </div>
                </CardBody>
              </Card>
            );
          })}

          <button
            onClick={() => builder.addSection()}
            className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-surface-border bg-white py-3 text-sm font-medium text-ink-muted hover:border-primary hover:bg-primary-50/40 hover:text-primary"
          >
            <Icon name="plus" size={14} /> Add Section
          </button>
        </div>

        {/* RIGHT — Summary */}
        <aside className="space-y-3">
          <Card>
            <CardHeader title="Paper Summary" description="Live composition" />
            <CardBody className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                <Stat label="Items" value={summary.count} />
                <Stat label="Marks" value={summary.marks} />
                <Stat label="Time" value={`${summary.minutes}m`} />
              </div>
              <div>
                <div className="mb-1 text-[10px] font-semibold uppercase text-ink-subtle">
                  Difficulty mix
                </div>
                <div className="flex h-2.5 overflow-hidden rounded-full bg-surface-alt">
                  {(() => {
                    const total = summary.easy + summary.medium + summary.hard || 1;
                    return (
                      <>
                        <span
                          className="bg-success"
                          style={{ width: `${(summary.easy / total) * 100}%` }}
                        />
                        <span
                          className="bg-warning"
                          style={{ width: `${(summary.medium / total) * 100}%` }}
                        />
                        <span
                          className="bg-danger"
                          style={{ width: `${(summary.hard / total) * 100}%` }}
                        />
                      </>
                    );
                  })()}
                </div>
                <div className="mt-2 flex justify-between text-[10px] text-ink-muted">
                  <span>E {summary.easy}</span>
                  <span>M {summary.medium}</span>
                  <span>H {summary.hard}</span>
                </div>
              </div>
              <div className="rounded-lg bg-surface-alt p-3 text-[11px] text-ink-muted">
                <Icon name="sparkle" size={12} className="mr-1 inline text-primary" />
                Tip: Aim for ~30% easy, 50% medium and 20% hard for balanced
                difficulty.
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardHeader title="Recent Assessments" />
            <CardBody className="space-y-2">
              {[
                { id: "asmt-1", name: "Grade 9 Math — Unit 2", status: "approved" as const },
                { id: "asmt-2", name: "Grade 10 Sci — Mock Pre-Board", status: "in_review" as const },
                { id: "asmt-3", name: "Grade 7 Eng — Practice", status: "draft" as const }
              ].map((a) => (
                <button
                  key={a.id}
                  className="flex w-full items-center justify-between rounded-lg border border-surface-border px-3 py-2 text-left text-xs hover:bg-surface-alt"
                >
                  <span className="font-medium text-ink">{a.name}</span>
                  <StatusBadge status={a.status} size="sm" />
                </button>
              ))}
            </CardBody>
          </Card>
        </aside>
      </div>

      <Modal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title={builder.name}
        description={`${builder.type} · Grade ${builder.grade} · ${summary.marks} marks · ${summary.minutes} min`}
        size="xl"
        footer={
          <>
            <button
              onClick={() => setPreviewOpen(false)}
              className="btn-outline btn-sm"
            >
              Close
            </button>
            <button className="btn-primary btn-sm">
              <Icon name="download" size={14} /> Export PDF
            </button>
          </>
        }
      >
        <div className="space-y-6">
          {builder.sections.map((sec, i) => {
            const items = sec.questionIds
              .map((qid) => QUESTIONS.find((q) => q.id === qid))
              .filter(Boolean) as Question[];
            return (
              <div key={sec.id}>
                <h3 className="text-sm font-semibold text-ink">
                  Section {String.fromCharCode(65 + i)} · {sec.name}
                </h3>
                <ol className="mt-2 list-decimal space-y-2 pl-6 text-sm text-ink">
                  {items.map((q) => (
                    <li key={q.id}>
                      <div>{q.stem}</div>
                      {q.options && (
                        <ol className="ml-3 list-[lower-alpha] text-xs text-ink-muted">
                          {q.options.map((o) => (
                            <li key={o.id}>{o.text}</li>
                          ))}
                        </ol>
                      )}
                    </li>
                  ))}
                  {items.length === 0 && (
                    <div className="text-xs text-ink-muted">No items in this section yet.</div>
                  )}
                </ol>
              </div>
            );
          })}
        </div>
      </Modal>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-lg bg-surface-alt p-2 text-center">
      <div className="text-[10px] uppercase text-ink-subtle">{label}</div>
      <div className="text-base font-semibold text-ink">{value}</div>
    </div>
  );
}

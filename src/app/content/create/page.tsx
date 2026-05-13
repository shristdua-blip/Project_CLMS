"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/shell/PageHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Stepper } from "@/components/ui/Stepper";
import { Icon } from "@/components/ui/Icon";
import {
  MetadataPanel,
  type Metadata
} from "@/components/forms/MetadataPanel";
import {
  OptionsEditor,
  type EditableOption
} from "@/components/forms/OptionsEditor";
import { QuestionPreview } from "@/components/forms/QuestionPreview";
import { RichTextEditor } from "@/components/forms/RichTextEditor";
import { toast } from "@/components/ui/Toast";

const STEPS = [
  { id: "basics", label: "Basics", description: "Title & type" },
  { id: "content", label: "Content", description: "Stem & options" },
  { id: "metadata", label: "Metadata", description: "Tag & align" },
  { id: "review", label: "Review", description: "Preview & submit" }
];

const DEFAULT_META: Metadata = {
  subjectId: "sub-math",
  themeId: "th-m2",
  chapterId: "ch-3",
  topicId: "tp-5",
  loId: "lo-5",
  grade: 8,
  board: "CBSE",
  textbook: "NCERT Foundation",
  type: "MCQ",
  difficulty: "medium",
  cognitive: "Applying",
  marks: 1,
  estTimeMin: 2
};

const DEFAULT_OPTIONS: EditableOption[] = [
  { id: "o1", text: "x = 4", correct: true },
  { id: "o2", text: "x = 6" },
  { id: "o3", text: "x = −2" },
  { id: "o4", text: "x = 8" }
];

export default function CreateContentPage() {
  const [step, setStep] = useState(0);
  const [title, setTitle] = useState("Solve for x: 3(x − 4) + 5 = 2x + 11.");
  const [stem, setStem] = useState(
    "<p>Solve the following linear equation for x:</p><p><strong>3(x − 4) + 5 = 2x + 11</strong></p>"
  );
  const [options, setOptions] = useState<EditableOption[]>(DEFAULT_OPTIONS);
  const [explanation, setExplanation] = useState(
    "Expand the brackets, collect like terms and isolate x."
  );
  const [rubric, setRubric] = useState(
    "1 mark for correct simplification, 1 mark for final value."
  );
  const [meta, setMeta] = useState<Metadata>(DEFAULT_META);

  const itemId = useMemo(
    () => "Q-" + (1500 + Math.floor(Math.random() * 500)).toString(),
    []
  );

  const next = () => setStep((s) => Math.min(STEPS.length - 1, s + 1));
  const prev = () => setStep((s) => Math.max(0, s - 1));

  return (
    <div>
      <PageHeader
        title="Create Educational Item"
        description="Author a curriculum-aligned, metadata-rich question that can be reused across products, assessments and learner journeys."
        crumbs={[{ label: "Content" }, { label: "Create Item" }]}
        actions={
          <>
            <button
              type="button"
              className="btn-outline btn-sm"
              onClick={() =>
                toast({
                  tone: "info",
                  title: "Draft saved",
                  description: `Item ${itemId} stored in your drafts.`
                })
              }
            >
              <Icon name="file" size={14} /> Save Draft
            </button>
            <button
              type="button"
              className="btn-primary btn-sm"
              onClick={() =>
                toast({
                  tone: "success",
                  title: "Submitted for review",
                  description: `${itemId} is now in the reviewer queue.`
                })
              }
            >
              <Icon name="send" size={14} /> Submit for Review
            </button>
          </>
        }
      />

      <div className="mb-5 rounded-xl border border-surface-border bg-white p-4 shadow-card">
        <Stepper steps={STEPS} current={step} onStep={setStep} />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {step === 0 && (
            <Card>
              <CardHeader
                title="Basics"
                description="Give the item a clear title and choose the response type"
              />
              <CardBody className="space-y-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-[120px_1fr]">
                  <div className="rounded-lg bg-surface-alt px-3 py-2 text-center">
                    <div className="text-[10px] uppercase text-ink-subtle">
                      Item ID
                    </div>
                    <div className="font-mono text-sm font-semibold text-primary">
                      {itemId}
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Item Title</label>
                    <input
                      className="form-input"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="A short label to identify this item"
                    />
                    <div className="form-help">
                      Internal label · learners do not see this.
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { v: "MCQ", icon: "check", label: "MCQ" },
                    { v: "FillBlank", icon: "edit", label: "Fill Blank" },
                    { v: "TrueFalse", icon: "alert", label: "True / False" },
                    { v: "Match", icon: "list", label: "Match" },
                    { v: "Short", icon: "file", label: "Short" },
                    { v: "Long", icon: "book", label: "Long" }
                  ].map((t) => (
                    <button
                      key={t.v}
                      type="button"
                      onClick={() => setMeta({ ...meta, type: t.v })}
                      className={
                        "flex items-center gap-2 rounded-lg border p-2.5 text-left text-xs transition-colors " +
                        (meta.type === t.v
                          ? "border-primary bg-primary-50 text-primary"
                          : "border-surface-border bg-white hover:bg-surface-alt")
                      }
                    >
                      <span
                        className={
                          "flex h-7 w-7 items-center justify-center rounded-md " +
                          (meta.type === t.v
                            ? "bg-primary text-white"
                            : "bg-surface-alt text-ink-muted")
                        }
                      >
                        <Icon name={t.icon as any} size={14} />
                      </span>
                      <div>
                        <div className="font-semibold">{t.label}</div>
                        <div className="text-[10px] text-ink-muted">
                          {t.v === "MCQ" ? "Single best answer" : "Custom response"}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </CardBody>
            </Card>
          )}

          {step === 1 && (
            <Card>
              <CardHeader
                title="Question Stem"
                description="Use the editor to author the prompt"
              />
              <CardBody className="space-y-5">
                <RichTextEditor value={stem} onChange={setStem} />

                <div>
                  <label className="form-label">Options & Correct Answer</label>
                  <OptionsEditor
                    type={meta.type}
                    options={options}
                    onChange={setOptions}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label className="form-label">Explanation</label>
                    <textarea
                      className="form-textarea"
                      value={explanation}
                      onChange={(e) => setExplanation(e.target.value)}
                      placeholder="Solution walkthrough shown to learners after attempting…"
                    />
                  </div>
                  <div>
                    <label className="form-label">Rubric / Scoring Notes</label>
                    <textarea
                      className="form-textarea"
                      value={rubric}
                      onChange={(e) => setRubric(e.target.value)}
                      placeholder="Internal rubric for evaluators and AI graders…"
                    />
                  </div>
                </div>
              </CardBody>
            </Card>
          )}

          {step === 2 && (
            <Card>
              <CardHeader
                title="Curriculum & Metadata"
                description="Align the item to the curriculum hierarchy and tag it for discovery"
              />
              <CardBody>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <MetadataPanel value={meta} onChange={setMeta} />
                  <div className="space-y-3 rounded-xl border border-dashed border-primary/30 bg-primary-50/40 p-4 text-sm text-ink">
                    <div className="flex items-center gap-2 font-semibold text-primary">
                      <Icon name="sparkle" size={14} /> AI-assisted suggestions
                    </div>
                    <p className="text-xs text-ink-muted">
                      Based on the stem, CLMS suggests the following tags. You can
                      accept, edit, or override before publishing.
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        "linear-equation",
                        "one-variable",
                        "algebra",
                        "ncert-aligned",
                        "competency-based"
                      ].map((t) => (
                        <button
                          key={t}
                          className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-ink-muted hover:bg-primary hover:text-white"
                        >
                          + {t}
                        </button>
                      ))}
                    </div>
                    <div className="rounded-lg bg-white p-3 text-xs">
                      <div className="font-semibold text-ink">
                        Cognitive level confidence
                      </div>
                      <div className="mt-1 h-1.5 rounded-full bg-surface-alt">
                        <div
                          className="h-1.5 rounded-full bg-primary"
                          style={{ width: "78%" }}
                        />
                      </div>
                      <div className="mt-1 text-[10px] text-ink-muted">
                        78% match · suggesting <b>Applying</b>
                      </div>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>
          )}

          {step === 3 && (
            <QuestionPreview
              title={title}
              stemHtml={stem}
              options={options}
              explanation={explanation}
              metadata={meta}
              itemId={itemId}
            />
          )}

          <div className="sticky bottom-0 z-10 -mx-4 flex items-center justify-between gap-3 border-t border-surface-border bg-white/95 px-4 py-3 backdrop-blur lg:-mx-8 lg:px-8">
            <button
              type="button"
              onClick={prev}
              disabled={step === 0}
              className="btn-outline btn-sm"
            >
              <Icon name="chevron-left" size={14} /> Previous
            </button>
            <div className="text-xs text-ink-muted">
              Step {step + 1} of {STEPS.length}
            </div>
            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={next}
                className="btn-primary btn-sm"
              >
                Continue <Icon name="chevron-right" size={14} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() =>
                  toast({
                    tone: "success",
                    title: "Item submitted",
                    description: `${itemId} is in the reviewer queue.`
                  })
                }
                className="btn-primary btn-sm"
              >
                <Icon name="send" size={14} /> Submit for Review
              </button>
            )}
          </div>
        </div>

        <aside className="space-y-4">
          {step !== 2 && <MetadataPanel value={meta} onChange={setMeta} />}
          {step !== 3 && (
            <QuestionPreview
              title={title}
              stemHtml={stem}
              options={options}
              explanation={explanation}
              metadata={meta}
              itemId={itemId}
            />
          )}
          <Card>
            <CardHeader
              title="Version & Status"
              description="Workflow & history"
            />
            <CardBody className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-ink-muted">Status</span>
                <span className="chip">Draft</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-ink-muted">Version</span>
                <span className="font-mono font-semibold">v1.0.0</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-ink-muted">Auto-saved</span>
                <span>Just now</span>
              </div>
              <div className="mt-3 rounded-lg bg-surface-alt p-2.5 text-[11px] text-ink-muted">
                Version history will appear after the first submission.
              </div>
            </CardBody>
          </Card>
        </aside>
      </div>
    </div>
  );
}

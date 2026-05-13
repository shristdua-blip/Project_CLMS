"use client";

import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

export type EditableOption = { id: string; text: string; correct?: boolean };

export function OptionsEditor({
  type,
  options,
  onChange
}: {
  type: string;
  options: EditableOption[];
  onChange: (opts: EditableOption[]) => void;
}) {
  if (type === "TrueFalse") {
    return (
      <div className="grid grid-cols-2 gap-3">
        {["True", "False"].map((label, i) => {
          const id = `o${i + 1}`;
          const current = options.find((o) => o.id === id) ?? { id, text: label };
          const checked = current.correct;
          return (
            <label
              key={id}
              className={cn(
                "flex cursor-pointer items-center justify-between gap-3 rounded-lg border p-3 transition-colors",
                checked
                  ? "border-success bg-success-soft"
                  : "border-surface-border bg-white hover:bg-surface-alt"
              )}
            >
              <span className="text-sm font-medium">{label}</span>
              <input
                type="radio"
                name="tf-correct"
                checked={!!checked}
                onChange={() =>
                  onChange([
                    { id: "o1", text: "True", correct: i === 0 },
                    { id: "o2", text: "False", correct: i === 1 }
                  ])
                }
                className="h-4 w-4 accent-success"
              />
            </label>
          );
        })}
      </div>
    );
  }

  if (type !== "MCQ" && type !== "Match") {
    return (
      <div className="rounded-lg border border-dashed border-surface-border bg-surface-alt p-4 text-xs text-ink-muted">
        For this question type, learners will compose a free response. Provide an
        expected answer and rubric in the next step.
      </div>
    );
  }

  const onTextChange = (id: string, text: string) =>
    onChange(options.map((o) => (o.id === id ? { ...o, text } : o)));

  const toggleCorrect = (id: string) =>
    onChange(
      options.map((o) =>
        o.id === id ? { ...o, correct: !o.correct } : { ...o, correct: type === "MCQ" ? false : o.correct }
      )
    );

  const addOption = () =>
    onChange([
      ...options,
      { id: `o${options.length + 1}`, text: "", correct: false }
    ]);

  const removeOption = (id: string) =>
    onChange(options.filter((o) => o.id !== id));

  return (
    <div className="space-y-2">
      {options.map((o, i) => (
        <div
          key={o.id}
          className={cn(
            "flex items-start gap-2 rounded-lg border p-2.5",
            o.correct
              ? "border-success bg-success-soft/60"
              : "border-surface-border bg-white"
          )}
        >
          <button
            type="button"
            onClick={() => toggleCorrect(o.id)}
            className={cn(
              "mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2",
              o.correct
                ? "border-success bg-success text-white"
                : "border-surface-border text-transparent hover:border-primary"
            )}
            aria-label="Mark as correct"
            title="Mark as correct"
          >
            <Icon name="check" size={12} />
          </button>
          <div className="flex-1">
            <div className="text-[10px] font-semibold uppercase text-ink-subtle">
              Option {String.fromCharCode(65 + i)}
            </div>
            <textarea
              className="form-textarea mt-1 min-h-[44px]"
              placeholder="Write the option text…"
              value={o.text}
              onChange={(e) => onTextChange(o.id, e.target.value)}
            />
          </div>
          <button
            type="button"
            onClick={() => removeOption(o.id)}
            className="rounded p-1 text-ink-muted hover:bg-surface-alt hover:text-danger"
            aria-label="Remove option"
          >
            <Icon name="trash" size={14} />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={addOption}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
      >
        <Icon name="plus" size={12} /> Add option
      </button>
    </div>
  );
}

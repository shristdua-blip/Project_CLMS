"use client";

import { useRef } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

const TOOLS: { icon: string; label: string; cmd: string; arg?: string }[] = [
  { icon: "B", label: "Bold", cmd: "bold" },
  { icon: "I", label: "Italic", cmd: "italic" },
  { icon: "U", label: "Underline", cmd: "underline" },
  { icon: "•", label: "Bullet list", cmd: "insertUnorderedList" },
  { icon: "1.", label: "Numbered list", cmd: "insertOrderedList" },
  { icon: "“”", label: "Block quote", cmd: "formatBlock", arg: "blockquote" }
];

export function RichTextEditor({
  value,
  onChange,
  placeholder = "Compose the question stem…",
  minHeight = 160
}: {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  minHeight?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const exec = (cmd: string, arg?: string) => {
    document.execCommand(cmd, false, arg);
    if (ref.current) onChange(ref.current.innerHTML);
  };

  return (
    <div className="rounded-lg border border-surface-border bg-white shadow-card">
      <div className="flex flex-wrap items-center gap-1 border-b border-surface-border px-2 py-1.5">
        {TOOLS.map((t) => (
          <button
            key={t.label}
            type="button"
            onClick={() => exec(t.cmd, t.arg)}
            className="h-7 min-w-[28px] rounded-md px-2 text-xs font-semibold text-ink-muted hover:bg-surface-alt hover:text-ink"
            title={t.label}
          >
            {t.icon}
          </button>
        ))}
        <span className="mx-1 h-5 w-px bg-surface-border" />
        <button
          type="button"
          onClick={() => {
            const url = prompt("Enter link URL");
            if (url) exec("createLink", url);
          }}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-ink-muted hover:bg-surface-alt hover:text-ink"
        >
          <Icon name="globe" size={12} /> Link
        </button>
        <button
          type="button"
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-ink-muted hover:bg-surface-alt hover:text-ink"
          title="Insert image (placeholder)"
        >
          <Icon name="upload" size={12} /> Image
        </button>
        <button
          type="button"
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-ink-muted hover:bg-surface-alt hover:text-ink"
          title="Insert formula (placeholder)"
        >
          <Icon name="sparkle" size={12} /> Formula
        </button>
        <span className="ml-auto text-[10px] text-ink-subtle">Markdown · LaTeX · Math</span>
      </div>
      <div
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        onInput={(e) => onChange((e.target as HTMLDivElement).innerHTML)}
        className={cn(
          "prose prose-sm max-w-none px-4 py-3 text-sm text-ink focus:outline-none",
          "before:text-ink-subtle empty:before:content-[attr(data-placeholder)]"
        )}
        data-placeholder={placeholder}
        style={{ minHeight }}
        dangerouslySetInnerHTML={{ __html: value }}
      />
    </div>
  );
}

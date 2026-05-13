"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/shell/PageHeader";
import { SearchBar } from "@/components/ui/SearchBar";
import { FilterPanel, type FilterDef } from "@/components/ui/FilterPanel";
import { Icon } from "@/components/ui/Icon";
import { StatusBadge, DifficultyBadge } from "@/components/ui/StatusBadge";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { QuestionCard } from "@/components/repository/QuestionCard";
import { Tabs } from "@/components/ui/Tabs";
import { EmptyState } from "@/components/ui/EmptyState";
import { Drawer } from "@/components/ui/Drawer";
import { QUESTIONS } from "@/mock/questions";
import {
  GRADES,
  QUESTION_TYPES,
  QUESTION_TYPE_LABEL,
  REVIEWERS,
  SUBJECTS
} from "@/mock/taxonomy";
import {
  reviewerOf,
  subjectOf
} from "@/services/contentService";
import { useDebounce } from "@/hooks/useDebounce";
import { timeAgo } from "@/lib/format";
import type { Question } from "@/types";
import { Card, CardBody } from "@/components/ui/Card";
import { QuestionPreview } from "@/components/forms/QuestionPreview";

const FILTERS: FilterDef[] = [
  {
    key: "subject",
    label: "Subject",
    options: SUBJECTS.map((s) => ({ value: s.id, label: s.name }))
  },
  {
    key: "grade",
    label: "Grade",
    options: GRADES.map((g) => ({ value: String(g), label: `Grade ${g}` }))
  },
  {
    key: "difficulty",
    label: "Difficulty",
    options: [
      { value: "easy", label: "Easy" },
      { value: "medium", label: "Medium" },
      { value: "hard", label: "Hard" }
    ]
  },
  {
    key: "type",
    label: "Type",
    options: QUESTION_TYPES.map((t) => ({
      value: t,
      label: QUESTION_TYPE_LABEL[t]
    }))
  },
  {
    key: "status",
    label: "Status",
    options: [
      { value: "draft", label: "Draft" },
      { value: "submitted", label: "Submitted" },
      { value: "in_review", label: "In Review" },
      { value: "approved", label: "Approved" },
      { value: "rejected", label: "Rejected" },
      { value: "archived", label: "Archived" }
    ]
  },
  {
    key: "reviewer",
    label: "Reviewer",
    options: REVIEWERS.map((r) => ({ value: r.id, label: r.name }))
  }
];

const TABS = [
  { value: "all", label: "All" },
  { value: "approved", label: "Approved" },
  { value: "in_review", label: "In Review" },
  { value: "draft", label: "Drafts" },
  { value: "rejected", label: "Rejected" }
];

export default function RepositoryPage() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 200);
  const [view, setView] = useState<"table" | "grid">("table");
  const [tab, setTab] = useState("all");
  const [filters, setFilters] = useState<Record<string, string[]>>({});
  const [selectedIds, setSelectedIds] = useState<(string | number)[]>([]);
  const [preview, setPreview] = useState<Question | null>(null);

  const filtered = useMemo(() => {
    let out = QUESTIONS;
    if (tab !== "all") out = out.filter((q) => q.status === tab);
    if (debouncedQuery) {
      const q = debouncedQuery.toLowerCase();
      out = out.filter(
        (x) =>
          x.title.toLowerCase().includes(q) ||
          x.stem.toLowerCase().includes(q) ||
          x.id.toLowerCase().includes(q) ||
          x.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    const sub = filters.subject ?? [];
    const grade = filters.grade ?? [];
    const diff = filters.difficulty ?? [];
    const type = filters.type ?? [];
    const status = filters.status ?? [];
    const rev = filters.reviewer ?? [];
    if (sub.length) out = out.filter((q) => sub.includes(q.subjectId));
    if (grade.length) out = out.filter((q) => grade.includes(String(q.grade)));
    if (diff.length) out = out.filter((q) => diff.includes(q.difficulty));
    if (type.length) out = out.filter((q) => type.includes(q.type));
    if (status.length) out = out.filter((q) => status.includes(q.status));
    if (rev.length)
      out = out.filter((q) => q.reviewerId && rev.includes(q.reviewerId));
    return out;
  }, [debouncedQuery, filters, tab]);

  const tabCounts = useMemo(() => {
    const map: Record<string, number> = { all: QUESTIONS.length };
    QUESTIONS.forEach((q) => {
      map[q.status] = (map[q.status] ?? 0) + 1;
    });
    return map;
  }, []);

  const columns: Column<Question>[] = [
    {
      key: "id",
      header: "ID",
      width: "100px",
      render: (q) => (
        <span className="font-mono text-xs text-ink-muted">{q.id}</span>
      )
    },
    {
      key: "title",
      header: "Item",
      render: (q) => {
        const sub = subjectOf(q);
        return (
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span
                className="rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase"
                style={{
                  background: (sub?.color ?? "#613AF5") + "1A",
                  color: sub?.color
                }}
              >
                {sub?.code}
              </span>
              <span className="text-xs text-ink-muted">
                G{q.grade} · {QUESTION_TYPE_LABEL[q.type]}
              </span>
            </div>
            <div className="mt-0.5 line-clamp-1 max-w-md text-sm font-medium text-ink">
              {q.title}
            </div>
            <div className="mt-0.5 flex flex-wrap gap-1">
              {q.tags.slice(0, 3).map((t) => (
                <span key={t} className="chip text-[10px]">#{t}</span>
              ))}
            </div>
          </div>
        );
      },
      sortable: true
    },
    {
      key: "difficulty",
      header: "Difficulty",
      sortable: true,
      render: (q) => <DifficultyBadge level={q.difficulty} />
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      render: (q) => <StatusBadge status={q.status} size="sm" />
    },
    {
      key: "reviewerId",
      header: "Reviewer",
      render: (q) => {
        const r = reviewerOf(q.reviewerId);
        if (!r) return <span className="text-xs text-ink-subtle">—</span>;
        return (
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-50 text-[10px] font-semibold text-primary">
              {r.avatar}
            </span>
            <span className="text-xs text-ink">{r.name.split(" ")[0]}</span>
          </div>
        );
      }
    },
    {
      key: "updatedAt",
      header: "Updated",
      sortable: true,
      render: (q) => (
        <span className="text-xs text-ink-muted">{timeAgo(q.updatedAt)}</span>
      )
    }
  ];

  return (
    <div>
      <PageHeader
        title="Content Bank"
        description="Central repository of curriculum-aligned questions. Filter, search and curate at scale."
        crumbs={[{ label: "Content" }, { label: "Content Bank" }]}
        actions={
          <>
            <button className="btn-outline btn-sm">
              <Icon name="upload" size={14} /> Import
            </button>
            <button className="btn-outline btn-sm">
              <Icon name="download" size={14} /> Export
            </button>
            <Link href="/content/create" className="btn-primary btn-sm">
              <Icon name="plus" size={14} /> New Item
            </Link>
          </>
        }
      />

      <Card className="mb-4">
        <CardBody className="space-y-3">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Search by item ID, title, stem or tag…"
              className="flex-1 lg:max-w-md"
            />
            <div className="flex items-center gap-2 lg:ml-auto">
              <Tabs
                tabs={TABS.map((t) => ({
                  ...t,
                  count: tabCounts[t.value] ?? 0
                }))}
                value={tab}
                onChange={setTab}
                variant="pill"
              />
              <div className="inline-flex rounded-lg border border-surface-border bg-white p-0.5">
                <button
                  type="button"
                  onClick={() => setView("table")}
                  className={
                    "inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs " +
                    (view === "table"
                      ? "bg-primary text-white"
                      : "text-ink-muted hover:bg-surface-alt")
                  }
                >
                  <Icon name="list" size={12} /> Table
                </button>
                <button
                  type="button"
                  onClick={() => setView("grid")}
                  className={
                    "inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs " +
                    (view === "grid"
                      ? "bg-primary text-white"
                      : "text-ink-muted hover:bg-surface-alt")
                  }
                >
                  <Icon name="grid" size={12} /> Grid
                </button>
              </div>
            </div>
          </div>
          <FilterPanel
            filters={FILTERS}
            values={filters}
            onChange={(key, vs) => setFilters((f) => ({ ...f, [key]: vs }))}
            onClear={() => setFilters({})}
          />
        </CardBody>
      </Card>

      {selectedIds.length > 0 && (
        <div className="mb-3 flex items-center justify-between rounded-xl border border-primary/30 bg-primary-50 px-4 py-2.5 text-sm">
          <div className="font-medium text-primary">
            {selectedIds.length} item{selectedIds.length === 1 ? "" : "s"} selected
          </div>
          <div className="flex gap-1.5">
            <button className="btn-outline btn-sm">
              <Icon name="copy" size={12} /> Duplicate
            </button>
            <button className="btn-outline btn-sm">
              <Icon name="stack" size={12} /> Add to Assessment
            </button>
            <button className="btn-outline btn-sm">
              <Icon name="trash" size={12} /> Archive
            </button>
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <Card>
          <EmptyState
            icon="library"
            title="No items match your filters"
            description="Try clearing some filters or adjusting your search query."
          />
        </Card>
      ) : view === "table" ? (
        <DataTable
          columns={columns}
          rows={filtered}
          selectable
          onSelectionChange={setSelectedIds}
          pageSize={12}
          rowAction={(q) => (
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPreview(q)}
                className="rounded p-1.5 text-ink-muted hover:bg-surface-alt hover:text-primary"
                aria-label="Preview"
              >
                <Icon name="eye" size={14} />
              </button>
              <button
                className="rounded p-1.5 text-ink-muted hover:bg-surface-alt"
                aria-label="More"
              >
                <Icon name="more" size={14} />
              </button>
            </div>
          )}
        />
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.slice(0, 24).map((q) => (
            <QuestionCard
              key={q.id}
              q={q}
              onPreview={(q) => setPreview(q)}
            />
          ))}
        </div>
      )}

      <Drawer
        open={!!preview}
        onClose={() => setPreview(null)}
        side="right"
        width="w-[520px]"
        title={preview?.title ?? "Preview"}
        description={preview?.id}
        footer={
          <>
            <button className="btn-outline btn-sm" onClick={() => setPreview(null)}>
              Close
            </button>
            <Link href="/content/review" className="btn-primary btn-sm">
              Open in Review
            </Link>
          </>
        }
      >
        {preview && (
          <QuestionPreview
            title={preview.title}
            stemHtml={`<p>${preview.stem}</p>`}
            options={preview.options ?? []}
            explanation={preview.explanation}
            itemId={preview.id}
            metadata={{
              subjectId: preview.subjectId,
              themeId: preview.themeId,
              chapterId: preview.chapterId,
              topicId: preview.topicId,
              loId: preview.loId,
              grade: preview.grade,
              board: preview.board,
              textbook: preview.textbook,
              type: preview.type,
              difficulty: preview.difficulty,
              cognitive: preview.cognitive,
              marks: preview.marks,
              estTimeMin: preview.estTimeMin
            }}
          />
        )}
      </Drawer>
    </div>
  );
}

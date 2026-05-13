"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/shell/PageHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { SearchBar } from "@/components/ui/SearchBar";
import { Tabs } from "@/components/ui/Tabs";
import { Icon } from "@/components/ui/Icon";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { EmptyState } from "@/components/ui/EmptyState";
import { toast } from "@/components/ui/Toast";
import {
  BOARDS,
  CHAPTERS,
  COGNITIVE_LEVELS,
  GRADES,
  LOS,
  QUESTION_TYPES,
  QUESTION_TYPE_LABEL,
  SUBJECTS,
  THEMES,
  TOPICS
} from "@/mock/taxonomy";

type MasterRow = { id: string; primary: string; secondary?: string; meta?: string };

const MASTERS = [
  { key: "subjects", label: "Subjects" },
  { key: "boards", label: "Boards" },
  { key: "grades", label: "Grades" },
  { key: "themes", label: "Themes" },
  { key: "chapters", label: "Chapters" },
  { key: "topics", label: "Topics" },
  { key: "los", label: "Learning Outcomes" },
  { key: "types", label: "Question Types" },
  { key: "cognitive", label: "Cognitive Levels" },
  { key: "difficulty", label: "Difficulty Levels" }
];

export default function ThemesPage() {
  const [tab, setTab] = useState("subjects");
  const [query, setQuery] = useState("");

  const data: MasterRow[] = useMemo<MasterRow[]>(() => {
    switch (tab) {
      case "subjects":
        return SUBJECTS.map<MasterRow>((s) => ({
          id: s.id,
          primary: s.name,
          secondary: s.code,
          meta: s.description
        }));
      case "boards":
        return BOARDS.map<MasterRow>((b) => ({ id: b, primary: b }));
      case "grades":
        return GRADES.map<MasterRow>((g) => ({
          id: String(g),
          primary: `Grade ${g}`
        }));
      case "themes":
        return THEMES.map<MasterRow>((t) => {
          const sub = SUBJECTS.find((s) => s.id === t.subjectId);
          return {
            id: t.id,
            primary: t.name,
            secondary: sub?.name
          };
        });
      case "chapters":
        return CHAPTERS.map<MasterRow>((c) => {
          const th = THEMES.find((t) => t.id === c.themeId);
          return {
            id: c.id,
            primary: c.name,
            secondary: th?.name,
            meta: `Grade ${c.grade}`
          };
        });
      case "topics":
        return TOPICS.map<MasterRow>((tp) => {
          const ch = CHAPTERS.find((c) => c.id === tp.chapterId);
          return {
            id: tp.id,
            primary: tp.name,
            secondary: ch?.name
          };
        });
      case "los":
        return LOS.map<MasterRow>((l) => ({
          id: l.id,
          primary: l.code,
          secondary: l.description
        }));
      case "types":
        return QUESTION_TYPES.map<MasterRow>((t) => ({
          id: t,
          primary: QUESTION_TYPE_LABEL[t],
          secondary: t
        }));
      case "cognitive":
        return COGNITIVE_LEVELS.map<MasterRow>((c) => ({ id: c, primary: c }));
      case "difficulty":
        return [
          { id: "easy", primary: "Easy" },
          { id: "medium", primary: "Medium" },
          { id: "hard", primary: "Hard" }
        ];
      default:
        return [];
    }
  }, [tab]).filter((r) =>
    query
      ? `${r.primary} ${r.secondary ?? ""} ${r.meta ?? ""}`
          .toLowerCase()
          .includes(query.toLowerCase())
      : true
  );

  const columns: Column<MasterRow>[] = [
    {
      key: "primary",
      header: "Name",
      sortable: true,
      render: (r) => (
        <div className="font-medium text-ink">{r.primary}</div>
      )
    },
    {
      key: "secondary",
      header: "Detail",
      render: (r) =>
        r.secondary ? (
          <span className="text-sm text-ink-muted">{r.secondary}</span>
        ) : (
          <span className="text-xs text-ink-subtle">—</span>
        )
    },
    {
      key: "meta",
      header: "Meta",
      render: (r) =>
        r.meta ? <span className="chip">{r.meta}</span> : <span className="text-xs text-ink-subtle">—</span>
    }
  ];

  return (
    <div>
      <PageHeader
        title="Themes & Master Data"
        description="Govern the reusable taxonomy that powers the entire curriculum — subjects, hierarchy levels, question types and cognitive frameworks."
        crumbs={[{ label: "Curriculum" }, { label: "Themes & Masters" }]}
        actions={
          <>
            <button className="btn-outline btn-sm">
              <Icon name="upload" size={14} /> Import CSV
            </button>
            <button className="btn-outline btn-sm">
              <Icon name="download" size={14} /> Export
            </button>
            <button
              className="btn-primary btn-sm"
              onClick={() =>
                toast({
                  tone: "info",
                  title: "Add Master Record",
                  description: "Master data CRUD flow opens here."
                })
              }
            >
              <Icon name="plus" size={14} /> New Record
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[260px_1fr]">
        <Card className="h-fit">
          <CardHeader title="Masters" description="Choose a taxonomy" />
          <CardBody className="p-2">
            <nav className="flex flex-col gap-0.5">
              {MASTERS.map((m) => {
                const active = tab === m.key;
                return (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => setTab(m.key)}
                    className={
                      "flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium " +
                      (active
                        ? "bg-primary-50 text-primary"
                        : "text-ink-muted hover:bg-surface-alt")
                    }
                  >
                    <span>{m.label}</span>
                    <span
                      className={
                        "rounded-full px-1.5 py-0.5 text-[10px] font-semibold " +
                        (active
                          ? "bg-primary text-white"
                          : "bg-surface-alt text-ink-muted")
                      }
                    >
                      {(() => {
                        switch (m.key) {
                          case "subjects":
                            return SUBJECTS.length;
                          case "boards":
                            return BOARDS.length;
                          case "grades":
                            return GRADES.length;
                          case "themes":
                            return THEMES.length;
                          case "chapters":
                            return CHAPTERS.length;
                          case "topics":
                            return TOPICS.length;
                          case "los":
                            return LOS.length;
                          case "types":
                            return QUESTION_TYPES.length;
                          case "cognitive":
                            return COGNITIVE_LEVELS.length;
                          case "difficulty":
                            return 3;
                        }
                      })()}
                    </span>
                  </button>
                );
              })}
            </nav>
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            title={MASTERS.find((m) => m.key === tab)?.label ?? "Masters"}
            description="Manage records, search, and govern hierarchy."
            action={
              <div className="flex items-center gap-2">
                <SearchBar
                  value={query}
                  onChange={setQuery}
                  placeholder="Search records…"
                  className="w-64"
                />
              </div>
            }
          />
          <CardBody className="p-0">
            {data.length === 0 ? (
              <EmptyState
                icon="tag"
                title="No records match this filter"
                description="Try clearing your search or pick another taxonomy."
              />
            ) : (
              <DataTable
                columns={columns}
                rows={data}
                pageSize={10}
                rowAction={(r) => (
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() =>
                        toast({
                          tone: "info",
                          title: "Edit record",
                          description: `${r.primary} would open in an edit drawer.`
                        })
                      }
                      className="rounded p-1.5 text-ink-muted hover:bg-surface-alt hover:text-primary"
                      aria-label="Edit"
                    >
                      <Icon name="edit" size={14} />
                    </button>
                    <button
                      className="rounded p-1.5 text-ink-muted hover:bg-surface-alt hover:text-danger"
                      aria-label="Archive"
                    >
                      <Icon name="trash" size={14} />
                    </button>
                  </div>
                )}
              />
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

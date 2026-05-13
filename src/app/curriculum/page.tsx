"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/shell/PageHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { SearchBar } from "@/components/ui/SearchBar";
import { Tabs } from "@/components/ui/Tabs";
import { Icon } from "@/components/ui/Icon";
import { CurriculumTree } from "@/components/curriculum/CurriculumTree";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { QUESTIONS } from "@/mock/questions";
import {
  CHAPTERS,
  LOS,
  SUBJECTS,
  THEMES,
  TOPICS
} from "@/mock/taxonomy";

type Row = {
  id: string;
  subject: string;
  theme: string;
  chapter: string;
  topic: string;
  loCode: string;
  loText: string;
  grade: number;
  itemCount: number;
};

const TAB_OPTIONS = [
  { value: "tree", label: "Tree View" },
  { value: "table", label: "Table View" },
  { value: "relationship", label: "Relationship View" }
];

export default function CurriculumPage() {
  const [tab, setTab] = useState("tree");
  const [query, setQuery] = useState("");

  const rows: Row[] = useMemo(() => {
    return LOS.map((l) => {
      const topic = TOPICS.find((t) => t.id === l.topicId)!;
      const chapter = CHAPTERS.find((c) => c.id === topic.chapterId)!;
      const theme = THEMES.find((t) => t.id === chapter.themeId)!;
      const subject = SUBJECTS.find((s) => s.id === theme.subjectId)!;
      return {
        id: l.id,
        subject: subject.name,
        theme: theme.name,
        chapter: chapter.name,
        topic: topic.name,
        loCode: l.code,
        loText: l.description,
        grade: chapter.grade,
        itemCount: QUESTIONS.filter((q) => q.loId === l.id).length
      };
    }).filter((r) =>
      query
        ? `${r.subject} ${r.theme} ${r.chapter} ${r.topic} ${r.loCode} ${r.loText}`
            .toLowerCase()
            .includes(query.toLowerCase())
        : true
    );
  }, [query]);

  const columns: Column<Row>[] = [
    {
      key: "loCode",
      header: "LO Code",
      width: "120px",
      sortable: true,
      render: (r) => (
        <span className="rounded-md bg-surface-alt px-2 py-0.5 font-mono text-[11px] text-ink">
          {r.loCode}
        </span>
      )
    },
    { key: "loText", header: "Learning Outcome", sortable: true },
    { key: "subject", header: "Subject", sortable: true },
    { key: "chapter", header: "Chapter" },
    { key: "topic", header: "Topic" },
    {
      key: "grade",
      header: "Grade",
      render: (r) => (
        <span className="chip">G{r.grade}</span>
      )
    },
    {
      key: "itemCount",
      header: "Items",
      sortable: true,
      render: (r) => (
        <span
          className={
            r.itemCount === 0
              ? "rounded-full bg-danger-soft px-2 py-0.5 text-[10px] font-semibold text-danger"
              : "rounded-full bg-primary-50 px-2 py-0.5 text-[10px] font-semibold text-primary"
          }
        >
          {r.itemCount}
        </span>
      )
    }
  ];

  // Relationship view = subject -> chapter pivot showing item counts.
  const pivot = useMemo(() => {
    return SUBJECTS.map((s) => {
      const chapters = CHAPTERS.filter((c) => {
        const theme = THEMES.find((t) => t.id === c.themeId);
        return theme?.subjectId === s.id;
      });
      return {
        subject: s,
        chapters: chapters.map((c) => ({
          chapter: c,
          count: QUESTIONS.filter((q) => q.chapterId === c.id).length
        }))
      };
    });
  }, []);

  return (
    <div>
      <PageHeader
        title="Curriculum Mapping"
        description="Explore the curriculum hierarchy, audit coverage and locate gaps across subjects, chapters, topics and learning outcomes."
        crumbs={[{ label: "Curriculum" }, { label: "Curriculum Map" }]}
        actions={
          <>
            <button className="btn-outline btn-sm">
              <Icon name="upload" size={14} /> Import
            </button>
            <button className="btn-primary btn-sm">
              <Icon name="plus" size={14} /> Add Mapping
            </button>
          </>
        }
      />

      <Card className="mb-4">
        <CardBody className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search LOs, topics, chapters…"
            className="lg:max-w-md"
          />
          <div className="lg:ml-auto">
            <Tabs tabs={TAB_OPTIONS} value={tab} onChange={setTab} variant="pill" />
          </div>
        </CardBody>
      </Card>

      {tab === "tree" && (
        <Card>
          <CardHeader
            title="Hierarchy"
            description="Subject → Theme → Chapter → Topic → Learning Outcome"
            action={
              <span className="chip">
                <Icon name="tree" size={12} /> {LOS.length} LOs
              </span>
            }
          />
          <CardBody className="p-0">
            <CurriculumTree query={query} />
          </CardBody>
        </Card>
      )}

      {tab === "table" && <DataTable columns={columns} rows={rows} pageSize={15} />}

      {tab === "relationship" && (
        <Card>
          <CardHeader
            title="Subject ↔ Chapter coverage"
            description="How items are distributed across the curriculum."
          />
          <CardBody>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {pivot.map(({ subject, chapters }) => (
                <div
                  key={subject.id}
                  className="rounded-xl border border-surface-border bg-white p-4"
                >
                  <div className="mb-3 flex items-center gap-2">
                    <span
                      className="h-7 w-1 rounded-full"
                      style={{ background: subject.color }}
                    />
                    <div>
                      <div className="text-sm font-semibold text-ink">
                        {subject.name}
                      </div>
                      <div className="text-[10px] text-ink-muted">
                        {chapters.length} chapters · {" "}
                        {chapters.reduce((n, c) => n + c.count, 0)} items
                      </div>
                    </div>
                  </div>
                  <ul className="space-y-1.5">
                    {chapters.map(({ chapter, count }) => {
                      const max = Math.max(...chapters.map((c) => c.count), 1);
                      return (
                        <li key={chapter.id} className="text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-ink">{chapter.name}</span>
                            <span className="text-ink-muted">
                              {count} · G{chapter.grade}
                            </span>
                          </div>
                          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-alt">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${Math.max(6, (count / max) * 100)}%`,
                                background: subject.color
                              }}
                            />
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
}

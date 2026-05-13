"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/shell/PageHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { StatusBadge, DifficultyBadge } from "@/components/ui/StatusBadge";
import { Tabs } from "@/components/ui/Tabs";
import { Tooltip } from "@/components/ui/Tooltip";
import { QuestionPreview } from "@/components/forms/QuestionPreview";
import { ReviewTimeline } from "@/components/workflow/ReviewTimeline";
import { QUESTIONS, REVIEW_COMMENTS } from "@/mock/questions";
import { contentService, reviewerOf, subjectOf } from "@/services/contentService";
import { formatDateTime, timeAgo } from "@/lib/format";
import { toast } from "@/components/ui/Toast";
import type { Question } from "@/types";
import { cn } from "@/lib/cn";

export default function ReviewPage() {
  const queue = useMemo(
    () =>
      QUESTIONS.filter(
        (q) =>
          q.status === "submitted" ||
          q.status === "in_review" ||
          q.status === "rejected" ||
          q.status === "approved"
      ).sort((a, b) => +new Date(a.updatedAt) - +new Date(b.updatedAt)),
    []
  );
  const [tab, setTab] = useState("in_review");
  const [activeId, setActiveId] = useState(
    queue.find((q) => q.status === "in_review")?.id ?? queue[0]?.id ?? ""
  );
  const [newComment, setNewComment] = useState("");

  const filtered = queue.filter((q) => (tab === "all" ? true : q.status === tab));
  const active = QUESTIONS.find((q) => q.id === activeId);
  const activeComments = active
    ? REVIEW_COMMENTS.filter((c) => c.questionId === active.id)
    : [];
  const events = active ? contentService.listReviewEvents(active.id) : [];

  const TABS = [
    {
      value: "in_review",
      label: "In Review",
      count: queue.filter((q) => q.status === "in_review").length
    },
    {
      value: "submitted",
      label: "Submitted",
      count: queue.filter((q) => q.status === "submitted").length
    },
    {
      value: "approved",
      label: "Approved",
      count: queue.filter((q) => q.status === "approved").length
    },
    {
      value: "rejected",
      label: "Rejected",
      count: queue.filter((q) => q.status === "rejected").length
    },
    { value: "all", label: "All", count: queue.length }
  ];

  return (
    <div>
      <PageHeader
        title="Review Workflow"
        description="Triage, annotate and progress items through the approval pipeline."
        crumbs={[{ label: "Content" }, { label: "Review Workflow" }]}
        actions={
          <>
            <button className="btn-outline btn-sm">
              <Icon name="users" size={14} /> Assign
            </button>
            <button className="btn-primary btn-sm">
              <Icon name="check" size={14} /> Bulk Approve
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[340px_1fr_340px]">
        {/* QUEUE */}
        <Card className="h-fit">
          <CardHeader title="Queue" description={`${filtered.length} items`} />
          <div className="px-3 pb-2">
            <Tabs tabs={TABS} value={tab} onChange={setTab} variant="pill" />
          </div>
          <div className="max-h-[640px] overflow-y-auto">
            {filtered.map((q) => {
              const subject = subjectOf(q);
              const reviewer = reviewerOf(q.reviewerId);
              const isActive = q.id === activeId;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setActiveId(q.id)}
                  className={cn(
                    "flex w-full items-start gap-3 border-l-2 px-4 py-3 text-left transition-colors",
                    isActive
                      ? "border-primary bg-primary-50"
                      : "border-transparent hover:bg-surface-alt"
                  )}
                >
                  <span
                    className="mt-1 h-6 w-1 shrink-0 rounded-full"
                    style={{ background: subject?.color ?? "#613AF5" }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-[11px] text-ink-muted">
                      <span className="font-mono font-semibold text-ink">
                        {q.id}
                      </span>
                      <DifficultyBadge level={q.difficulty} />
                    </div>
                    <div className="mt-0.5 line-clamp-2 text-xs font-medium text-ink">
                      {q.title}
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <StatusBadge status={q.status} size="sm" />
                      <span className="text-[10px] text-ink-subtle">
                        {timeAgo(q.updatedAt)}
                      </span>
                    </div>
                    {reviewer && (
                      <div className="mt-1 flex items-center gap-1.5 text-[10px] text-ink-muted">
                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-primary-50 text-[9px] font-semibold text-primary">
                          {reviewer.avatar}
                        </span>
                        {reviewer.name}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </Card>

        {/* PREVIEW */}
        <div className="space-y-4">
          {active ? (
            <>
              <Card>
                <CardHeader
                  title={
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-ink-muted">
                        {active.id}
                      </span>
                      <StatusBadge status={active.status} size="sm" withIcon />
                    </span>
                  }
                  description={active.title}
                  action={
                    <div className="flex items-center gap-1.5">
                      <Tooltip label="Compare versions">
                        <button className="rounded-md p-1.5 text-ink-muted hover:bg-surface-alt">
                          <Icon name="history" size={14} />
                        </button>
                      </Tooltip>
                      <Tooltip label="Annotate inline">
                        <button className="rounded-md p-1.5 text-ink-muted hover:bg-surface-alt">
                          <Icon name="edit" size={14} />
                        </button>
                      </Tooltip>
                      <Tooltip label="Reassign">
                        <button className="rounded-md p-1.5 text-ink-muted hover:bg-surface-alt">
                          <Icon name="users" size={14} />
                        </button>
                      </Tooltip>
                    </div>
                  }
                />
                <CardBody>
                  <QuestionPreview
                    title={active.title}
                    stemHtml={`<p>${active.stem}</p>`}
                    options={active.options ?? []}
                    explanation={active.explanation}
                    itemId={active.id}
                    metadata={{
                      subjectId: active.subjectId,
                      themeId: active.themeId,
                      chapterId: active.chapterId,
                      topicId: active.topicId,
                      loId: active.loId,
                      grade: active.grade,
                      board: active.board,
                      textbook: active.textbook,
                      type: active.type,
                      difficulty: active.difficulty,
                      cognitive: active.cognitive,
                      marks: active.marks,
                      estTimeMin: active.estTimeMin
                    }}
                  />
                </CardBody>
              </Card>

              <Card>
                <CardHeader title="Reviewer Decision" />
                <CardBody className="space-y-3">
                  <textarea
                    className="form-textarea"
                    placeholder="Add a reviewer note (visible to the author)…"
                  />
                  <div className="flex flex-wrap justify-end gap-2">
                    <button
                      className="btn-outline btn-sm"
                      onClick={() =>
                        toast({
                          tone: "info",
                          title: "Returned for revision",
                          description: `Author has been notified about ${active.id}.`
                        })
                      }
                    >
                      <Icon name="history" size={14} /> Send back
                    </button>
                    <button
                      className="btn-danger btn-sm"
                      onClick={() =>
                        toast({
                          tone: "danger",
                          title: "Item rejected",
                          description: `${active.id} marked as rejected.`
                        })
                      }
                    >
                      <Icon name="x" size={14} /> Reject
                    </button>
                    <button
                      className="btn-primary btn-sm"
                      onClick={() =>
                        toast({
                          tone: "success",
                          title: "Approved",
                          description: `${active.id} added to the approved bank.`
                        })
                      }
                    >
                      <Icon name="check" size={14} /> Approve
                    </button>
                  </div>
                </CardBody>
              </Card>
            </>
          ) : (
            <Card>
              <CardBody>No item selected.</CardBody>
            </Card>
          )}
        </div>

        {/* RIGHT — comments + timeline */}
        <aside className="space-y-4">
          <Card>
            <CardHeader title="Discussion" description={`${activeComments.length} comments`} />
            <CardBody className="space-y-3">
              <div className="max-h-72 space-y-3 overflow-y-auto">
                {activeComments.length === 0 && (
                  <div className="text-xs text-ink-muted">
                    No comments yet. Start the conversation below.
                  </div>
                )}
                {activeComments.map((c) => {
                  const author = reviewerOf(c.authorId);
                  return (
                    <div key={c.id} className="rounded-lg bg-surface-alt p-3">
                      <div className="flex items-center justify-between text-[10px] text-ink-subtle">
                        <div className="flex items-center gap-2">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary-50 text-[9px] font-semibold text-primary">
                            {author?.avatar}
                          </span>
                          <span className="font-semibold text-ink">
                            {author?.name}
                          </span>
                        </div>
                        <span>{formatDateTime(c.createdAt)}</span>
                      </div>
                      <p className="mt-1.5 text-xs text-ink">{c.text}</p>
                      {c.resolved && (
                        <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-success-soft px-2 py-0.5 text-[10px] font-semibold text-success">
                          <Icon name="check" size={10} /> Resolved
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="space-y-2 border-t border-surface-border pt-3">
                <textarea
                  className="form-textarea"
                  rows={3}
                  placeholder="Write a comment, @mention a teammate…"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                />
                <div className="flex justify-end">
                  <button
                    className="btn-primary btn-sm"
                    onClick={() => {
                      if (!newComment) return;
                      toast({
                        tone: "success",
                        title: "Comment posted",
                        description: "Your note has been added to the thread."
                      });
                      setNewComment("");
                    }}
                  >
                    <Icon name="send" size={12} /> Comment
                  </button>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader
              title="Activity Timeline"
              description="Audit-grade history"
            />
            <CardBody>
              <ReviewTimeline events={events} />
            </CardBody>
          </Card>
        </aside>
      </div>
    </div>
  );
}

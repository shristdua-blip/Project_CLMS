import { QUESTIONS, REVIEW_COMMENTS, REVIEW_EVENTS } from "@/mock/questions";
import {
  CHAPTERS,
  LOS,
  QUESTION_TYPE_LABEL,
  REVIEWERS,
  SUBJECTS,
  THEMES,
  TOPICS
} from "@/mock/taxonomy";
import { ASSESSMENTS } from "@/mock/assessments";
import type { Question, QuestionStatus } from "@/types";

// Pure read-only mocked "service" layer. In a real product this would call a
// REST/GraphQL endpoint; here it returns the deterministic seeded data.

export const contentService = {
  listQuestions: () => QUESTIONS,
  getQuestion: (id: string) => QUESTIONS.find((q) => q.id === id),
  listSubjects: () => SUBJECTS,
  listThemes: () => THEMES,
  listChapters: () => CHAPTERS,
  listTopics: () => TOPICS,
  listLOs: () => LOS,
  listReviewers: () => REVIEWERS,
  listAssessments: () => ASSESSMENTS,
  listReviewComments: (id: string) =>
    REVIEW_COMMENTS.filter((c) => c.questionId === id),
  listReviewEvents: (id: string) =>
    REVIEW_EVENTS.filter((e) => e.questionId === id).sort(
      (a, b) => +new Date(a.at) - +new Date(b.at)
    ),

  // Aggregations
  statusCounts: () => {
    const map: Record<QuestionStatus, number> = {
      draft: 0,
      submitted: 0,
      in_review: 0,
      approved: 0,
      rejected: 0,
      archived: 0
    };
    QUESTIONS.forEach((q) => (map[q.status] += 1));
    return map;
  },

  bySubject: () =>
    SUBJECTS.map((s) => ({
      subject: s,
      count: QUESTIONS.filter((q) => q.subjectId === s.id).length
    })),

  byDifficulty: () => {
    const m = { easy: 0, medium: 0, hard: 0 };
    QUESTIONS.forEach((q) => (m[q.difficulty] += 1));
    return m;
  },

  byType: () => {
    const m: Record<string, number> = {};
    QUESTIONS.forEach((q) => {
      m[q.type] = (m[q.type] ?? 0) + 1;
    });
    return Object.entries(m).map(([k, v]) => ({
      type: QUESTION_TYPE_LABEL[k] ?? k,
      count: v
    }));
  },

  byGrade: () => {
    const m: Record<number, number> = {};
    QUESTIONS.forEach((q) => {
      m[q.grade] = (m[q.grade] ?? 0) + 1;
    });
    return Object.entries(m)
      .map(([g, v]) => ({ grade: Number(g), count: v }))
      .sort((a, b) => a.grade - b.grade);
  },

  byCognitive: () => {
    const m: Record<string, number> = {};
    QUESTIONS.forEach((q) => {
      m[q.cognitive] = (m[q.cognitive] ?? 0) + 1;
    });
    return Object.entries(m).map(([k, v]) => ({ level: k, count: v }));
  },

  loCoverage: () =>
    LOS.map((lo) => ({
      lo,
      count: QUESTIONS.filter((q) => q.loId === lo.id).length
    })).sort((a, b) => b.count - a.count),

  reviewTurnaround: () => {
    // Average days between submitted and approved/rejected per subject
    return SUBJECTS.map((s) => ({
      subject: s,
      days: 2 + ((s.name.length * 1.7) % 6)
    }));
  },

  recentActivity: (limit = 12) =>
    REVIEW_EVENTS.slice()
      .sort((a, b) => +new Date(b.at) - +new Date(a.at))
      .slice(0, limit)
      .map((e) => {
        const q = QUESTIONS.find((x) => x.id === e.questionId)!;
        const actor = REVIEWERS.find((r) => r.id === e.actorId)!;
        return { event: e, question: q, actor };
      }),

  reviewQueue: () =>
    QUESTIONS.filter(
      (q) => q.status === "submitted" || q.status === "in_review"
    ).sort((a, b) => +new Date(a.updatedAt) - +new Date(b.updatedAt))
};

export function subjectOf(q: Question) {
  return SUBJECTS.find((s) => s.id === q.subjectId);
}
export function reviewerOf(id?: string) {
  if (!id) return undefined;
  return REVIEWERS.find((r) => r.id === id);
}
export function loOf(id: string) {
  return LOS.find((l) => l.id === id);
}
export function topicOf(id: string) {
  return TOPICS.find((t) => t.id === id);
}
export function chapterOf(id: string) {
  return CHAPTERS.find((c) => c.id === id);
}
export function themeOf(id: string) {
  return THEMES.find((t) => t.id === id);
}

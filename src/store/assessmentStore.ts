"use client";

import { create } from "zustand";

export type BuilderSection = {
  id: string;
  name: string;
  questionIds: string[];
};

type AssessmentBuilderState = {
  name: string;
  type: "Practice" | "Unit Test" | "Mock" | "Homework" | "Adaptive";
  grade: number;
  subjectId: string;
  sections: BuilderSection[];
  setMeta: (patch: Partial<Pick<AssessmentBuilderState, "name" | "type" | "grade" | "subjectId">>) => void;
  addSection: (name?: string) => void;
  renameSection: (id: string, name: string) => void;
  removeSection: (id: string) => void;
  addQuestion: (sectionId: string, qid: string) => void;
  removeQuestion: (sectionId: string, qid: string) => void;
  moveQuestion: (
    fromSection: string,
    toSection: string,
    qid: string,
    toIndex?: number
  ) => void;
  reset: () => void;
};

let counter = 1;

export const useAssessmentBuilder = create<AssessmentBuilderState>((set) => ({
  name: "Untitled Assessment",
  type: "Unit Test",
  grade: 9,
  subjectId: "sub-math",
  sections: [{ id: "sec-1", name: "Section A", questionIds: [] }],
  setMeta: (patch) => set((s) => ({ ...s, ...patch })),
  addSection: (name) =>
    set((s) => ({
      sections: [
        ...s.sections,
        {
          id: `sec-${++counter}-${Date.now()}`,
          name: name ?? `Section ${String.fromCharCode(65 + s.sections.length)}`,
          questionIds: []
        }
      ]
    })),
  renameSection: (id, name) =>
    set((s) => ({
      sections: s.sections.map((sec) =>
        sec.id === id ? { ...sec, name } : sec
      )
    })),
  removeSection: (id) =>
    set((s) => ({ sections: s.sections.filter((sec) => sec.id !== id) })),
  addQuestion: (sectionId, qid) =>
    set((s) => ({
      sections: s.sections.map((sec) =>
        sec.id === sectionId && !sec.questionIds.includes(qid)
          ? { ...sec, questionIds: [...sec.questionIds, qid] }
          : sec
      )
    })),
  removeQuestion: (sectionId, qid) =>
    set((s) => ({
      sections: s.sections.map((sec) =>
        sec.id === sectionId
          ? { ...sec, questionIds: sec.questionIds.filter((q) => q !== qid) }
          : sec
      )
    })),
  moveQuestion: (fromSection, toSection, qid, toIndex) =>
    set((s) => {
      const sections = s.sections.map((sec) => ({ ...sec, questionIds: [...sec.questionIds] }));
      const from = sections.find((sec) => sec.id === fromSection);
      const to = sections.find((sec) => sec.id === toSection);
      if (!from || !to) return s;
      from.questionIds = from.questionIds.filter((q) => q !== qid);
      const idx = toIndex ?? to.questionIds.length;
      to.questionIds.splice(idx, 0, qid);
      return { sections };
    }),
  reset: () =>
    set({
      name: "Untitled Assessment",
      type: "Unit Test",
      grade: 9,
      subjectId: "sub-math",
      sections: [{ id: "sec-1", name: "Section A", questionIds: [] }]
    })
}));

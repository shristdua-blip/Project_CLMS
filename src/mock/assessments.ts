import type { Assessment } from "@/types";
import { QUESTIONS } from "./questions";

function pickIds(filter: (q: (typeof QUESTIONS)[number]) => boolean, n: number) {
  return QUESTIONS.filter(filter)
    .slice(0, n)
    .map((q) => q.id);
}

export const ASSESSMENTS: Assessment[] = [
  {
    id: "asmt-1",
    name: "Grade 9 Mathematics — Unit Test 2",
    type: "Unit Test",
    subjectId: "sub-math",
    grade: 9,
    createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
    sections: [
      {
        id: "s1",
        name: "Section A · Objective",
        instructions: "Each question carries 1 mark.",
        questionIds: pickIds(
          (q) => q.subjectId === "sub-math" && q.type === "MCQ",
          6
        )
      },
      {
        id: "s2",
        name: "Section B · Short Answer",
        instructions: "Each question carries 3 marks.",
        questionIds: pickIds(
          (q) => q.subjectId === "sub-math" && q.type === "Short",
          4
        )
      },
      {
        id: "s3",
        name: "Section C · Long Answer",
        instructions: "Each question carries 5 marks.",
        questionIds: pickIds(
          (q) => q.subjectId === "sub-math" && q.type === "Long",
          2
        )
      }
    ]
  },
  {
    id: "asmt-2",
    name: "Grade 10 Science — Mock Pre-Board",
    type: "Mock",
    subjectId: "sub-sci",
    grade: 10,
    createdAt: new Date(Date.now() - 86400000 * 12).toISOString(),
    sections: [
      {
        id: "s1",
        name: "Section A · MCQ",
        questionIds: pickIds(
          (q) => q.subjectId === "sub-sci" && q.type === "MCQ",
          10
        )
      },
      {
        id: "s2",
        name: "Section B · Reasoning",
        questionIds: pickIds(
          (q) => q.subjectId === "sub-sci" && q.type !== "MCQ",
          6
        )
      }
    ]
  },
  {
    id: "asmt-3",
    name: "Grade 7 English — Weekly Practice",
    type: "Practice",
    subjectId: "sub-eng",
    grade: 7,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    sections: [
      {
        id: "s1",
        name: "Reading & Grammar",
        questionIds: pickIds((q) => q.subjectId === "sub-eng", 8)
      }
    ]
  }
];

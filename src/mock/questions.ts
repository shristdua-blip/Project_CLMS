import type {
  CognitiveLevel,
  Difficulty,
  Question,
  QuestionStatus,
  QuestionType,
  ReviewComment,
  ReviewEvent
} from "@/types";
import {
  BOARDS,
  CHAPTERS,
  COGNITIVE_LEVELS,
  LOS,
  REVIEWERS,
  TOPICS
} from "./taxonomy";

// Deterministic PRNG so the dashboard, repository and review pages all see
// the same dataset across re-renders and SSR/CSR hydration.
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(20260513);
const pick = <T,>(arr: T[]) => arr[Math.floor(rand() * arr.length)];

const STATUSES: QuestionStatus[] = [
  "draft",
  "submitted",
  "in_review",
  "approved",
  "approved",
  "approved",
  "rejected",
  "archived"
];

const TYPES: QuestionType[] = [
  "MCQ",
  "MCQ",
  "MCQ",
  "FillBlank",
  "TrueFalse",
  "Match",
  "Short",
  "Long"
];

const DIFFICULTIES: Difficulty[] = ["easy", "medium", "hard"];

const STEM_TEMPLATES: Record<string, string[]> = {
  "lo-1": [
    "Identify the digit at the ten-thousands place in 38,29,471.",
    "Round 7,84,936 to the nearest thousand."
  ],
  "lo-2": [
    "Which of the following numbers is divisible by both 3 and 9: 1,287; 4,392; 8,001; 6,547?",
    "A six-digit number 5A,287B is divisible by 9. Determine possible values of A and B."
  ],
  "lo-3": [
    "Add 2 3/4 and 1 5/6, expressing the answer as a mixed fraction.",
    "Subtract 3/8 from 5/6 and simplify."
  ],
  "lo-4": [
    "Convert 0.625 into a fraction in its simplest form.",
    "Express 7/20 as a decimal."
  ],
  "lo-5": [
    "Solve for x: 3(x − 4) + 5 = 2x + 11.",
    "If 4x − 7 = 2x + 9, find x."
  ],
  "lo-6": [
    "Determine the nature of roots of 2x² − 4x + 5 = 0.",
    "For what value of k does x² + kx + 9 = 0 have equal roots?"
  ],
  "lo-7": [
    "In ΔABC and ΔPQR, AB = PQ, AC = PR and ∠A = ∠P. Which congruence rule applies?",
    "If two triangles have all sides equal, which criterion proves they are congruent?"
  ],
  "lo-8": [
    "From an external point P, two tangents PA and PB are drawn to a circle. If ∠APB = 60°, find ∠AOB.",
    "Prove that the lengths of tangents drawn from an external point to a circle are equal."
  ],
  "lo-9": [
    "Compute the median of: 12, 14, 19, 22, 25, 27, 29, 31.",
    "Find the mode of the data: 4, 6, 6, 7, 8, 6, 9, 6."
  ],
  "lo-10": [
    "Arrange the following in increasing order of pH: lemon juice, blood, milk, soap solution.",
    "What happens to the pH of a basic solution as it is diluted with water?"
  ],
  "lo-11": [
    "A 5 kg object accelerates at 2 m/s². Calculate the net force acting on it.",
    "Explain Newton's third law with a real-life example."
  ],
  "lo-12": [
    "Which organelle is known as the powerhouse of the cell and why?",
    "Compare the structure and function of rough and smooth ER."
  ],
  "lo-13": [
    "Read the passage and identify the author's tone in the third paragraph.",
    "Choose the option that best describes the writer's attitude towards urban life."
  ],
  "lo-14": [
    "Fill in the blank using the correct past perfect form: 'By the time we reached the station, the train ____ (leave).'",
    "Rewrite the sentence using past perfect: 'She finished her homework. Then she watched TV.'"
  ],
  "lo-15": [
    "Evaluate Akbar's policy of Sulh-i-kul and its impact on Mughal administration.",
    "How did the Mansabdari system strengthen Akbar's empire?"
  ],
  "lo-16": [
    "Explain the right to equality with two real-life examples.",
    "Differentiate between fundamental rights and directive principles."
  ],
  "lo-17": [
    "Construct a food web using producers, herbivores and carnivores in a grassland ecosystem.",
    "Predict the effect on the food web if all the secondary consumers are removed."
  ],
  "lo-18": [
    "A pie chart shows household expenditure. If 25% is on rent, what is the central angle?",
    "Interpret the given bar chart and determine the year with maximum sales."
  ],
  "lo-19": [
    "The sum of two consecutive even integers is 86. Find them.",
    "A father is three times as old as his son. After 12 years, he will be twice as old. Find their present ages."
  ],
  "lo-20": [
    "List three differences between mitosis and meiosis.",
    "Why is meiosis called reductional division?"
  ]
};

const DEFAULT_OPTIONS = [
  "Option A description",
  "Option B description",
  "Option C description",
  "Option D description"
];

function makeOptions(
  type: QuestionType,
  stem: string
): { id: string; text: string; correct?: boolean }[] | undefined {
  if (type === "TrueFalse") {
    return [
      { id: "o1", text: "True", correct: rand() > 0.5 },
      { id: "o2", text: "False", correct: false }
    ];
  }
  if (type === "MCQ") {
    const opts: { id: string; text: string; correct?: boolean }[] =
      DEFAULT_OPTIONS.map((t, i) => ({
        id: `o${i + 1}`,
        text: `${t} for: ${stem.slice(0, 28)}…`,
        correct: false as boolean | undefined
      }));
    opts[Math.floor(rand() * 4)].correct = true;
    return opts;
  }
  return undefined;
}

const TAG_POOL = [
  "ncert",
  "board-aligned",
  "high-priority",
  "remedial",
  "competency",
  "diagnostic",
  "frame-1",
  "frame-2",
  "rubric-ready",
  "ai-assisted"
];

const TEXTBOOKS = [
  "NCERT Foundation",
  "Saraswati Workbook",
  "Oxford Companion",
  "State Board Reader",
  "CLMS Pilot Pack"
];

function daysAgo(n: number) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

export function buildQuestions(count = 120): Question[] {
  const out: Question[] = [];
  for (let i = 0; i < count; i++) {
    const lo = pick(LOS);
    const topic = TOPICS.find((t) => t.id === lo.topicId)!;
    const chapter = CHAPTERS.find((c) => c.id === topic.chapterId)!;
    const themeId = chapter.themeId;
    const subjectId =
      themeId.startsWith("th-m")
        ? "sub-math"
        : themeId.startsWith("th-s")
          ? "sub-sci"
          : themeId.startsWith("th-e")
            ? "sub-eng"
            : themeId.startsWith("th-so")
              ? "sub-soc"
              : "sub-evs";
    const type = pick(TYPES);
    const status = pick(STATUSES);
    const difficulty = pick(DIFFICULTIES);
    const stems = STEM_TEMPLATES[lo.id] ?? [
      "Sample question stem for " + lo.description
    ];
    const stem = pick(stems);
    const tagsCount = 1 + Math.floor(rand() * 3);
    const tags = Array.from({ length: tagsCount }, () => pick(TAG_POOL));
    const id = "Q-" + (1000 + i).toString();
    const createdDays = Math.floor(rand() * 90);
    const updatedDays = Math.max(0, createdDays - Math.floor(rand() * 10));
    out.push({
      id,
      title: stem.slice(0, 60).replace(/\s+\S*$/, "") + "…",
      stem,
      options: makeOptions(type, stem),
      explanation:
        "Walk learners through the key reasoning, drawing on " +
        lo.description.toLowerCase(),
      type,
      difficulty,
      cognitive: pick([...COGNITIVE_LEVELS]) as CognitiveLevel,
      marks: type === "Long" ? 5 : type === "Short" ? 3 : type === "Match" ? 4 : 1,
      estTimeMin:
        type === "Long" ? 8 : type === "Short" ? 4 : type === "Match" ? 5 : 2,
      subjectId,
      themeId,
      chapterId: chapter.id,
      topicId: topic.id,
      loId: lo.id,
      grade: chapter.grade,
      board: pick(BOARDS),
      textbook: pick(TEXTBOOKS),
      status,
      authorId: pick(REVIEWERS).id,
      reviewerId:
        status === "draft" ? undefined : pick(REVIEWERS).id,
      createdAt: daysAgo(createdDays),
      updatedAt: daysAgo(updatedDays),
      tags: Array.from(new Set(tags)),
      versions: 1 + Math.floor(rand() * 4)
    });
  }
  return out;
}

export const QUESTIONS: Question[] = buildQuestions(120);

const REVIEW_TEMPLATES = [
  "The stem could be clearer — consider rephrasing the conditional clause.",
  "Distractor (b) feels too easy to eliminate. Strengthen it with a common misconception.",
  "Great alignment to the LO. Suggest tightening marks to 2 instead of 3.",
  "Add a visual to support the geometry context.",
  "Explanation should reference the relevant formula explicitly.",
  "Tag with 'competency' so the analytics module picks it up correctly.",
  "Approved for inclusion in the Grade 9 pilot pack.",
  "Returning for revision — context needs to match Indian curricular examples."
];

export function buildReviewComments(qs: Question[]): ReviewComment[] {
  const out: ReviewComment[] = [];
  qs.forEach((q, i) => {
    if (q.status === "draft") return;
    const n = 1 + (i % 3);
    for (let k = 0; k < n; k++) {
      out.push({
        id: `rc-${q.id}-${k}`,
        questionId: q.id,
        authorId: pick(REVIEWERS).id,
        text: REVIEW_TEMPLATES[(i + k) % REVIEW_TEMPLATES.length],
        createdAt: daysAgo(2 + ((i + k) % 14)),
        resolved: k === 0 && q.status === "approved"
      });
    }
  });
  return out;
}

export function buildReviewEvents(qs: Question[]): ReviewEvent[] {
  const out: ReviewEvent[] = [];
  qs.forEach((q, i) => {
    out.push({
      id: `ev-${q.id}-1`,
      questionId: q.id,
      actorId: q.authorId,
      action: "created",
      at: q.createdAt
    });
    if (q.status === "draft") return;
    out.push({
      id: `ev-${q.id}-2`,
      questionId: q.id,
      actorId: q.authorId,
      action: "submitted",
      at: daysAgo(Math.max(0, 60 - i))
    });
    if (q.reviewerId) {
      out.push({
        id: `ev-${q.id}-3`,
        questionId: q.id,
        actorId: q.reviewerId,
        action: "claimed",
        at: daysAgo(Math.max(0, 50 - i))
      });
    }
    if (q.status === "approved") {
      out.push({
        id: `ev-${q.id}-4`,
        questionId: q.id,
        actorId: q.reviewerId ?? q.authorId,
        action: "approved",
        at: daysAgo(Math.max(0, 30 - i)),
        note: "Reviewed and approved for the question bank."
      });
    } else if (q.status === "rejected") {
      out.push({
        id: `ev-${q.id}-4`,
        questionId: q.id,
        actorId: q.reviewerId ?? q.authorId,
        action: "rejected",
        at: daysAgo(Math.max(0, 28 - i)),
        note: "Stem ambiguity and weak distractors."
      });
    } else if (q.status === "in_review") {
      out.push({
        id: `ev-${q.id}-4`,
        questionId: q.id,
        actorId: q.reviewerId ?? q.authorId,
        action: "comment",
        at: daysAgo(Math.max(0, 14 - (i % 14))),
        note: "Reviewer asked for clarifications."
      });
    }
  });
  return out;
}

export const REVIEW_COMMENTS = buildReviewComments(QUESTIONS);
export const REVIEW_EVENTS = buildReviewEvents(QUESTIONS);

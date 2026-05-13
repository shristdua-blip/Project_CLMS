import type {
  Chapter,
  LearningOutcome,
  Reviewer,
  Subject,
  Theme,
  Topic
} from "@/types";

export const SUBJECTS: Subject[] = [
  {
    id: "sub-math",
    code: "MATH",
    name: "Mathematics",
    color: "#613AF5",
    description: "Numbers, algebra, geometry, data handling and reasoning."
  },
  {
    id: "sub-sci",
    code: "SCI",
    name: "Science",
    color: "#00AAFF",
    description: "Physics, chemistry and biology fundamentals."
  },
  {
    id: "sub-eng",
    code: "ENG",
    name: "English",
    color: "#3C9718",
    description: "Reading, writing, grammar and comprehension."
  },
  {
    id: "sub-soc",
    code: "SST",
    name: "Social Studies",
    color: "#B77224",
    description: "History, civics, geography and economics."
  },
  {
    id: "sub-evs",
    code: "EVS",
    name: "Environmental Studies",
    color: "#9333EA",
    description: "Environment, ecology, sustainability concepts."
  }
];

export const THEMES: Theme[] = [
  { id: "th-m1", subjectId: "sub-math", name: "Numbers & Operations" },
  { id: "th-m2", subjectId: "sub-math", name: "Algebra" },
  { id: "th-m3", subjectId: "sub-math", name: "Geometry" },
  { id: "th-m4", subjectId: "sub-math", name: "Data Handling" },
  { id: "th-s1", subjectId: "sub-sci", name: "Matter & Materials" },
  { id: "th-s2", subjectId: "sub-sci", name: "Forces & Motion" },
  { id: "th-s3", subjectId: "sub-sci", name: "Living World" },
  { id: "th-e1", subjectId: "sub-eng", name: "Reading Comprehension" },
  { id: "th-e2", subjectId: "sub-eng", name: "Grammar & Usage" },
  { id: "th-so1", subjectId: "sub-soc", name: "Indian History" },
  { id: "th-so2", subjectId: "sub-soc", name: "Civics" },
  { id: "th-ev1", subjectId: "sub-evs", name: "Our Environment" }
];

export const CHAPTERS: Chapter[] = [
  { id: "ch-1", themeId: "th-m1", name: "Whole Numbers", grade: 6 },
  { id: "ch-2", themeId: "th-m1", name: "Fractions & Decimals", grade: 7 },
  { id: "ch-3", themeId: "th-m2", name: "Linear Equations", grade: 8 },
  { id: "ch-4", themeId: "th-m2", name: "Quadratic Equations", grade: 10 },
  { id: "ch-5", themeId: "th-m3", name: "Triangles", grade: 9 },
  { id: "ch-6", themeId: "th-m3", name: "Circles", grade: 10 },
  { id: "ch-7", themeId: "th-m4", name: "Statistics", grade: 9 },
  { id: "ch-8", themeId: "th-s1", name: "Acids, Bases & Salts", grade: 10 },
  { id: "ch-9", themeId: "th-s2", name: "Laws of Motion", grade: 9 },
  { id: "ch-10", themeId: "th-s3", name: "Cell Structure", grade: 8 },
  { id: "ch-11", themeId: "th-e1", name: "Inference & Tone", grade: 8 },
  { id: "ch-12", themeId: "th-e2", name: "Tenses", grade: 7 },
  { id: "ch-13", themeId: "th-so1", name: "Mughal Empire", grade: 7 },
  { id: "ch-14", themeId: "th-so2", name: "Indian Constitution", grade: 9 },
  { id: "ch-15", themeId: "th-ev1", name: "Ecosystems", grade: 6 }
];

export const TOPICS: Topic[] = [
  { id: "tp-1", chapterId: "ch-1", name: "Place value & rounding" },
  { id: "tp-2", chapterId: "ch-1", name: "Divisibility rules" },
  { id: "tp-3", chapterId: "ch-2", name: "Operations on fractions" },
  { id: "tp-4", chapterId: "ch-2", name: "Decimal operations" },
  { id: "tp-5", chapterId: "ch-3", name: "Solving linear equations" },
  { id: "tp-6", chapterId: "ch-4", name: "Discriminant & roots" },
  { id: "tp-7", chapterId: "ch-5", name: "Triangle congruence" },
  { id: "tp-8", chapterId: "ch-6", name: "Tangents & secants" },
  { id: "tp-9", chapterId: "ch-7", name: "Measures of central tendency" },
  { id: "tp-10", chapterId: "ch-8", name: "pH scale" },
  { id: "tp-11", chapterId: "ch-9", name: "Newton's laws" },
  { id: "tp-12", chapterId: "ch-10", name: "Cell organelles" },
  { id: "tp-13", chapterId: "ch-11", name: "Author's tone" },
  { id: "tp-14", chapterId: "ch-12", name: "Past perfect tense" },
  { id: "tp-15", chapterId: "ch-13", name: "Akbar's policies" },
  { id: "tp-16", chapterId: "ch-14", name: "Fundamental rights" },
  { id: "tp-17", chapterId: "ch-15", name: "Food webs" },
  { id: "tp-18", chapterId: "ch-7", name: "Data interpretation" },
  { id: "tp-19", chapterId: "ch-3", name: "Word problems" },
  { id: "tp-20", chapterId: "ch-10", name: "Cell division" }
];

export const LOS: LearningOutcome[] = [
  {
    id: "lo-1",
    topicId: "tp-1",
    code: "M6.N.1",
    description: "Identify place value of digits up to 9 digits."
  },
  {
    id: "lo-2",
    topicId: "tp-2",
    code: "M6.N.2",
    description: "Apply divisibility rules for 2, 3, 5, 9, 11."
  },
  {
    id: "lo-3",
    topicId: "tp-3",
    code: "M7.F.1",
    description: "Perform addition and subtraction of fractions."
  },
  {
    id: "lo-4",
    topicId: "tp-4",
    code: "M7.D.1",
    description: "Convert between decimals and fractions."
  },
  {
    id: "lo-5",
    topicId: "tp-5",
    code: "M8.A.1",
    description: "Solve linear equations in one variable.",
    subOutcomes: [
      "Isolate variable on one side using inverse operations",
      "Solve equations involving brackets and distribution",
      "Verify solutions by substitution",
      "Translate word problems into linear equations"
    ]
  },
  {
    id: "lo-6",
    topicId: "tp-6",
    code: "M10.A.2",
    description: "Determine nature of roots using discriminant."
  },
  {
    id: "lo-7",
    topicId: "tp-7",
    code: "M9.G.1",
    description: "Apply SSS, SAS, ASA criteria for triangle congruence.",
    subOutcomes: [
      "Identify correct congruence criterion from given data",
      "Prove triangle congruence using two-column proofs",
      "Apply CPCTC to derive further conclusions"
    ]
  },
  {
    id: "lo-8",
    topicId: "tp-8",
    code: "M10.G.1",
    description: "Apply tangent properties to solve problems."
  },
  {
    id: "lo-9",
    topicId: "tp-9",
    code: "M9.S.1",
    description: "Calculate mean, median and mode of grouped data."
  },
  {
    id: "lo-10",
    topicId: "tp-10",
    code: "S10.C.1",
    description: "Relate pH to acidity/basicity in daily-life examples."
  },
  {
    id: "lo-11",
    topicId: "tp-11",
    code: "S9.P.1",
    description: "Apply Newton's laws to mechanical problems.",
    subOutcomes: [
      "Compute net force using F = ma",
      "Identify action–reaction pairs",
      "Solve problems involving friction and inclined planes"
    ]
  },
  {
    id: "lo-12",
    topicId: "tp-12",
    code: "S8.B.1",
    description: "Differentiate organelles by function."
  },
  {
    id: "lo-13",
    topicId: "tp-13",
    code: "E8.R.1",
    description: "Infer tone, attitude and purpose in a passage."
  },
  {
    id: "lo-14",
    topicId: "tp-14",
    code: "E7.G.1",
    description: "Use past perfect tense correctly in context."
  },
  {
    id: "lo-15",
    topicId: "tp-15",
    code: "H7.IH.1",
    description: "Evaluate Akbar's administrative reforms."
  },
  {
    id: "lo-16",
    topicId: "tp-16",
    code: "C9.IC.1",
    description: "Explain key fundamental rights with examples."
  },
  {
    id: "lo-17",
    topicId: "tp-17",
    code: "EV6.EC.1",
    description: "Construct simple food webs from ecosystem data."
  },
  {
    id: "lo-18",
    topicId: "tp-18",
    code: "M9.S.2",
    description: "Interpret bar and pie charts in real-world contexts."
  },
  {
    id: "lo-19",
    topicId: "tp-19",
    code: "M8.A.2",
    description: "Model real-world problems using linear equations."
  },
  {
    id: "lo-20",
    topicId: "tp-20",
    code: "S8.B.2",
    description: "Differentiate mitosis and meiosis."
  }
];

export const REVIEWERS: Reviewer[] = [
  { id: "r-1", name: "Aarav Mehta", avatar: "AM" },
  { id: "r-2", name: "Priya Nair", avatar: "PN" },
  { id: "r-3", name: "Vikram Iyer", avatar: "VI" },
  { id: "r-4", name: "Sneha Kapoor", avatar: "SK" },
  { id: "r-5", name: "Rohan Sharma", avatar: "RS" },
  { id: "r-6", name: "Aisha Khan", avatar: "AK" }
];

export const COGNITIVE_LEVELS = [
  "Remembering",
  "Understanding",
  "Applying",
  "Analyzing",
  "Evaluating",
  "Creating"
] as const;

export const QUESTION_TYPES = [
  "MCQ",
  "FillBlank",
  "TrueFalse",
  "Match",
  "Short",
  "Long"
] as const;

export const QUESTION_TYPE_LABEL: Record<string, string> = {
  MCQ: "Multiple Choice",
  FillBlank: "Fill in the Blank",
  TrueFalse: "True / False",
  Match: "Match the Following",
  Short: "Short Answer",
  Long: "Long Answer"
};

// Flat list (used by older filters that just need the value).
export const BOARDS = [
  "CBSE",
  "ICSE",
  "NIOS",
  "IB",
  "Cambridge",
  "GCERT",
  "HPBOSE",
  "MSBSHSE",
  "RBSE",
  "UPMSP",
  "WBBSE",
  "TNSCERT",
  "KSEEB",
  "TSBIE",
  "APBSE",
  "BSEB",
  "KBPE",
  "BSE Odisha",
  "MPBSE",
  "PSEB",
  "BSEH",
  "JAC",
  "CGBSE",
  "SCERT Delhi",
  "SCERT Assam"
];

// Grouped representation for nicer optgroup-based dropdowns (used in the
// metadata panel of the Create Item flow).
export type BoardGroup = {
  label: string;
  items: { value: string; label: string }[];
};

export const BOARD_GROUPS: BoardGroup[] = [
  {
    label: "National & International",
    items: [
      { value: "CBSE", label: "CBSE — Central Board of Secondary Education" },
      { value: "ICSE", label: "ICSE / CISCE" },
      { value: "NIOS", label: "NIOS — National Institute of Open Schooling" },
      { value: "IB", label: "IB — International Baccalaureate" },
      { value: "Cambridge", label: "Cambridge Assessment (CAIE)" }
    ]
  },
  {
    label: "State Boards (Foundational & beyond)",
    items: [
      { value: "GCERT", label: "GCERT — Gujarat" },
      { value: "HPBOSE", label: "HPBOSE — Himachal Pradesh" },
      { value: "MSBSHSE", label: "MSBSHSE — Maharashtra" },
      { value: "RBSE", label: "RBSE — Rajasthan" },
      { value: "UPMSP", label: "UPMSP — Uttar Pradesh" },
      { value: "WBBSE", label: "WBBSE — West Bengal" },
      { value: "TNSCERT", label: "TN SCERT — Tamil Nadu" },
      { value: "KSEEB", label: "KSEEB — Karnataka" },
      { value: "TSBIE", label: "TSBIE — Telangana" },
      { value: "APBSE", label: "APBSE — Andhra Pradesh" },
      { value: "BSEB", label: "BSEB — Bihar" },
      { value: "KBPE", label: "KBPE — Kerala" },
      { value: "BSE Odisha", label: "BSE — Odisha" },
      { value: "MPBSE", label: "MPBSE — Madhya Pradesh" },
      { value: "PSEB", label: "PSEB — Punjab" },
      { value: "BSEH", label: "BSEH — Haryana" },
      { value: "JAC", label: "JAC — Jharkhand" },
      { value: "CGBSE", label: "CGBSE — Chhattisgarh" },
      { value: "SCERT Delhi", label: "SCERT — Delhi" },
      { value: "SCERT Assam", label: "SCERT — Assam" }
    ]
  }
];

// NEP 2020 / NCF stage groupings for the grade dropdown.
export type GradeGroup = {
  label: string;
  hint?: string;
  grades: number[];
};

export const GRADE_GROUPS: GradeGroup[] = [
  { label: "Foundational Stage", hint: "Ages 6–8", grades: [1, 2] },
  { label: "Preparatory Stage", hint: "Ages 8–11", grades: [3, 4, 5] },
  { label: "Middle Stage", hint: "Ages 11–14", grades: [6, 7, 8] },
  { label: "Secondary Stage", hint: "Ages 14–18", grades: [9, 10, 11, 12] }
];

export const GRADES = GRADE_GROUPS.flatMap((g) => g.grades);

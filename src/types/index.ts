export type QuestionStatus =
  | "draft"
  | "submitted"
  | "in_review"
  | "approved"
  | "rejected"
  | "archived";

export type QuestionType =
  | "MCQ"
  | "FillBlank"
  | "TrueFalse"
  | "Match"
  | "Short"
  | "Long";

export type Difficulty = "easy" | "medium" | "hard";
export type CognitiveLevel =
  | "Remembering"
  | "Understanding"
  | "Applying"
  | "Analyzing"
  | "Evaluating"
  | "Creating";

export interface Subject {
  id: string;
  code: string;
  name: string;
  color: string;
  description?: string;
}

export interface Theme {
  id: string;
  subjectId: string;
  name: string;
}

export interface Chapter {
  id: string;
  themeId: string;
  name: string;
  grade: number;
}

export interface Topic {
  id: string;
  chapterId: string;
  name: string;
}

export interface LearningOutcome {
  id: string;
  topicId: string;
  code: string;
  description: string;
  subOutcomes?: string[];
}

export interface Reviewer {
  id: string;
  name: string;
  avatar: string;
}

export interface Question {
  id: string;
  title: string;
  stem: string;
  options?: { id: string; text: string; correct?: boolean }[];
  explanation?: string;
  type: QuestionType;
  difficulty: Difficulty;
  cognitive: CognitiveLevel;
  marks: number;
  estTimeMin: number;
  subjectId: string;
  themeId: string;
  chapterId: string;
  topicId: string;
  loId: string;
  grade: number;
  board: string;
  textbook: string;
  status: QuestionStatus;
  authorId: string;
  reviewerId?: string;
  createdAt: string;
  updatedAt: string;
  tags: string[];
  versions: number;
}

export interface ReviewComment {
  id: string;
  questionId: string;
  authorId: string;
  text: string;
  createdAt: string;
  resolved?: boolean;
}

export interface ReviewEvent {
  id: string;
  questionId: string;
  actorId: string;
  action:
    | "created"
    | "submitted"
    | "claimed"
    | "comment"
    | "approved"
    | "rejected"
    | "returned"
    | "archived";
  note?: string;
  at: string;
}

export interface Assessment {
  id: string;
  name: string;
  type: "Practice" | "Unit Test" | "Mock" | "Homework" | "Adaptive";
  subjectId: string;
  grade: number;
  sections: AssessmentSection[];
  createdAt: string;
}

export interface AssessmentSection {
  id: string;
  name: string;
  instructions?: string;
  questionIds: string[];
}

// Types for a unit's study guide: presidents, turning points and writing practice.

export interface PresidencySummary {
  id: string;
  name: string;
  doctrine: string;
  keyActions: string;
  turningPoint: string;
  examPitfall: string;
}

export interface TurningPoint {
  date: string;
  event: string;
  significance: string;
  chapterId: string;
  /** The presidency the event falls under (an id from PRESIDENCIES). */
  presidencyId: string;
  /** Rendered with emphasis as a landmark exam topic. */
  highlight?: boolean;
}

export interface DbqPrompt {
  number: number;
  theme: string;
  prompt: string;
  /**
   * The document set, in order: verified quotations (citationId) or registered pictures (imageId).
   * The exam gives seven.
   */
  documents?: { citationId?: string; imageId?: string }[];
  thesis: string;
  evidence: string[];
  commonErrors: string[];
}

/** A short written answer with what to include and a sample. */
export interface WritingPrompt {
  question: string;
  chapterId: string;
  include: string[];
  sample: string;
}

export interface PastExamQuestion {
  exam: string;
  question: string;
  summary: string;
  /** The released booklet, when it is public. */
  url?: string;
}

/** A question the unit test keeps asking, with the chapters that teach it. */
export interface BigIdea {
  question: string;
  topics: { label: string; chapterId: string }[];
}

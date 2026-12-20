import type { ChapterData, CourseTask, TimelineEventItem } from './vietnam';
import type { ChapterStudyData } from './study';
import type { BigIdea, DbqPrompt, PastExamQuestion, PresidencySummary, TurningPoint, WritingPrompt } from './studyGuide';

/** A photo shown full width, with the part to keep in view when it is cropped. */
export interface UnitPhoto {
  imageId: string;
  focus: string;
}

/** A group of chapters read together, such as "Getting in, 1945–1963". */
export interface PartDef {
  title: string;
  years: string;
  /** The chapter number the part starts at. It runs until the next part begins. */
  firstChapter: number;
}

/**
 * Everything the site needs to show one unit: its page, chapters, study guide
 * and its place on the home page. Each unit defines one of these in
 * src/data/<unit>/unit.ts and is listed in src/data/units.ts.
 */
/** How the study guide names the stretches of years it is grouped by. */
export interface LeaderLabels {
  /** Section heading: "The presidents" */
  title: string;
  /** Short plural label: "Presidents" */
  label: string;
  /** Heading over what each one did: "What he did" */
  did: string;
}

export const PRESIDENT_LABELS: LeaderLabels = { title: 'The presidents', label: 'Presidents', did: '' };

export interface UnitContent {
  /** Also the unit's address: /vietnam. */
  id: string;
  /** "The Vietnam War" */
  title: string;
  /** For tight spaces such as the header: "Vietnam War" */
  shortTitle: string;
  /** First and last year the unit covers. */
  from: number;
  to: number;
  /** The College Board AP U.S. History unit (and period) this unit belongs to. */
  ap: { unit: number; years: string };
  /** The question the unit answers. */
  question: string;
  /** Description for search engines and link previews. */
  description: string;
  /** Link preview card in public/og, without .jpg. */
  card: string;
  /** The photo at the top of the unit page and on the home page. */
  photo: UnitPhoto;
  chapters: ChapterData[];
  parts: PartDef[];
  /** Study data for each chapter, by chapter id. */
  study: Record<string, ChapterStudyData>;
  /** True when the unit has a one-page test review at /<id>/test-review. */
  testReview?: boolean;
  timeline: TimelineEventItem[];
  guide: {
    card: string;
    hero: UnitPhoto;
    /** A photo beside the guide's opening, if any. */
    figureId?: string;
    bigIdeas: BigIdea[];
    presidencies: PresidencySummary[];
    /**
     * Words for the presidencies section when a unit groups its years another way,
     * such as eras before the presidency existed. Leave out to say "presidents".
     */
    leaders?: LeaderLabels;
    /** One line under "Presidents and turning points" on the unit page. */
    presidentsDetail: string;
    turningPoints: TurningPoint[];
    writingPractice: WritingPrompt[];
    dbqPrompts: DbqPrompt[];
    pastExamQuestions: PastExamQuestion[];
    pastExamQuestionsUrl?: string;
    /** Heading over the past exam questions, such as "Vietnam on past AP exams". */
    pastExamHeading: string;
    /**
     * Practice in the free-response format used from May 2027: three short-answer questions
     * (a historian's text, a primary text, a picture) and one long essay spanning more periods.
     */
    apExam?: ApExam;
  };
  /** A document to show on the unit page, with the question it answers. */
  featured?: { chapterId: string; question: string; intro: string };
  /** What teachers should know before assigning it, such as violent photographs. */
  contentNote?: string;
  /** A decision game, if the unit has one. */
  simulation?: { href: string; title: string; detail: string; imageId: string; label: string };
}

/** Practice in the AP exam format used from May 2027: three short-answer questions and one long essay. */
export interface ApExam {
  saqs: Extract<CourseTask, { kind: 'saq' }>[];
  leq: Extract<CourseTask, { kind: 'leq' }>;
}

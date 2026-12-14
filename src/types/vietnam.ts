export interface HistoricalDate {
  year: number;
  month?: number;
  day?: number;
  approximate?: boolean;
  display: string;
}

export interface PrimarySourceExcerpt {
  id: string;
  title: string;
  authorOrSpeaker: string;
  role: string;
  side: 'washington' | 'hanoi' | 'saigon' | 'neutral' | 'international';
  date: string;
  classification: string;
  archiveSource: string;
  archiveId?: string;
  excerpt: string;
  historicalContext: string;
  whyItMatters: string;
  originalDocumentUrl?: string;
  isVerified?: boolean;
  transcriptionStatus?: 'source_transcription' | 'unverified_paraphrase' | 'pending_verification';
  registryId?: string;
}

export type SourceClassificationType =
  | 'PRIMARY_SOURCE'
  | 'CONTEMPORARY_REPORTING'
  | 'SCHOLARLY_SECONDARY_SOURCE'
  | 'LATER_HISTORICAL_ANALYSIS'
  | 'REFERENCE_SOURCE';

export type VerificationCategory =
  | 'VERIFIED_QUOTATION'
  | 'VERIFIED_PARAPHRASE'
  | 'UNVERIFIABLE';

/**
 * A primary document shown as it was typed. The text always comes from the
 * citation registry (verified verbatim); these fields only describe the paper
 * it was on, copied from the registry's source line.
 */
export interface FeaturedDocument {
  citationId: string;
  /** What kind of paper this is: Telegram, Letter, Declaration, Agreement, Broadcast transcript. */
  kind: string;
  /** Short archive reference for the red stamp, taken from the registry locator. */
  stamp?: string;
  /** Header lines as they appear on the original form, e.g. [['From', 'CTG 72.1'], ['To', 'CINCPACFLT']]. */
  header: [string, string][];
  /** One or two plain sentences: who wrote it and why it matters. */
  note: string;
  /** Layered chapters: the story part this document follows. Without it, it opens the sources. */
  afterBeatId?: string;
}

export interface SourceRegistryEntry {
  id: string; // e.g. "Q001"
  chapter: number;
  type: 'quotation' | 'claim';
  verificationCategory: VerificationCategory;
  text: string;
  exactQuotation?: string;
  source: string;
  sourceUrl?: string;
  authorOrCreator?: string;
  institution?: string;
  date?: string;
  locator: string; // page/line/box or precise locator
  verified: boolean;
  sourceType: SourceClassificationType | string;
  supportsClaim: string; // "WHAT THIS SOURCE SUPPORTS"
  limitations?: string; // "LIMITATIONS"
  notes: string;
  conversionStatus: 'verified_verbatim' | 'converted_to_paraphrase' | 'unverified_pending_verification' | 'unverifiable_unsupported';
  locatorStatus: 'supported' | 'unsupported' | 'unverified_conflated';
}

export interface ChapterCitation {
  id: string;
  marker: number;
  citation: string;
  sourceType: SourceClassificationType | 'archival' | 'official-history' | 'academic-monograph' | 'declassified';
  authorOrInstitution?: string;
  title?: string;
  date?: string;
  publicationOrArchive?: string;
  locator?: string;
  supportsClaim?: string;
  limitations?: string;
  originalUrl?: string;
  exactQuotation?: string;
  verificationCategory?: VerificationCategory;
}

export interface FlaggedClaimEntry {
  id: string;
  chapter: number;
  claimText: string;
  category: 'interpretive_narrative' | 'causal_assertion' | 'historiographical_dispute';
  context: string;
  editorialConcern: string;
  recommendedAction: string;
}

export interface TonkinEditorialAudit {
  id: string;
  issue: string;
  currentPresentation: string;
  requiredFramework: string;
  actionItems: string[];
}

export interface CausalStep {
  decision: {
    actor: string;
    action: string;
    date: string;
  };
  assumption: {
    premise: string;
    blindSpot: string;
  };
  result: {
    immediate: string;
    counterAction: string;
  };
  unintendedConsequence: string;
  nextDecision: string;
}

export interface SidePerspective {
  keyActors: string[];
  strategicObjective: string;
  underlyingAssumptions: string[];
  internalDebates: string[];
  homeFrontConstraints: string[];
  primaryDocumentRef?: string;
}

/** One individual's experience of the chapter's events, shown as a sidebar beside the main narrative. */
export interface PersonalStory {
  name: string;
  /** Who they were at the time, e.g. "Navy pilot, USS Ticonderoga". */
  role: string;
  /** Narrative paragraphs; may contain inline citation markers. */
  paragraphs: string[];
  /** Must reference a VERIFIED_QUOTATION with exactQuotation; otherwise no quote is rendered. */
  quoteCitationId?: string;
  /** One line on what happened to them later. */
  afterward?: string;
}

export interface LandmarkMoment {
  bannerTitle: string;
  dateline: string;
  location: string;
  /**
   * Shown in quotation marks only when `quoteCitationId` points at a verified
   * verbatim quotation whose exactQuotation equals this text; otherwise it is
   * rendered as an attributed paraphrase.
   */
  quote: string;
  quoteCitationId?: string;
  quoteSpeaker: string;
  quoteContext: string;
}

export interface StrategicActorEcosystem {
  washington: {
    objective: string;
    underlyingAssumption: string;
    internalDebate: string;
  };
  hanoi: {
    objective: string;
    underlyingAssumption: string;
    internalDebate: string;
  };
  saigon: {
    regimeAndSociety: string;
    coreDilemma: string;
  };
  battlefield: {
    tacticalReality: string;
    humanCost: string;
  };
  publicAndDiplomacy: {
    politicalPressure: string;
    internationalContext: string;
  };
}

// ─── LAYERED CHAPTER STORY ──────────────────────────────────────────────────
// Short beats a student can read in a few minutes. Body text may carry inline
// citation markers (same syntax as narrative); quotes render only via isVerbatimQuotation().

/** Map state for one step of the Dien Bien Phu siege scrollytelling map. */
export type SiegeMapState = 'valley' | 'guns' | 'outposts' | 'ring' | 'fall';

export interface SiegeStep {
  date: string;
  headline: string;
  body: string;
  state: SiegeMapState;
}

export type StoryVisual =
  | { kind: 'quote'; citationId: string }
  | {
      kind: 'share';
      /** The chart title states the finding. */
      title: string;
      label: string;
      remainderLabel: string;
      /** Percent range; low === high for a single value. */
      low: number;
      high: number;
      note: string;
      citationId: string;
    }
  | {
      kind: 'siege';
      question: string;
      instruction: string;
      takeaway: string;
      caption: string;
      citationId: string;
      steps: SiegeStep[];
    }
  | {
      kind: 'debate';
      question: string;
      sides: { stance: string; who: string; argument: string }[];
      outcome: string;
    }
  | { kind: 'consequence' }
  | { kind: 'image'; imageId: string }
  | {
      kind: 'night';
      question: string;
      instruction: string;
      takeaway: string;
      caption: string;
      citationId: string;
      steps: NightStep[];
    }
  | {
      kind: 'compare';
      question: string;
      /** Exactly two columns, each with one cell per row label. */
      columns: { label: string; verdict: string; cells: string[] }[];
      rowLabels: string[];
      takeaway: string;
      citationId: string;
    };

/** One moment of a night told in two time zones (the Gulf of Tonkin reconstruction). */
export interface NightStep {
  localTime: string;
  washingtonTime: string;
  headline: string;
  body: string;
  scene: 'contacts' | 'firing' | 'overhead' | 'cable' | 'broadcast';
  /** A verified verbatim quotation shown with the figure at this step. */
  quoteCitationId?: string;
}

export type CourseId = 'ah1' | 'apush';

/** A "historians disagree" box: positions with the evidence each side relies on. */
export interface HistoriansDebate {
  question: string;
  agreed: string;
  positions: { label: string; claim: string; evidence: string[] }[];
}

export type CourseTask =
  | { kind: 'order'; prompt: string; items: { label: string; date: string }[] }
  | { kind: 'explain'; prompt: string; starters: string[]; checklist: string[]; model: string }
  | {
      kind: 'stimulus';
      citationId: string;
      intro: string;
      questions: { id: string; question: string; options: string[]; correctIndex: number; rationale: string }[];
    }
  | {
      kind: 'saq';
      /**
       * What the source is. On the exam from May 2027, question 1 uses a historian's text,
       * question 2 a primary text and question 3 a picture, map or chart. Defaults to primary.
       */
      source?: 'secondary' | 'primary' | 'visual';
      /** Verified quotations shown as the source, in order. */
      citationIds?: string[];
      /** One verified quotation shown as the source (the older form of citationIds). */
      citationId?: string;
      /** A registered image shown as the source (for a visual question). */
      imageId?: string;
      intro: string;
      parts: { label: string; prompt: string; model: string }[];
    }
  | {
      kind: 'leq';
      /** The short statement that opens a long essay prompt on the exam from May 2027. */
      intro?: string;
      prompt: string;
      reasoning: string;
      scaffold: { label: string; hint: string }[];
    };

export interface StoryBeat {
  id: string;
  kicker: string;
  headline: string;
  body: string[];
  /** Id of a registered image shown with this beat. */
  imageId?: string;
  /** More registered images, shown after the first. */
  moreImageIds?: string[];
  visual?: StoryVisual;
  /** Id of a quiz question in this chapter's study data, asked inline after the beat. */
  checkId?: string;
}

export interface ChapterStory {
  beats: StoryBeat[];
  objectives?: Record<CourseId, string[]>;
  debate?: HistoriansDebate;
  /** Citation ids of verified quotations shown in the evidence locker, in reading order. */
  evidence?: string[];
  tasks?: Record<CourseId, CourseTask[]>;
}

/** A chapter as written in its data file. */
export interface ChapterFile {
  id: string;
  number: number;
  timeframe: string;
  title: string;
  subtitle: string;
  summary: string;
  /**
   * 'layered' renders LayeredChapter from `story` (gist → story beats →
   * evidence → practice); 'standard' renders ChapterContent.
   */
  layout?: 'standard' | 'layered';
  story?: ChapterStory;
  /** Id of a registered image shown at the top of the chapter. */
  leadImageId?: string;
  /** More registered images shown within the chapter. */
  galleryImageIds?: string[];
  isLandmark?: boolean;
  landmarkMoment?: LandmarkMoment;
  /** One real document shown as a facsimile. Only for verified verbatim quotations. */
  featuredDocument?: FeaturedDocument;
  personalStory?: PersonalStory;
  hookLead?: string;
  hookParadox?: string;
  strategicEcosystem?: StrategicActorEcosystem;
  editorialEvidenceIntro?: string;
  interpretationInsight?: string;
  consequenceSummary?: string;
  transitionLead?: string;
  whatHappened: {
    narrative: string[];
    /** A dateline and a short heading for each narrative paragraph, in the same order. */
    sections?: { date?: string; heading: string }[];
    keyEvents: { date: string; title: string; detail: string }[];
  };
  /**
   * Names of the two sides compared in the chapter. The first side is stored in
   * `washington` and the second in `hanoi`. Defaults to Washington and Hanoi.
   */
  sideLabels?: [string, string];
  washington: SidePerspective;
  hanoi: SidePerspective;
  causalChain: CausalStep;
  /** The standard layout's interactive module. Layered chapters tell the story in beats instead. */
  interactiveModule?: {
    id: string;
    type:
      | 'dien-bien-phu-map'
      | 'geneva-division-map'
      | 'escalation-timeline'
      | 'tonkin-reconstruction'
      | 'attrition-model'
      | 'phoenix-analysis'
      | 'tet-offensive-map'
      | 'vietnamization-tracker'
      | 'paris-timeline'
      | 'collapse-1975-map'
      | 'aftermath-metrics'
      | 'competing-arguments';
    title: string;
    prompt: string;
  };
  primaryDocuments: PrimarySourceExcerpt[];
  nextQuestion: {
    question: string;
    framing: string;
  };
  citations: ChapterCitation[];
}

export interface TimelineEventItem {
  id: string;
  year: number;
  dateStr: string;
  title: string;
  summary: string;
  /** Where the event happened, such as 'washington' or 'battlefield'. */
  theater: string;
  chapterRef: string;
}

export interface HistoriographicalSchool {
  id: string;
  name: string;
  era: string;
  coreThesis: string;
  keyHistorians: string[];
  strengths: string[];
  blindSpotsOrCritiques: string[];
  primaryEvidenceEmphasized: string;
}

/** A chapter once its unit has collected it: the same data plus the unit it belongs to. */
export interface ChapterData extends ChapterFile {
  /** The unit's id, which is also the first part of the chapter's address. */
  unit: string;
}

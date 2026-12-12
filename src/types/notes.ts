export type AppViewMode = 'notes' | 'vocab' | 'practice';

export type SLOCode =
  | 'I-11-A-01'
  | 'I-11-A-02'
  | 'I-11-A-03'
  | 'I-11-A-04'
  | 'I-11-A-05';

export interface CoverInfo {
  headerLeftLine1: string;
  headerLeftLine2: string;
  headerLeftLine3: string;
  topLabel: string;
  courseLabel: string;
  surahTitle: string;
  statsLabel: string;
  revelationType: string;
  surahNumber: number;
}

export interface PaperPartBlueprint {
  id: string;
  heading: string;
  totalMarks: number;
  bullets: string[];
}

export interface PaperBlueprint {
  title: string;
  totalMarks: number;
  duration: string;
  parts: PaperPartBlueprint[];
  cognitiveLevels: {
    label: string;
    englishLabel: string;
    percentage: number;
    marksNote: string;
  }[];
}

export interface VocabWord {
  frameworkId: number; // e.g. 1..35 (Al-Baqarah), 36..60 (Aal-e-Imran), 61..70 (Al-Anfal), 71..80 (At-Tawbah)
  localId: number;
  arabic: string;
  urduMeaning: string;
  rootNote?: string;
}

export interface VerseBlock {
  ayahRef: string;
  arabic: string;
  translation: string;
}

export interface TopicSection {
  id: string;
  heading: string;
  headingColor: 'crimson' | 'blue';
  introText?: string;
  verses?: VerseBlock[];
  explanationHeading?: string;
  bullets?: {
    lead?: string;
    text: string;
  }[];
  paragraphs?: string[];
  hadithRef?: {
    label: string;
    text: string;
    citation: string;
  };
}

export interface IntroDocument {
  title: string;
  subtitle: string;
  basicIntro: {
    heading: string;
    bullets: {
      lead: string;
      text: string;
    }[];
  };
  famousVerses: {
    heading: string;
    items: {
      name: string;
      ayahRef: string;
      summary: string;
      arabicSnippet?: string;
    }[];
  };
  keyThemesOverview: {
    heading: string;
    items: {
      title: string;
      detail: string;
    }[];
  };
  virtuesInHadith: {
    heading: string;
    items: {
      title: string;
      arabicText?: string;
      urduText: string;
      citation: string;
    }[];
  };
  shanENuzoolExamples: {
    heading: string;
    items: {
      title: string;
      ayahRef: string;
      context: string;
    }[];
  };
  summaryThemes: {
    heading: string;
    bullets: string[];
  };
  studentNote: string;
}

export interface TopicNote {
  id: string;
  number: number;
  title: string;
  ayahRange: string;
  sloTags: SLOCode[];
  questionPromptHeader: string;
  possibleQuestions: string[];
  backgroundTitle: string;
  backgroundParagraphs: string[];
  sections: TopicSection[];
  benefitsTitle: string;
  worldlyBenefits: string[];
  hereafterBenefits: string[];
  neglectHarmsTitle: string;
  neglectHarms: string[];
  conclusionTitle: string;
  conclusionText: string;
}

export interface ExamMCQ {
  id: string;
  slo: SLOCode;
  sourceTag: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ExamSRQ {
  id: string;
  partLabel: string;
  slo: SLOCode;
  marks: number;
  question: string;
  modelAnswer: string[];
}

export interface VerseComprehensionItem {
  id: string;
  slo: SLOCode;
  ayahRef: string;
  arabic: string;
  idiomaticTranslation: string;
  subQuestions: {
    label: string;
    marks: number;
    question: string;
    answer: string;
  }[];
}

export interface ERQOutlineItem {
  id: string;
  slo: SLOCode;
  marksBreakdown: string;
  question: string;
  linkedTopicId: string;
  rubricPoints: {
    criterion: string;
    marks: number;
    keyPoints: string[];
  }[];
}

export type SurahId = 'al-baqarah' | 'aal-imran' | 'al-anfal' | 'at-tawbah';

export interface TheorySloItem {
  code: SLOCode;
  title: string;
}

export interface SurahBundle {
  id: SurahId;
  shortLabel: string;
  storageKey: string;
  pdfFileName: string;
  vocabRangeLabel: string;
  searchPlaceholderHint: string;
  coverInfo: CoverInfo;
  selectedTopicsIndex: string[];
  vocabularyWords: VocabWord[];
  introDocument: IntroDocument;
  topics: TopicNote[];
  theorySlos: TheorySloItem[];
  examMcqs: ExamMCQ[];
  examSrqsAlif: ExamSRQ[];
  verseComprehensionItems: VerseComprehensionItem[];
  erqOutlines: ERQOutlineItem[];
  vocabQuizSampleIndices: number[];
}

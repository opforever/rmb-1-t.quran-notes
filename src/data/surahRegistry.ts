import { SurahBundle, SurahId } from '../types/notes';
import {
  COVER_INFO as AAL_IMRAN_COVER_INFO,
  INTRO_DOCUMENT as AAL_IMRAN_INTRO_DOCUMENT,
  PAPER_BLUEPRINT,
  SELECTED_TOPICS_INDEX as AAL_IMRAN_TOPICS_INDEX,
  VOCABULARY_WORDS as AAL_IMRAN_VOCABULARY_WORDS,
} from './overviewAndVocab';
import { TOPICS_PART_1 } from './topicsPart1';
import { TOPICS_PART_2 } from './topicsPart2';
import {
  ERQ_OUTLINES as AAL_IMRAN_ERQ_OUTLINES,
  EXAM_MCQS as AAL_IMRAN_EXAM_MCQS,
  EXAM_SRQS_ALIF as AAL_IMRAN_EXAM_SRQS_ALIF,
  THEORY_SLOS as AAL_IMRAN_THEORY_SLOS,
  VERSE_COMPREHENSION_ITEMS as AAL_IMRAN_VERSE_COMPREHENSION_ITEMS,
} from './theoryExamBank';
import {
  AL_ANFAL_COVER_INFO,
  AL_ANFAL_INTRO_DOCUMENT,
  AL_ANFAL_SELECTED_TOPICS_INDEX,
  AL_ANFAL_VOCABULARY_WORDS,
} from './alAnfalOverviewAndVocab';
import { AL_ANFAL_TOPICS } from './alAnfalTopics';
import {
  AL_ANFAL_ERQ_OUTLINES,
  AL_ANFAL_EXAM_MCQS,
  AL_ANFAL_EXAM_SRQS_ALIF,
  AL_ANFAL_THEORY_SLOS,
  AL_ANFAL_VERSE_COMPREHENSION_ITEMS,
} from './alAnfalExamBank';
import {
  AT_TAWBAH_COVER_INFO,
  AT_TAWBAH_INTRO_DOCUMENT,
  AT_TAWBAH_SELECTED_TOPICS_INDEX,
  AT_TAWBAH_VOCABULARY_WORDS,
} from './atTawbahOverviewAndVocab';
import { AT_TAWBAH_TOPICS } from './atTawbahTopics';
import {
  AT_TAWBAH_ERQ_OUTLINES,
  AT_TAWBAH_EXAM_MCQS,
  AT_TAWBAH_EXAM_SRQS_ALIF,
  AT_TAWBAH_THEORY_SLOS,
  AT_TAWBAH_VERSE_COMPREHENSION_ITEMS,
} from './atTawbahExamBank';
import {
  AL_BAQARAH_COVER_INFO,
  AL_BAQARAH_INTRO_DOCUMENT,
  AL_BAQARAH_SELECTED_TOPICS_INDEX,
  AL_BAQARAH_VOCABULARY_WORDS,
} from './alBaqarahOverviewAndVocab';
import { AL_BAQARAH_TOPICS_PART1 } from './alBaqarahTopicsPart1';
import { AL_BAQARAH_TOPICS_PART2 } from './alBaqarahTopicsPart2';
import {
  AL_BAQARAH_ERQ_OUTLINES,
  AL_BAQARAH_EXAM_MCQS,
  AL_BAQARAH_EXAM_SRQS_ALIF,
  AL_BAQARAH_THEORY_SLOS,
  AL_BAQARAH_VERSE_COMPREHENSION_ITEMS,
} from './alBaqarahExamBank';

export { PAPER_BLUEPRINT };

export const AT_TAWBAH_BUNDLE: SurahBundle = {
  id: 'at-tawbah',
  shortLabel: 'سورۃ التوبہ',
  storageKey: 'at_tawbah_completed_topics_v1',
  pdfFileName: 'Surah_At_Tawbah_Complete_Notes_HSSC1.pdf',
  vocabRangeLabel: 'آئٹم 71 تا 80',
  searchPlaceholderHint:
    'براہِ کرم کوئی دوسرا قرآنی لفظ یا عنوان (مثلاً برأت، حنین، تبوک، منافقین، زکوٰۃ) درج کریں۔',
  coverInfo: AT_TAWBAH_COVER_INFO,
  selectedTopicsIndex: AT_TAWBAH_SELECTED_TOPICS_INDEX,
  vocabularyWords: AT_TAWBAH_VOCABULARY_WORDS,
  introDocument: AT_TAWBAH_INTRO_DOCUMENT,
  topics: AT_TAWBAH_TOPICS,
  theorySlos: AT_TAWBAH_THEORY_SLOS,
  examMcqs: AT_TAWBAH_EXAM_MCQS,
  examSrqsAlif: AT_TAWBAH_EXAM_SRQS_ALIF,
  verseComprehensionItems: AT_TAWBAH_VERSE_COMPREHENSION_ITEMS,
  erqOutlines: AT_TAWBAH_ERQ_OUTLINES,
  vocabQuizSampleIndices: [0, 3, 4, 7, 8],
};

export const AL_ANFAL_BUNDLE: SurahBundle = {
  id: 'al-anfal',
  shortLabel: 'سورۃ الانفال',
  storageKey: 'al_anfal_completed_topics_v1',
  pdfFileName: 'Surah_Al_Anfal_Complete_Notes_HSSC1.pdf',
  vocabRangeLabel: 'آئٹم 61 تا 70',
  searchPlaceholderHint:
    'براہِ کرم کوئی دوسرا قرآنی لفظ یا عنوان (مثلاً بدر، انفال، صلح، دفاع، ہجرت، نصرت) درج کریں۔',
  coverInfo: AL_ANFAL_COVER_INFO,
  selectedTopicsIndex: AL_ANFAL_SELECTED_TOPICS_INDEX,
  vocabularyWords: AL_ANFAL_VOCABULARY_WORDS,
  introDocument: AL_ANFAL_INTRO_DOCUMENT,
  topics: AL_ANFAL_TOPICS,
  theorySlos: AL_ANFAL_THEORY_SLOS,
  examMcqs: AL_ANFAL_EXAM_MCQS,
  examSrqsAlif: AL_ANFAL_EXAM_SRQS_ALIF,
  verseComprehensionItems: AL_ANFAL_VERSE_COMPREHENSION_ITEMS,
  erqOutlines: AL_ANFAL_ERQ_OUTLINES,
  vocabQuizSampleIndices: [0, 2, 4, 7, 9],
};

export const AAL_IMRAN_BUNDLE: SurahBundle = {
  id: 'aal-imran',
  shortLabel: 'سورۃ آل عمران',
  storageKey: 'aal_imran_completed_topics_v1',
  pdfFileName: 'Surah_Aal_e_Imran_Complete_Notes_HSSC1.pdf',
  vocabRangeLabel: 'آئٹم 36 تا 60',
  searchPlaceholderHint:
    'براہِ کرم کوئی دوسرا قرآنی لفظ یا عنوان (مثلاً بدر، عیسیٰ، مباہلہ، اعتصام، تفکر) درج کریں۔',
  coverInfo: AAL_IMRAN_COVER_INFO,
  selectedTopicsIndex: AAL_IMRAN_TOPICS_INDEX,
  vocabularyWords: AAL_IMRAN_VOCABULARY_WORDS,
  introDocument: AAL_IMRAN_INTRO_DOCUMENT,
  topics: [...TOPICS_PART_1, ...TOPICS_PART_2],
  theorySlos: AAL_IMRAN_THEORY_SLOS,
  examMcqs: AAL_IMRAN_EXAM_MCQS,
  examSrqsAlif: AAL_IMRAN_EXAM_SRQS_ALIF,
  verseComprehensionItems: AAL_IMRAN_VERSE_COMPREHENSION_ITEMS,
  erqOutlines: AAL_IMRAN_ERQ_OUTLINES,
  vocabQuizSampleIndices: [0, 2, 7, 15, 23],
};

export const AL_BAQARAH_BUNDLE: SurahBundle = {
  id: 'al-baqarah',
  shortLabel: 'سورۃ البقرہ',
  storageKey: 'al_baqarah_completed_topics_v1',
  pdfFileName: 'Surah_Al_Baqarah_Complete_Notes_HSSC1.pdf',
  vocabRangeLabel: 'آئٹم 1 تا 35',
  searchPlaceholderHint:
    'براہِ کرم کوئی دوسرا قرآنی لفظ یا عنوان (مثلاً متقین، آدم، بنی اسرائیل، بقرہ، کعبہ، قبلہ، روزہ، حج، ربوٰی، قرض) درج کریں۔',
  coverInfo: AL_BAQARAH_COVER_INFO,
  selectedTopicsIndex: AL_BAQARAH_SELECTED_TOPICS_INDEX,
  vocabularyWords: AL_BAQARAH_VOCABULARY_WORDS,
  introDocument: AL_BAQARAH_INTRO_DOCUMENT,
  topics: [...AL_BAQARAH_TOPICS_PART1, ...AL_BAQARAH_TOPICS_PART2],
  theorySlos: AL_BAQARAH_THEORY_SLOS,
  examMcqs: AL_BAQARAH_EXAM_MCQS,
  examSrqsAlif: AL_BAQARAH_EXAM_SRQS_ALIF,
  verseComprehensionItems: AL_BAQARAH_VERSE_COMPREHENSION_ITEMS,
  erqOutlines: AL_BAQARAH_ERQ_OUTLINES,
  vocabQuizSampleIndices: [0, 7, 15, 17, 32],
};

export const SURAH_BUNDLES: SurahBundle[] = [
  AL_BAQARAH_BUNDLE,
  AAL_IMRAN_BUNDLE,
  AL_ANFAL_BUNDLE,
  AT_TAWBAH_BUNDLE,
];

export function getSurahBundle(id: SurahId): SurahBundle {
  return SURAH_BUNDLES.find((b) => b.id === id) ?? AL_BAQARAH_BUNDLE;
}

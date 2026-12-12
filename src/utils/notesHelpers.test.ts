import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  AAL_IMRAN_BUNDLE,
  AL_ANFAL_BUNDLE,
  AL_BAQARAH_BUNDLE,
  AT_TAWBAH_BUNDLE,
  getSurahBundle,
  PAPER_BLUEPRINT,
  SURAH_BUNDLES,
} from '../data/surahRegistry.ts';
import {
  auditTazeemiCompliance,
  computePaperMarksTotal,
  extractAllUrduProse,
  filterTopics,
  filterWords,
  scoreMcqQuiz,
} from './notesHelpers.ts';
import { computePdfSliceRanges } from './pdfExport.ts';

describe('Curriculum & Format Integrity for All 4 HSSC-I Syllabus Surahs', () => {
  it('defaults to Surah Al-Baqarah and includes Al-Baqarah, Aal-e-Imran, Al-Anfal, and At-Tawbah in registry', () => {
    assert.equal(SURAH_BUNDLES.length, 4);
    assert.equal(SURAH_BUNDLES[0].id, 'al-baqarah');
    assert.equal(getSurahBundle('al-baqarah').coverInfo.surahTitle, 'سورۃ البقرہ');
    assert.equal(getSurahBundle('aal-imran').coverInfo.surahTitle, 'سورۃ آل عمران');
    assert.equal(getSurahBundle('al-anfal').coverInfo.surahTitle, 'سورۃ الانفال');
    assert.equal(getSurahBundle('at-tawbah').coverInfo.surahTitle, 'سورۃ التوبہ');
  });

  it('verifies Surah Al-Baqarah metadata, 35 vocabulary items (1 to 35), and 11 framework topics', () => {
    assert.equal(AL_BAQARAH_BUNDLE.coverInfo.surahTitle, 'سورۃ البقرہ');
    assert.equal(AL_BAQARAH_BUNDLE.coverInfo.surahNumber, 2);
    assert.equal(AL_BAQARAH_BUNDLE.vocabularyWords.length, 35);
    assert.equal(AL_BAQARAH_BUNDLE.vocabularyWords[0].frameworkId, 1);
    assert.equal(AL_BAQARAH_BUNDLE.vocabularyWords[34].frameworkId, 35);
    for (let i = 0; i < AL_BAQARAH_BUNDLE.vocabularyWords.length; i++) {
      assert.equal(AL_BAQARAH_BUNDLE.vocabularyWords[i].frameworkId, 1 + i);
      assert.equal(AL_BAQARAH_BUNDLE.vocabularyWords[i].localId, i + 1);
      assert.ok(AL_BAQARAH_BUNDLE.vocabularyWords[i].arabic.length > 0);
      assert.ok(AL_BAQARAH_BUNDLE.vocabularyWords[i].urduMeaning.length > 0);
    }

    assert.equal(AL_BAQARAH_BUNDLE.selectedTopicsIndex.length, 11);
    assert.equal(AL_BAQARAH_BUNDLE.topics.length, 11);
    AL_BAQARAH_BUNDLE.topics.forEach((topic, idx) => {
      assert.equal(topic.number, idx + 1);
      assert.equal(topic.title, AL_BAQARAH_BUNDLE.selectedTopicsIndex[idx]);
      assert.ok(topic.possibleQuestions.length >= 1);
      assert.ok(topic.backgroundParagraphs.length >= 1);
      assert.ok(topic.sections.length >= 2);
      assert.ok(topic.worldlyBenefits.length >= 2);
      assert.ok(topic.hereafterBenefits.length >= 1);
      assert.ok(topic.neglectHarms.length >= 2);
      assert.ok(topic.conclusionText.length > 20);
    });
  });

  it('verifies Surah At-Tawbah metadata, 10 vocabulary items (71 to 80), and 5 framework topics', () => {
    assert.equal(AT_TAWBAH_BUNDLE.coverInfo.surahTitle, 'سورۃ التوبہ');
    assert.equal(AT_TAWBAH_BUNDLE.coverInfo.surahNumber, 9);
    assert.equal(AT_TAWBAH_BUNDLE.vocabularyWords.length, 10);
    assert.equal(AT_TAWBAH_BUNDLE.vocabularyWords[0].frameworkId, 71);
    assert.equal(AT_TAWBAH_BUNDLE.vocabularyWords[9].frameworkId, 80);
    for (let i = 0; i < AT_TAWBAH_BUNDLE.vocabularyWords.length; i++) {
      assert.equal(AT_TAWBAH_BUNDLE.vocabularyWords[i].frameworkId, 71 + i);
      assert.equal(AT_TAWBAH_BUNDLE.vocabularyWords[i].localId, i + 1);
      assert.ok(AT_TAWBAH_BUNDLE.vocabularyWords[i].arabic.length > 0);
      assert.ok(AT_TAWBAH_BUNDLE.vocabularyWords[i].urduMeaning.length > 0);
    }

    assert.equal(AT_TAWBAH_BUNDLE.selectedTopicsIndex.length, 5);
    assert.equal(AT_TAWBAH_BUNDLE.topics.length, 5);
    AT_TAWBAH_BUNDLE.topics.forEach((topic, idx) => {
      assert.equal(topic.number, idx + 1);
      assert.equal(topic.title, AT_TAWBAH_BUNDLE.selectedTopicsIndex[idx]);
      assert.ok(topic.possibleQuestions.length >= 2);
      assert.ok(topic.backgroundParagraphs.length >= 2);
      assert.ok(topic.sections.length >= 3);
      assert.ok(topic.worldlyBenefits.length >= 2);
      assert.ok(topic.hereafterBenefits.length >= 2);
      assert.ok(topic.neglectHarms.length >= 2);
      assert.ok(topic.conclusionText.length > 20);
    });
  });

  it('verifies Surah Al-Anfal metadata, 10 vocabulary items (61 to 70), and 3 framework topics', () => {
    assert.equal(AL_ANFAL_BUNDLE.coverInfo.surahTitle, 'سورۃ الانفال');
    assert.equal(AL_ANFAL_BUNDLE.coverInfo.surahNumber, 8);
    assert.equal(AL_ANFAL_BUNDLE.vocabularyWords.length, 10);
    assert.equal(AL_ANFAL_BUNDLE.vocabularyWords[0].frameworkId, 61);
    assert.equal(AL_ANFAL_BUNDLE.vocabularyWords[9].frameworkId, 70);
    for (let i = 0; i < AL_ANFAL_BUNDLE.vocabularyWords.length; i++) {
      assert.equal(AL_ANFAL_BUNDLE.vocabularyWords[i].frameworkId, 61 + i);
      assert.equal(AL_ANFAL_BUNDLE.vocabularyWords[i].localId, i + 1);
      assert.ok(AL_ANFAL_BUNDLE.vocabularyWords[i].arabic.length > 0);
      assert.ok(AL_ANFAL_BUNDLE.vocabularyWords[i].urduMeaning.length > 0);
    }

    assert.equal(AL_ANFAL_BUNDLE.selectedTopicsIndex.length, 3);
    assert.equal(AL_ANFAL_BUNDLE.topics.length, 3);
    AL_ANFAL_BUNDLE.topics.forEach((topic, idx) => {
      assert.equal(topic.number, idx + 1);
      assert.equal(topic.title, AL_ANFAL_BUNDLE.selectedTopicsIndex[idx]);
      assert.ok(topic.possibleQuestions.length >= 2);
      assert.ok(topic.backgroundParagraphs.length >= 2);
      assert.ok(topic.sections.length >= 3);
      assert.ok(topic.worldlyBenefits.length >= 2);
      assert.ok(topic.hereafterBenefits.length >= 2);
      assert.ok(topic.neglectHarms.length >= 2);
      assert.ok(topic.conclusionText.length > 20);
    });
  });

  it('verifies Surah Aal-e-Imran metadata, 25 vocabulary items (36 to 60), and 6 framework topics', () => {
    assert.equal(AAL_IMRAN_BUNDLE.coverInfo.surahTitle, 'سورۃ آل عمران');
    assert.equal(AAL_IMRAN_BUNDLE.coverInfo.surahNumber, 3);
    const totals = computePaperMarksTotal(PAPER_BLUEPRINT);
    assert.equal(totals.partsTotal, 50);
    assert.equal(totals.cognitivePercentageSum, 100);
    assert.equal(totals.isConsistent, true);

    assert.equal(AAL_IMRAN_BUNDLE.vocabularyWords.length, 25);
    assert.equal(AAL_IMRAN_BUNDLE.vocabularyWords[0].frameworkId, 36);
    assert.equal(AAL_IMRAN_BUNDLE.vocabularyWords[24].frameworkId, 60);
    assert.equal(AAL_IMRAN_BUNDLE.selectedTopicsIndex.length, 6);
    assert.equal(AAL_IMRAN_BUNDLE.topics.length, 6);
  });

  it('contains zero Formative Assessment or PBA references across all Surahs (Theory only)', () => {
    for (const bundle of SURAH_BUNDLES) {
      const allTexts = [
        ...extractAllUrduProse(bundle.topics),
        bundle.introDocument.title,
        bundle.introDocument.subtitle,
        ...bundle.introDocument.basicIntro.bullets.map((b) => `${b.lead} ${b.text}`),
        ...bundle.examMcqs.map((q) => `${q.question} ${q.explanation}`),
        ...bundle.examSrqsAlif.map((s) => `${s.question} ${s.modelAnswer.join(' ')}`),
        ...bundle.erqOutlines.map((e) => e.question),
      ].join(' ');

      assert.equal(/\bpba\b/i.test(allTexts), false, `PBA found in ${bundle.id}`);
      assert.equal(/formative/i.test(allTexts), false, `formative found in ${bundle.id}`);
      assert.equal(/تشکیلی جائزہ/.test(allTexts), false, `تشکیلی جائزہ found in ${bundle.id}`);
      assert.equal(/پروجیکٹ پر مبنی/.test(allTexts), false, `پروجیکٹ پر مبنی found in ${bundle.id}`);
    }
  });

  it('passes Ta’zeemi Ibaraat compliance audit across all Urdu prose in every Surah bundle', () => {
    for (const bundle of SURAH_BUNDLES) {
      const extraStrings = [
        bundle.introDocument.title,
        bundle.introDocument.subtitle,
        ...bundle.introDocument.basicIntro.bullets.map((b) => `${b.lead} ${b.text}`),
        ...bundle.introDocument.famousVerses.items.map((v) => `${v.name} ${v.summary}`),
        ...bundle.introDocument.keyThemesOverview.items.map((k) => `${k.title} ${k.detail}`),
        ...bundle.introDocument.virtuesInHadith.items.map(
          (h) => `${h.title} ${h.urduText} ${h.citation}`
        ),
        ...bundle.introDocument.shanENuzoolExamples.items.map((e) => `${e.title} ${e.context}`),
        ...bundle.introDocument.summaryThemes.bullets,
        bundle.introDocument.studentNote,
        ...bundle.examMcqs.flatMap((q) => [q.question, ...q.options, q.explanation]),
        ...bundle.examSrqsAlif.flatMap((s) => [s.question, ...s.modelAnswer]),
        ...bundle.verseComprehensionItems.flatMap((v) => [
          v.idiomaticTranslation,
          ...v.subQuestions.flatMap((sq) => [sq.question, sq.answer]),
        ]),
        ...bundle.erqOutlines.flatMap((e) => [
          e.question,
          ...e.rubricPoints.flatMap((r) => [r.criterion, ...r.keyPoints]),
        ]),
      ];

      const allProse = extractAllUrduProse(bundle.topics, extraStrings);
      const violations = auditTazeemiCompliance(allProse);
      assert.deepEqual(violations, [], `Tazeemi violations in ${bundle.id}`);
    }
  });
});

describe('Search Filtering and MCQ Scoring Helpers', () => {
  it('filters topics by Urdu topic keyword across all 4 syllabus Surahs', () => {
    const baqarahMatches = filterTopics(AL_BAQARAH_BUNDLE.topics, 'تحویلِ قبلہ');
    assert.equal(baqarahMatches.length, 1);
    assert.equal(baqarahMatches[0].number, 6);

    const baqarahLoanMatches = filterTopics(AL_BAQARAH_BUNDLE.topics, 'احکامِ قرض');
    assert.equal(baqarahLoanMatches.length, 1);
    assert.equal(baqarahLoanMatches[0].number, 11);

    const tawbahMatches = filterTopics(AT_TAWBAH_BUNDLE.topics, 'احکامِ زکوٰۃ');
    assert.equal(tawbahMatches.length, 1);
    assert.equal(tawbahMatches[0].number, 5);

    const anfalMatches = filterTopics(AL_ANFAL_BUNDLE.topics, 'ہجرت و نصرت');
    assert.equal(anfalMatches.length, 1);
    assert.equal(anfalMatches[0].number, 3);

    const aalImranMatches = filterTopics(AAL_IMRAN_BUNDLE.topics, 'مباہلہ');
    assert.equal(aalImranMatches.length, 1);
    assert.equal(aalImranMatches[0].number, 3);
  });

  it('filters vocabulary words by Arabic, Urdu meaning, or framework index', () => {
    assert.equal(filterWords(AL_BAQARAH_BUNDLE.vocabularyWords, 'گائے').length, 1);
    assert.equal(filterWords(AL_BAQARAH_BUNDLE.vocabularyWords, '21')[0].frameworkId, 21);
    assert.equal(filterWords(AL_BAQARAH_BUNDLE.vocabularyWords, '35')[0].frameworkId, 35);
    assert.equal(filterWords(AL_BAQARAH_BUNDLE.vocabularyWords, '').length, 35);

    assert.equal(filterWords(AT_TAWBAH_BUNDLE.vocabularyWords, 'بیزاری').length, 1);
    assert.equal(filterWords(AT_TAWBAH_BUNDLE.vocabularyWords, '78')[0].frameworkId, 78);
    assert.equal(filterWords(AT_TAWBAH_BUNDLE.vocabularyWords, '').length, 10);

    assert.equal(filterWords(AL_ANFAL_BUNDLE.vocabularyWords, 'مالِ غنیمت').length, 1);
    assert.equal(filterWords(AL_ANFAL_BUNDLE.vocabularyWords, '63')[0].frameworkId, 63);
    assert.equal(filterWords(AL_ANFAL_BUNDLE.vocabularyWords, '').length, 10);

    assert.equal(filterWords(AAL_IMRAN_BUNDLE.vocabularyWords, 'پختہ').length, 1);
    assert.equal(filterWords(AAL_IMRAN_BUNDLE.vocabularyWords, '36')[0].frameworkId, 36);
    assert.equal(filterWords(AAL_IMRAN_BUNDLE.vocabularyWords, '').length, 25);
  });

  it('scores Theory MCQ quiz selections accurately', () => {
    const mcqs = AL_ANFAL_BUNDLE.examMcqs;
    const selections: Record<string, number> = {
      [mcqs[0].id]: mcqs[0].correctIndex,
      [mcqs[1].id]: mcqs[1].correctIndex,
      [mcqs[2].id]: (mcqs[2].correctIndex + 1) % 4,
    };
    const result = scoreMcqQuiz(mcqs, selections);
    assert.equal(result.answeredCount, 3);
    assert.equal(result.correctCount, 2);
    assert.equal(result.totalQuestions, 10);
    assert.equal(result.percentage, 20);
  });
});

describe('PDF Page Slicing Logic', () => {
  it('returns single slice when sheet fits within one A4 page', () => {
    const slices = computePdfSliceRanges(800, 1000, () => false);
    assert.deepEqual(slices, [{ y: 0, height: 800 }]);
  });

  it('splits tall sheets cleanly at blank whitespace gaps without cutting text lines', () => {
    // Blank gap between rows 920..940 inside a 1800px canvas with max page height 1000
    const isBlank = (y: number) => y >= 920 && y <= 940;
    const slices = computePdfSliceRanges(1800, 1000, isBlank);
    assert.equal(slices.length, 2);
    assert.equal(slices[0].y, 0);
    assert.ok(slices[0].height >= 920 && slices[0].height <= 940);
    assert.equal(slices[1].y, slices[0].height);
    assert.equal(slices[1].y + slices[1].height, 1800);
  });

  it('avoids tiny orphan trailing slices by breaking earlier at a clean blank gap', () => {
    // Sheet is 1080px, maxSliceHeight is 1000 -> tail would be 80px (< 14% orphan threshold)
    // A blank gap exists at 800..820 so page 2 gets meaningful content (>= 260px)
    const isBlank = (y: number) => y >= 800 && y <= 820;
    const slices = computePdfSliceRanges(1080, 1000, isBlank);
    assert.equal(slices.length, 2);
    assert.ok(slices[0].height >= 800 && slices[0].height <= 820);
    assert.ok(slices[1].height >= 260);
    assert.equal(slices[1].y + slices[1].height, 1080);
  });

  it('keeps avoid-break blocks intact by breaking at the whitespace above them', () => {
    // Heading + body inside an avoid-break range [900..1060] with internal blank gap [940..960]
    // and clean gap above it [860..890]. Break should happen in [860..890], not [940..960].
    const isBlank = (y: number) => (y >= 940 && y <= 960) || (y >= 860 && y <= 890);
    const slices = computePdfSliceRanges(1600, 1000, isBlank, [{ top: 900, bottom: 1060 }]);
    assert.equal(slices.length, 2);
    assert.ok(slices[0].height >= 860 && slices[0].height <= 890);
    assert.equal(slices[1].y, slices[0].height);
    assert.equal(slices[1].y + slices[1].height, 1600);
  });
});

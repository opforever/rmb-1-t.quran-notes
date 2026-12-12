import {
  ExamMCQ,
  PaperBlueprint,
  TopicNote,
  VocabWord,
} from '../types/notes';

export function filterTopics(topics: TopicNote[], query: string): TopicNote[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return topics;
  }
  return topics.filter((topic) => {
    const searchable = [
      topic.title,
      topic.ayahRange,
      ...topic.possibleQuestions,
      ...topic.backgroundParagraphs,
      ...topic.worldlyBenefits,
      ...topic.hereafterBenefits,
      ...topic.neglectHarms,
      topic.conclusionText,
      ...topic.sections.flatMap((sec) => [
        sec.heading,
        sec.introText ?? '',
        ...(sec.paragraphs ?? []),
        ...(sec.bullets?.map((b) => `${b.lead ?? ''} ${b.text}`) ?? []),
        ...(sec.verses?.map((v) => `${v.ayahRef} ${v.arabic} ${v.translation}`) ?? []),
      ]),
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(normalized);
  });
}

export function filterWords(words: VocabWord[], query: string): VocabWord[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return words;
  }
  return words.filter(
    (word) =>
      word.arabic.toLowerCase().includes(normalized) ||
      word.urduMeaning.toLowerCase().includes(normalized) ||
      String(word.frameworkId).includes(normalized) ||
      String(word.localId).includes(normalized)
  );
}

export function computePaperMarksTotal(blueprint: PaperBlueprint): {
  partsTotal: number;
  cognitivePercentageSum: number;
  isConsistent: boolean;
} {
  const partsTotal = blueprint.parts.reduce((acc, part) => acc + part.totalMarks, 0);
  const cognitivePercentageSum = blueprint.cognitiveLevels.reduce(
    (acc, lvl) => acc + lvl.percentage,
    0
  );
  return {
    partsTotal,
    cognitivePercentageSum,
    isConsistent: partsTotal === blueprint.totalMarks && cognitivePercentageSum === 100,
  };
}

export function scoreMcqQuiz(
  questions: ExamMCQ[],
  selections: Record<string, number>
): {
  answeredCount: number;
  correctCount: number;
  totalQuestions: number;
  percentage: number;
} {
  let answeredCount = 0;
  let correctCount = 0;
  for (const q of questions) {
    const selected = selections[q.id];
    if (typeof selected === 'number') {
      answeredCount += 1;
      if (selected === q.correctIndex) {
        correctCount += 1;
      }
    }
  }
  const totalQuestions = questions.length;
  const percentage =
    totalQuestions === 0 ? 0 : Math.round((correctCount / totalQuestions) * 100);
  return {
    answeredCount,
    correctCount,
    totalQuestions,
    percentage,
  };
}

export interface TazeemiViolation {
  rule: string;
  snippet: string;
}

const FORBIDDEN_PATTERNS: { rule: string; regex: RegExp }[] = [
  {
    rule: 'Abbreviated Sallallahu symbol (ﷺ) must be written in full as خاتم النبیین صلی اللہ علیہ وعلیٰ آلہ واصحابہ وسلم',
    regex: /ﷺ/,
  },
  {
    rule: 'Abbreviated (صلم) or (صلعم) is prohibited',
    regex: /صلعم|صلم/,
  },
  {
    rule: 'Bare Alayhi As-Salam symbol (ؑ) is prohibited; write علیہ السلام',
    regex: /ؑ/,
  },
  {
    rule: 'Bare Radi Allahu Anhu symbol (ؓ) is prohibited; write رضی اللہ تعالیٰ عنہ/عنہا',
    regex: /ؓ/,
  },
  {
    rule: 'Bare Rahmatullah symbol (ؒ) is prohibited; write رحمۃ اللہ تعالیٰ علیہ',
    regex: /ؒ/,
  },
  {
    rule: 'Abbreviated (رض) is prohibited',
    regex: /\(\s*رض\s*\)/,
  },
  {
    rule: 'Parenthetical (ص) abbreviation is prohibited',
    regex: /\(\s*ص\s*\)/,
  },
  {
    rule: 'Mentioning مکہ without مکرمہ (مکہ مکرمہ) is prohibited',
    regex: /مکہ(?!\s*مکرمہ)/,
  },
  {
    rule: 'Mentioning مدینہ without منورہ (مدینہ منورہ) is prohibited',
    regex: /مدینہ(?!\s*منورہ)/,
  },
  {
    rule: 'Mentioning رمضان without المبارک (رمضان المبارک) is prohibited',
    regex: /رمضان(?!\s*المبارک)/,
  },
  {
    rule: 'Mentioning قرآن without مجید (قرآن مجید) or کریمہ/کریم is prohibited in prose',
    regex: /(?:^|\s)قرآن(?!\s*(?:مجید|کریم|پاک))(?![ی])/,
  },
  {
    rule: 'Mentioning حدیث without مبارکہ/نبوی is prohibited in prose',
    regex: /(?:^|\s)حدیث(?!\s*(?:مبارکہ|مبارک|نبوی|شریف))/,
  },
];

export function auditTazeemiCompliance(texts: string[]): TazeemiViolation[] {
  const violations: TazeemiViolation[] = [];
  for (const text of texts) {
    for (const pattern of FORBIDDEN_PATTERNS) {
      const match = text.match(pattern.regex);
      if (match) {
        const idx = match.index ?? 0;
        const snippet = text.slice(Math.max(0, idx - 20), Math.min(text.length, idx + 30));
        violations.push({
          rule: pattern.rule,
          snippet,
        });
      }
    }
  }
  return violations;
}

export function extractAllUrduProse(
  topics: TopicNote[],
  extraStrings: string[] = []
): string[] {
  const collected: string[] = [...extraStrings];
  for (const t of topics) {
    collected.push(
      t.title,
      t.questionPromptHeader,
      ...t.possibleQuestions,
      ...t.backgroundParagraphs,
      t.benefitsTitle,
      ...t.worldlyBenefits,
      ...t.hereafterBenefits,
      t.neglectHarmsTitle,
      ...t.neglectHarms,
      t.conclusionTitle,
      t.conclusionText
    );
    for (const s of t.sections) {
      collected.push(s.heading);
      if (s.introText) collected.push(s.introText);
      if (s.explanationHeading) collected.push(s.explanationHeading);
      if (s.paragraphs) collected.push(...s.paragraphs);
      if (s.bullets) {
        for (const b of s.bullets) {
          if (b.lead) collected.push(b.lead);
          collected.push(b.text);
        }
      }
      if (s.verses) {
        for (const v of s.verses) {
          collected.push(v.translation);
        }
      }
      if (s.hadithRef) {
        collected.push(s.hadithRef.label, s.hadithRef.text, s.hadithRef.citation);
      }
    }
  }
  return collected;
}

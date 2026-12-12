import { useState } from 'react';
import { CheckCircle2, Eye, EyeOff, RotateCcw, XCircle } from 'lucide-react';
import { SurahBundle } from '../types/notes';
import { scoreMcqQuiz } from '../utils/notesHelpers';

interface TheoryPracticeViewProps {
  surah: SurahBundle;
  onJumpToTopic: (topicId: string) => void;
}

type PracticeTab = 'mcq' | 'srq' | 'comprehension' | 'erq';

export function TheoryPracticeView({ surah, onJumpToTopic }: TheoryPracticeViewProps) {
  const [activeTab, setActiveTab] = useState<PracticeTab>('mcq');
  const [mcqSelections, setMcqSelections] = useState<Record<string, number>>({});
  const [mcqSubmitted, setMcqSubmitted] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [vocabQuizRevealed, setVocabQuizRevealed] = useState<Record<number, boolean>>({});

  const quizResult = scoreMcqQuiz(surah.examMcqs, mcqSelections);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Sample 5 vocabulary drill matching Part II (ب) format (5 x 1 = 5 marks)
  const vocabSampleFive = surah.vocabQuizSampleIndices
    .map((idx) => surah.vocabularyWords[idx])
    .filter(Boolean);

  return (
    <div className="space-y-6">
      {/* Header Summary of Theory SLOs */}
      <section className="a4-sheet p-5 sm:p-8">
        <div className="border-b border-[#E5E7EB] pb-4">
          <h2 className="font-urdu text-2xl font-bold text-[#B91C1C]">
            نظریاتی امتحان مشق — {surah.coverInfo.surahTitle} (کل 50 نمبر کا بورڈ معیار)
          </h2>
          <p className="mt-1 font-urdu text-sm text-[#374151]">
            یہ حصہ خالصتاً سالانہ تحریری (Theory) پرچے کے حاصلاتِ تعلّم (SLOs I-11-A-01 تا I-11-A-05) کی تیاری کے لیے مرتب کیا گیا ہے۔
          </p>
        </div>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {surah.theorySlos.map((slo) => (
            <div key={slo.code} className="border border-[#E5E7EB] bg-[#FAF8F4] p-3">
              <span className="font-ui text-xs font-bold text-[#1D4ED8]">
                {slo.code}
              </span>
              <p className="mt-1 font-urdu-tight text-xs text-[#111827]">
                {slo.title}
              </p>
            </div>
          ))}
        </div>

        {/* Practice Sub-Tabs */}
        <div className="mt-6 flex flex-wrap border border-[#D6D3CD] bg-[#FAF8F4]">
          <button
            type="button"
            onClick={() => setActiveTab('mcq')}
            className={`px-4 py-2 font-urdu-tight text-sm transition-colors ${
              activeTab === 'mcq'
                ? 'bg-[#1D4ED8] font-bold text-white'
                : 'text-[#1F2937] hover:bg-white'
            }`}
          >
            حصہ اول: معروضی سوالات (MCQs)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('srq')}
            className={`border-r border-[#D6D3CD] px-4 py-2 font-urdu-tight text-sm transition-colors ${
              activeTab === 'srq'
                ? 'bg-[#1D4ED8] font-bold text-white'
                : 'text-[#1F2937] hover:bg-white'
            }`}
          >
            حصہ دوم (الف و ب): مختصر سوالات و الفاظ
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('comprehension')}
            className={`border-r border-[#D6D3CD] px-4 py-2 font-urdu-tight text-sm transition-colors ${
              activeTab === 'comprehension'
                ? 'bg-[#1D4ED8] font-bold text-white'
                : 'text-[#1F2937] hover:bg-white'
            }`}
          >
            حصہ دوم (ج): آیاتِ قرآنیہ فہم سوالات
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('erq')}
            className={`border-r border-[#D6D3CD] px-4 py-2 font-urdu-tight text-sm transition-colors ${
              activeTab === 'erq'
                ? 'bg-[#1D4ED8] font-bold text-white'
                : 'text-[#1F2937] hover:bg-white'
            }`}
          >
            حصہ سوم: تفصیلی سوالات (8 نمبر خاکہ)
          </button>
        </div>
      </section>

      {/* TAB 1: MCQS */}
      {activeTab === 'mcq' && (
        <section className="a4-sheet p-5 sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] pb-4">
            <div>
              <h3 className="font-urdu text-xl font-bold text-[#B91C1C]">
                معروضی سوالات کی مشق (10 سوالات — SLO 01 & 02)
              </h3>
              <p className="font-urdu-tight text-xs text-[#4B5563]">
                درست جواب منتخب کر کے "نتیجہ چیک کریں" پر کلک کریں۔
              </p>
            </div>
            <div className="flex items-center gap-2">
              {mcqSubmitted && (
                <span className="border border-[#15803D] bg-[#F0FDF4] px-3 py-1.5 font-urdu-tight text-sm font-bold text-[#15803D]">
                  اسکور: {quizResult.correctCount} / {quizResult.totalQuestions} ({quizResult.percentage}%)
                </span>
              )}
              <button
                type="button"
                onClick={() => setMcqSubmitted(true)}
                className="border border-[#B91C1C] bg-[#B91C1C] px-4 py-1.5 font-urdu-tight text-sm font-semibold text-white hover:bg-[#991B1B]"
              >
                نتیجہ چیک کریں
              </button>
              <button
                type="button"
                onClick={() => {
                  setMcqSelections({});
                  setMcqSubmitted(false);
                }}
                className="flex items-center gap-1 border border-[#D6D3CD] bg-white px-3 py-1.5 font-urdu-tight text-sm text-[#374151] hover:bg-[#F3F4F6]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>دوبارہ</span>
              </button>
            </div>
          </div>

          <div className="space-y-5">
            {surah.examMcqs.map((q, idx) => {
              const selected = mcqSelections[q.id];
              const isCorrect = selected === q.correctIndex;
              return (
                <div key={q.id} className="border border-[#E5E7EB] bg-[#FCFBF8] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4B5563]">
                    <span className="font-urdu-tight font-semibold text-[#1D4ED8]">
                      {q.sourceTag}
                    </span>
                    <span className="font-ui font-medium">{q.slo}</span>
                  </div>
                  <p className="mt-1.5 font-urdu text-base font-bold text-[#111827]">
                    {idx + 1}۔ {q.question}
                  </p>

                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, optIdx) => {
                      const chosen = selected === optIdx;
                      let optionStyle =
                        'border-[#D6D3CD] bg-white text-[#111827] hover:bg-[#F3F4F6]';
                      if (mcqSubmitted) {
                        if (optIdx === q.correctIndex) {
                          optionStyle =
                            'border-[#15803D] bg-[#F0FDF4] font-bold text-[#15803D]';
                        } else if (chosen && optIdx !== q.correctIndex) {
                          optionStyle =
                            'border-[#B91C1C] bg-[#FEF2F2] text-[#B91C1C]';
                        }
                      } else if (chosen) {
                        optionStyle =
                          'border-[#1D4ED8] bg-[#EFF6FF] font-bold text-[#1D4ED8]';
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() =>
                            setMcqSelections((prev) => ({ ...prev, [q.id]: optIdx }))
                          }
                          className={`flex items-center justify-between border px-3 py-2 text-right font-urdu-tight text-sm transition-colors ${optionStyle}`}
                        >
                          <span>{opt}</span>
                          {mcqSubmitted && optIdx === q.correctIndex && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15803D]" />
                          )}
                          {mcqSubmitted && chosen && optIdx !== q.correctIndex && (
                            <XCircle className="h-4 w-4 shrink-0 text-[#B91C1C]" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {mcqSubmitted && (
                    <p
                      className={`mt-2.5 font-urdu-tight text-xs ${
                        isCorrect ? 'text-[#15803D]' : 'text-[#374151]'
                      }`}
                    >
                      <strong>وضاحت: </strong>
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 2: SRQ ALIF + BAA VOCAB DRILL */}
      {activeTab === 'srq' && (
        <div className="space-y-6">
          <section className="a4-sheet p-5 sm:p-8">
            <h3 className="border-b border-[#E5E7EB] pb-3 font-urdu text-xl font-bold text-[#B91C1C]">
              حصہ دوم (الف): تعارف و شانِ نزول سے مختصر سوالات (2 نمبر فی سوال)
            </h3>
            <div className="mt-4 space-y-4">
              {surah.examSrqsAlif.map((item, idx) => {
                const isOpen = Boolean(revealedIds[item.id]);
                return (
                  <div key={item.id} className="border border-[#E5E7EB] bg-[#FCFBF8] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-urdu-tight text-xs font-semibold text-[#1D4ED8]">
                        {item.partLabel}
                      </span>
                      <span className="font-urdu-tight text-xs text-[#4B5563]">
                        نمبر: {item.marks} | {item.slo}
                      </span>
                    </div>
                    <p className="mt-1.5 font-urdu text-base font-bold text-[#111827]">
                      {idx + 1}۔ {item.question}
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleReveal(item.id)}
                      className="mt-3 flex items-center gap-1.5 border border-[#D6D3CD] bg-white px-3 py-1 font-urdu-tight text-xs font-semibold text-[#1D4ED8] hover:bg-[#EFF6FF]"
                    >
                      {isOpen ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" />
                          <span>معیاری جواب چھپائیں</span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" />
                          <span>معیاری جواب دیکھیں</span>
                        </>
                      )}
                    </button>
                    {isOpen && (
                      <div className="mt-3 border-t border-[#E5E7EB] pt-3">
                        <ul className="list-disc space-y-1 pr-5 font-urdu text-sm text-[#111827]">
                          {item.modelAnswer.map((line, lIdx) => (
                            <li key={lIdx}>{line}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Part II (Baa) 5-Word Drill */}
          <section className="a4-sheet p-5 sm:p-8">
            <h3 className="border-b border-[#E5E7EB] pb-3 font-urdu text-xl font-bold text-[#1D4ED8]">
              حصہ دوم (ب): منتخب قرآنی الفاظ کے معانی (5 نمبر کی مشق)
            </h3>
            <p className="mt-2 font-urdu-tight text-xs text-[#4B5563]">
              اپنے ذہن میں معنی سوچ کر ہر لفظ پر کلک کر کے تصدیق کریں:
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-5">
              {vocabSampleFive.map((w) => {
                const revealed = Boolean(vocabQuizRevealed[w.frameworkId]);
                return (
                  <button
                    key={w.frameworkId}
                    type="button"
                    onClick={() =>
                      setVocabQuizRevealed((prev) => ({
                        ...prev,
                        [w.frameworkId]: !prev[w.frameworkId],
                      }))
                    }
                    className="border border-[#D6D3CD] bg-[#FAF8F4] p-4 text-center transition-colors hover:border-[#B91C1C]"
                  >
                    <p className="font-arabic text-2xl font-bold text-[#B91C1C]">
                      {w.arabic}
                    </p>
                    <p className="mt-2 font-urdu-tight text-sm font-semibold text-[#111827]">
                      {revealed ? w.urduMeaning : 'معنی دیکھنے کے لیے کلک کریں'}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: VERSE COMPREHENSION (PART II JEEM) */}
      {activeTab === 'comprehension' && (
        <section className="a4-sheet p-5 sm:p-8">
          <h3 className="border-b border-[#E5E7EB] pb-3 font-urdu text-xl font-bold text-[#B91C1C]">
            حصہ دوم (ج): آیات اور با محاورہ ترجمے پر مبنی فہم سوالات (1+2 = 3 نمبر فی آیت)
          </h3>

          <div className="mt-5 space-y-6">
            {surah.verseComprehensionItems.map((item) => {
              const isOpen = Boolean(revealedIds[item.id]);
              return (
                <div key={item.id} className="border border-[#D6D3CD] bg-[#FCFBF8] p-5">
                  <p className="font-urdu-tight text-xs font-bold text-[#1D4ED8]">
                    {item.ayahRef} ({item.slo})
                  </p>
                  <p className="mt-2 font-arabic text-2xl text-[#111827]">
                    {item.arabic}
                  </p>
                  <p className="mt-2 font-urdu text-base text-[#111827]">
                    <strong className="text-[#1D4ED8]">ترجمہ: </strong>
                    {item.idiomaticTranslation}
                  </p>

                  <div className="mt-4 space-y-2 border-t border-[#E5E7EB] pt-3">
                    {item.subQuestions.map((sq) => (
                      <div key={sq.label}>
                        <p className="font-urdu text-sm font-bold text-[#B91C1C]">
                          ({sq.label}) {sq.question}{' '}
                          <span className="font-urdu-tight text-xs text-[#4B5563]">
                            ({sq.marks} نمبر)
                          </span>
                        </p>
                        {isOpen && (
                          <p className="mt-1 font-urdu text-sm text-[#111827]">
                            <strong className="text-[#15803D]">جواب: </strong>
                            {sq.answer}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleReveal(item.id)}
                    className="mt-3 flex items-center gap-1.5 border border-[#D6D3CD] bg-white px-3 py-1 font-urdu-tight text-xs font-semibold text-[#1D4ED8] hover:bg-[#EFF6FF]"
                  >
                    {isOpen ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        <span>جوابات چھپائیں</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        <span>جوابات دیکھیں</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 4: ERQ OUTLINES (PART III) */}
      {activeTab === 'erq' && (
        <section className="a4-sheet p-5 sm:p-8">
          <h3 className="border-b border-[#E5E7EB] pb-3 font-urdu text-xl font-bold text-[#B91C1C]">
            حصہ سوم: تفصیلی جواب والے سوالات (ERQs — 8 نمبر فی سوال)
          </h3>
          <p className="mt-2 font-urdu-tight text-xs text-[#4B5563]">
            ہر تفصیلی سوال کے اہم نکات اور نمبروں کی تقسیم (Rubric) نیچے دی گئی ہے؛ مکمل تحریری جواب کے لیے متعلقہ نوٹس کا مطالعہ کریں۔
          </p>

          <div className="mt-5 space-y-5">
            {surah.erqOutlines.map((erq, idx) => (
              <div key={erq.id} className="border border-[#D6D3CD] bg-[#FCFBF8] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-urdu-tight text-xs font-bold text-[#1D4ED8]">
                    سوال نمبر {idx + 1} • {erq.marksBreakdown}
                  </span>
                  <span className="font-ui text-xs text-[#4B5563]">{erq.slo}</span>
                </div>
                <p className="mt-2 font-urdu text-lg font-bold text-[#B91C1C]">
                  {erq.question}
                </p>

                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {erq.rubricPoints.map((rubric, rIdx) => (
                    <div key={rIdx} className="border border-[#E5E7EB] bg-white p-3.5">
                      <h4 className="font-urdu text-sm font-bold text-[#1D4ED8]">
                        {rubric.criterion} ({rubric.marks} نمبر)
                      </h4>
                      <ul className="mt-2 list-disc space-y-1 pr-5 font-urdu text-sm text-[#111827]">
                        {rubric.keyPoints.map((kp, kIdx) => (
                          <li key={kIdx}>{kp}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onJumpToTopic(erq.linkedTopicId)}
                  className="mt-4 border border-[#1E293B] bg-[#1E293B] px-3.5 py-1.5 font-urdu-tight text-xs font-semibold text-white hover:bg-[#0F172A]"
                >
                  متعلقہ مکمل تفصیلی نوٹس کھولیں
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

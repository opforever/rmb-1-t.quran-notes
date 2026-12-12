import { PAPER_BLUEPRINT } from '../data/surahRegistry';
import { CoverInfo, SurahBundle, TopicNote, VocabWord } from '../types/notes';

interface NotesDocumentViewProps {
  surah: SurahBundle;
  topics: TopicNote[];
  searchQuery: string;
  fontScale: 'normal' | 'large';
}

function SheetHeader({
  coverInfo,
  pageLabel,
}: {
  coverInfo: CoverInfo;
  pageLabel?: string;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-start justify-between gap-2 border-b border-[#E5E7EB] pb-2.5 text-[11px] text-[#4B5563] sm:flex-nowrap sm:gap-6">
      <div className="min-w-0 font-urdu-tight sm:shrink-0 sm:whitespace-nowrap">
        {pageLabel ? (
          <span>{pageLabel}</span>
        ) : (
          <span>
            {coverInfo.surahTitle} ({coverInfo.revelationType})
          </span>
        )}
      </div>
      <div className="min-w-0 space-y-0.5 text-left font-urdu-tight sm:shrink-0 sm:whitespace-nowrap">
        <p>{coverInfo.headerLeftLine1}</p>
        <p>{coverInfo.headerLeftLine2}</p>
        <p className="text-[#6B7280]">{coverInfo.headerLeftLine3}</p>
      </div>
    </div>
  );
}

function SheetFooter({ pageNumber }: { pageNumber: number }) {
  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E7EB] pt-2.5 pb-1 text-xs text-[#6B7280] sm:flex-nowrap sm:gap-4">
      <span className="font-urdu-tight sm:shrink-0 sm:whitespace-nowrap">
        گیارہویں جماعت — نظریاتی نصاب (Theory)
      </span>
      <span className="shrink-0 font-ui font-semibold text-[#111827]">{pageNumber}</span>
    </div>
  );
}

function buildFourPairRows(words: VocabWord[]): (VocabWord | null)[][] {
  const rows: (VocabWord | null)[][] = [];
  for (let i = 0; i < words.length; i += 4) {
    const chunk: (VocabWord | null)[] = [
      words[i] ?? null,
      words[i + 1] ?? null,
      words[i + 2] ?? null,
      words[i + 3] ?? null,
    ];
    rows.push(chunk);
  }
  return rows;
}

export function NotesDocumentView({
  surah,
  topics,
  searchQuery,
  fontScale,
}: NotesDocumentViewProps) {
  const { coverInfo, introDocument, selectedTopicsIndex, vocabularyWords } = surah;
  const proseSizeClass = fontScale === 'large' ? 'text-[17px]' : 'text-[15px]';
  const arabicSizeClass = fontScale === 'large' ? 'text-[25px]' : 'text-[22px]';
  const vocabRows = buildFourPairRows(vocabularyWords);
  const showOverviewPages = searchQuery.trim().length === 0;

  return (
    <div id="notes-document-root" className="min-w-0 max-w-full space-y-8 print:space-y-0">
      {/* PAGE 1: COVER SHEET */}
      {showOverviewPages && (
        <section
          id="sheet-cover"
          className="a4-sheet min-w-0 max-w-full scroll-mt-24 px-4 py-6 sm:px-12 sm:py-12 print:min-h-[250mm]"
        >
          <SheetHeader coverInfo={coverInfo} pageLabel="سرِ ورق" />

          <div className="flex min-h-[480px] flex-col items-center justify-center gap-5 py-10 text-center sm:min-h-[640px]">
            <p className="font-urdu text-2xl font-bold text-[#0284C7] sm:text-3xl">
              {coverInfo.topLabel}
            </p>
            <p className="font-urdu text-3xl font-bold text-[#0284C7] sm:text-4xl">
              {coverInfo.courseLabel}
            </p>

            <h2 className="my-4 font-urdu text-3xl font-bold tracking-normal text-[#B91C1C] sm:whitespace-nowrap sm:text-5xl">
              {coverInfo.surahTitle}
            </h2>

            <p className="font-urdu text-2xl font-bold text-[#0284C7] sm:text-3xl">
              {coverInfo.statsLabel}
            </p>
            <p className="font-urdu text-2xl font-bold text-[#0284C7] sm:text-3xl">
              {coverInfo.revelationType}
            </p>
          </div>

          <SheetFooter pageNumber={1} />
        </section>
      )}

      {/* PAGE 2: PAPER BLUEPRINT BOX & SELECTED TOPICS INDEX */}
      {showOverviewPages && (
        <section
          id="sheet-blueprint"
          className="a4-sheet print-page-break min-w-0 max-w-full scroll-mt-24 px-4 py-6 sm:px-12 sm:py-10"
        >
          <SheetHeader coverInfo={coverInfo} pageLabel="پرچہ کا خاکہ اور فہرست" />

          <div className="paper-blueprint-box bg-[#FFFFFF] p-4 sm:p-5">
            <h2 className="mb-3 text-center font-urdu-tight text-lg font-bold text-[#111827] sm:text-xl">
              {PAPER_BLUEPRINT.title}
            </h2>

            <div className="space-y-3">
              {PAPER_BLUEPRINT.parts.map((part) => (
                <div key={part.id}>
                  <h3 className="font-urdu-tight text-sm font-bold text-[#111827] sm:text-base">
                    {part.heading}
                  </h3>
                  <ul className="mt-1 list-disc space-y-0.5 pr-6 font-urdu-tight text-[13px] text-[#1F2937]">
                    {part.bullets.map((b, idx) => (
                      <li key={idx}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-3 border-t border-[#CBD5E1] pt-2.5 font-urdu-tight text-xs text-[#374151]">
              <p className="font-semibold text-[#111827]">
                کل نمبر: {PAPER_BLUEPRINT.totalMarks} | دورانیہ: {PAPER_BLUEPRINT.duration}
              </p>
              <p className="mt-0.5">
                ذہنی سطح کی تقسیم (نظریاتی پرچہ):{' '}
                {PAPER_BLUEPRINT.cognitiveLevels
                  .map((lvl) => `${lvl.label} ${lvl.percentage}% (${lvl.marksNote})`)
                  .join(' • ')}
              </p>
            </div>
          </div>

          <div className="mt-5">
            <h3 className="text-center font-urdu-tight text-xl font-bold text-[#0284C7] sm:text-2xl">
              {coverInfo.surahTitle} کے منتخب مضامین
            </h3>
            <ol
              className={
                selectedTopicsIndex.length > 6
                  ? 'mx-auto mt-3 grid max-w-3xl grid-cols-1 gap-x-6 gap-y-1.5 pr-4 font-urdu text-[14px] font-semibold text-[#111827] sm:grid-cols-2 print:grid-cols-2'
                  : 'mx-auto mt-3 max-w-2xl space-y-2 pr-4 font-urdu text-[15px] font-semibold text-[#111827]'
              }
            >
              {selectedTopicsIndex.map((title, idx) => (
                <li key={idx} className="flex items-baseline gap-2.5">
                  <span className="shrink-0 font-ui text-sm font-bold text-[#B91C1C]">
                    {idx + 1}.
                  </span>
                  <span>{title}</span>
                </li>
              ))}
            </ol>
          </div>

          <SheetFooter pageNumber={2} />
        </section>
      )}

      {/* PAGE 3: SELECTED VOCABULARY TABLE */}
      {showOverviewPages && (
        <section
          id="sheet-vocab"
          className="a4-sheet print-page-break min-w-0 max-w-full scroll-mt-24 px-4 py-6 sm:px-10 sm:py-10"
        >
          <SheetHeader
            coverInfo={coverInfo}
            pageLabel={`منتخب الفاظ معانی (${surah.vocabRangeLabel})`}
          />

          <h2 className="mb-5 text-center font-urdu text-2xl font-bold text-[#B91C1C] sm:text-3xl">
            {coverInfo.surahTitle} کے منتخب الفاظ معانی
          </h2>

          <div className="w-full max-w-full overflow-x-auto md:overflow-visible">
            <table className="w-full min-w-[560px] table-fixed border-collapse border border-[#1F2937] text-center md:min-w-0">
              <thead>
                <tr className="bg-[#FAF8F4]">
                  {[0, 1, 2, 3].flatMap((col) => [
                    <th
                      key={`h-ar-${col}`}
                      className="border border-[#1F2937] px-1 py-2 font-urdu-tight text-xs font-bold text-[#111827] sm:text-sm"
                    >
                      الفاظ
                    </th>,
                    <th
                      key={`h-mn-${col}`}
                      className="border border-[#1F2937] px-1 py-2 font-urdu-tight text-xs font-bold text-[#111827] sm:text-sm"
                    >
                      معنی
                    </th>,
                  ])}
                </tr>
              </thead>
              <tbody>
                {vocabRows.map((row, rIdx) => (
                  <tr key={rIdx} className="even:bg-[#FCFBF9]">
                    {row.flatMap((word, cIdx) =>
                      word
                        ? [
                            <td
                              key={`${rIdx}-${cIdx}-ar`}
                              className="border border-[#1F2937] px-1 py-2 text-center align-middle"
                            >
                              <div className="font-arabic text-[15px] font-bold text-[#B91C1C] sm:text-[17px]">
                                {word.arabic}
                              </div>
                              <div className="font-ui text-[9px] text-[#6B7280]">
                                ({word.frameworkId})
                              </div>
                            </td>,
                            <td
                              key={`${rIdx}-${cIdx}-mn`}
                              className="border border-[#1F2937] px-1 py-2 text-center align-middle font-urdu-tight text-[11px] font-medium text-[#111827] sm:text-[12px]"
                            >
                              {word.urduMeaning}
                            </td>,
                          ]
                        : [
                            <td
                              key={`${rIdx}-${cIdx}-ar-empty`}
                              className="border border-[#1F2937] px-1 py-2"
                            >
                              &nbsp;
                            </td>,
                            <td
                              key={`${rIdx}-${cIdx}-mn-empty`}
                              className="border border-[#1F2937] px-1 py-2"
                            >
                              &nbsp;
                            </td>,
                          ]
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 font-urdu-tight text-xs text-[#4B5563]">
            نوٹ: قوسین میں دیے گئے نمبر ({surah.vocabRangeLabel}) نصاب کے کل 80 منتخب قرآنی الفاظ کی ترتیب کے مطابق ہیں۔
          </p>

          <SheetFooter pageNumber={3} />
        </section>
      )}

      {/* PAGES 4–6: FULL SURAH INTRODUCTION */}
      {showOverviewPages && (
        <section
          id="sheet-intro"
          className="a4-sheet print-page-break min-w-0 max-w-full scroll-mt-24 px-4 py-6 sm:px-12 sm:py-10"
        >
          <SheetHeader
            coverInfo={coverInfo}
            pageLabel={`${coverInfo.surahTitle} — تعارف و فضائل`}
          />

          <div className="text-center">
            <h2 className="font-urdu text-3xl font-bold text-[#0284C7] sm:text-4xl">
              {introDocument.title}
            </h2>
            <p className="mt-1 font-urdu text-base font-bold text-[#B91C1C] sm:text-lg">
              {introDocument.subtitle}
            </p>
          </div>

          {/* 1. Basic Intro */}
          <div className="mt-6">
            <h3 className="pdf-keep-with-next font-urdu text-lg font-bold text-[#B91C1C]">
              {introDocument.basicIntro.heading}
            </h3>
            <ul className={`mt-2.5 list-disc space-y-2.5 pr-6 font-urdu text-[#111827] ${proseSizeClass}`}>
              {introDocument.basicIntro.bullets.map((item, idx) => (
                <li key={idx}>
                  <strong className="font-bold text-[#1D4ED8]">{item.lead} </strong>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 2. Famous Verses */}
          <div className="mt-6 space-y-3">
            {introDocument.famousVerses.items.length > 0 ? (
              <div className="print-avoid-break space-y-2.5">
                <h3 className="font-urdu text-lg font-bold text-[#B91C1C]">
                  {introDocument.famousVerses.heading}
                </h3>
                {(() => {
                  const verse = introDocument.famousVerses.items[0];
                  return (
                    <div className="border border-[#E5E7EB] bg-[#FCFBF8] p-3.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-urdu text-sm font-bold text-[#1D4ED8]">
                          1۔ {verse.name}
                        </span>
                        <span className="shrink-0 whitespace-nowrap font-urdu-tight text-xs font-semibold text-[#B91C1C]">
                          {verse.ayahRef}
                        </span>
                      </div>
                      {verse.arabicSnippet && (
                        <p className={`mt-2.5 pb-1 font-arabic text-[#111827] ${arabicSizeClass}`}>
                          {verse.arabicSnippet}
                        </p>
                      )}
                      <p className={`mt-3.5 font-urdu text-[#1F2937] ${proseSizeClass}`}>
                        {verse.summary}
                      </p>
                    </div>
                  );
                })()}
              </div>
            ) : (
              <h3 className="pdf-keep-with-next font-urdu text-lg font-bold text-[#B91C1C]">
                {introDocument.famousVerses.heading}
              </h3>
            )}

            {introDocument.famousVerses.items.slice(1).map((verse, idx) => (
              <div
                key={idx + 1}
                className="print-avoid-break border border-[#E5E7EB] bg-[#FCFBF8] p-3.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-urdu text-sm font-bold text-[#1D4ED8]">
                    {idx + 2}۔ {verse.name}
                  </span>
                  <span className="shrink-0 whitespace-nowrap font-urdu-tight text-xs font-semibold text-[#B91C1C]">
                    {verse.ayahRef}
                  </span>
                </div>
                {verse.arabicSnippet && (
                  <p className={`mt-2.5 pb-1 font-arabic text-[#111827] ${arabicSizeClass}`}>
                    {verse.arabicSnippet}
                  </p>
                )}
                <p className={`mt-3.5 font-urdu text-[#1F2937] ${proseSizeClass}`}>
                  {verse.summary}
                </p>
              </div>
            ))}
          </div>

          {/* 3. Key Themes */}
          <div className="mt-6">
            <h3 className="pdf-keep-with-next font-urdu text-lg font-bold text-[#B91C1C]">
              {introDocument.keyThemesOverview.heading}
            </h3>
            <ul className={`mt-2.5 list-disc space-y-2.5 pr-6 font-urdu text-[#111827] ${proseSizeClass}`}>
              {introDocument.keyThemesOverview.items.map((theme, idx) => (
                <li key={idx}>
                  <strong className="font-bold text-[#1D4ED8]">{theme.title} </strong>
                  <span>{theme.detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Virtues in Hadith */}
          <div className="mt-6 space-y-3">
            {introDocument.virtuesInHadith.items.length > 0 ? (
              <div className="print-avoid-break space-y-2.5">
                <h3 className="font-urdu text-lg font-bold text-[#B91C1C]">
                  {introDocument.virtuesInHadith.heading}
                </h3>
                {(() => {
                  const hadith = introDocument.virtuesInHadith.items[0];
                  return (
                    <div className="border border-[#E5E7EB] bg-[#FFFFFF] p-3.5">
                      <h4 className="font-urdu text-base font-bold text-[#1D4ED8]">
                        {hadith.title}
                      </h4>
                      {hadith.arabicText && (
                        <p className={`mt-2.5 pb-1 font-arabic text-[#111827] ${arabicSizeClass}`}>
                          {hadith.arabicText}
                        </p>
                      )}
                      <p className={`mt-3.5 font-urdu text-[#111827] ${proseSizeClass}`}>
                        {hadith.urduText}
                      </p>
                      <p className="mt-2 font-urdu-tight text-xs font-semibold text-[#B91C1C]">
                        {hadith.citation}
                      </p>
                    </div>
                  );
                })()}
              </div>
            ) : (
              <h3 className="pdf-keep-with-next font-urdu text-lg font-bold text-[#B91C1C]">
                {introDocument.virtuesInHadith.heading}
              </h3>
            )}

            {introDocument.virtuesInHadith.items.slice(1).map((hadith, idx) => (
              <div
                key={idx + 1}
                className="print-avoid-break border border-[#E5E7EB] bg-[#FFFFFF] p-3.5"
              >
                <h4 className="font-urdu text-base font-bold text-[#1D4ED8]">
                  {hadith.title}
                </h4>
                {hadith.arabicText && (
                  <p className={`mt-2.5 pb-1 font-arabic text-[#111827] ${arabicSizeClass}`}>
                    {hadith.arabicText}
                  </p>
                )}
                <p className={`mt-3.5 font-urdu text-[#111827] ${proseSizeClass}`}>
                  {hadith.urduText}
                </p>
                <p className="mt-2 font-urdu-tight text-xs font-semibold text-[#B91C1C]">
                  {hadith.citation}
                </p>
              </div>
            ))}
          </div>

          {/* 5. Shan-e-Nuzool Examples */}
          <div className="mt-6 space-y-3">
            {introDocument.shanENuzoolExamples.items.length > 0 ? (
              <div className="print-avoid-break space-y-2.5">
                <h3 className="font-urdu text-lg font-bold text-[#B91C1C]">
                  {introDocument.shanENuzoolExamples.heading}
                </h3>
                {(() => {
                  const ex = introDocument.shanENuzoolExamples.items[0];
                  return (
                    <div>
                      <h4 className="font-urdu text-base font-bold text-[#1D4ED8]">
                        {ex.title}{' '}
                        <span className="font-urdu-tight text-xs font-semibold text-[#B91C1C]">
                          ({ex.ayahRef})
                        </span>
                      </h4>
                      <p className={`mt-1.5 font-urdu text-[#111827] ${proseSizeClass}`}>
                        {ex.context}
                      </p>
                    </div>
                  );
                })()}
              </div>
            ) : (
              <h3 className="pdf-keep-with-next font-urdu text-lg font-bold text-[#B91C1C]">
                {introDocument.shanENuzoolExamples.heading}
              </h3>
            )}

            {introDocument.shanENuzoolExamples.items.slice(1).map((ex, idx) => (
              <div key={idx + 1} className="print-avoid-break">
                <h4 className="font-urdu text-base font-bold text-[#1D4ED8]">
                  {ex.title}{' '}
                  <span className="font-urdu-tight text-xs font-semibold text-[#B91C1C]">
                    ({ex.ayahRef})
                  </span>
                </h4>
                <p className={`mt-1.5 font-urdu text-[#111827] ${proseSizeClass}`}>
                  {ex.context}
                </p>
              </div>
            ))}
          </div>

          {/* Summary Themes & Student Note */}
          <div className="mt-6 print-avoid-break border-t border-[#E5E7EB] pt-4">
            <h3 className="font-urdu text-lg font-bold text-[#B91C1C]">
              {introDocument.summaryThemes.heading}
            </h3>
            <ul className={`mt-2.5 list-disc space-y-2 pr-6 font-urdu text-[#111827] ${proseSizeClass}`}>
              {introDocument.summaryThemes.bullets.map((b, idx) => (
                <li key={idx}>{b}</li>
              ))}
            </ul>

            <p className="mt-4 border border-[#FECACA] bg-[#FEF2F2] p-3.5 font-urdu text-sm font-medium italic text-[#B91C1C]">
              {introDocument.studentNote}
            </p>
          </div>

          <SheetFooter pageNumber={4} />
        </section>
      )}

      {/* DETAILED TOPIC SHEETS */}
      {topics.length === 0 ? (
        <div className="a4-sheet min-w-0 max-w-full p-8 text-center">
          <p className="font-urdu text-lg font-semibold text-[#B91C1C]">
            آپ کی تلاش کے مطابق کوئی موضوع نہیں ملا۔
          </p>
          <p className="mt-1 font-urdu-tight text-sm text-[#4B5563]">
            {surah.searchPlaceholderHint}
          </p>
        </div>
      ) : (
        topics.map((topic, tIdx) => (
          <article
            key={topic.id}
            id={topic.id}
            className="a4-sheet print-page-break min-w-0 max-w-full scroll-mt-24 px-4 py-6 sm:px-12 sm:py-10"
          >
            <SheetHeader
              coverInfo={coverInfo}
              pageLabel={`منتخب مضمون ${topic.number} — ${topic.ayahRange}`}
            />

            {/* Blue Topic Title */}
            <header className="border-b border-[#E5E7EB] pb-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-urdu text-2xl font-bold text-[#0284C7] sm:text-3xl">
                  {topic.number}۔ {topic.title}
                </h2>
                <span className="font-urdu-tight text-xs font-semibold text-[#4B5563] sm:shrink-0 sm:whitespace-nowrap">
                  {topic.ayahRange}
                </span>
              </div>

              {/* Possible Board Questions with "یا" */}
              <div className="mt-3 border border-[#E5E7EB] bg-[#FCFBF8] p-3">
                <p className="font-urdu text-sm font-bold text-[#1D4ED8]">
                  {topic.questionPromptHeader}
                </p>
                <div className="mt-1.5 space-y-1">
                  {topic.possibleQuestions.map((q, qIdx) => (
                    <div key={qIdx}>
                      <p className="font-urdu text-base font-bold text-[#B91C1C]">
                        سوال: {q}
                      </p>
                      {qIdx < topic.possibleQuestions.length - 1 && (
                        <p className="my-0.5 text-center font-urdu-tight text-sm font-bold text-[#1D4ED8]">
                          یا
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </header>

            {/* Answer Body */}
            <div className="mt-4">
              <h3 className="pdf-keep-with-next font-urdu text-xl font-bold text-[#111827]">
                جواب:
              </h3>

              {/* Background */}
              <div className="mt-2.5">
                <h4 className="pdf-keep-with-next font-urdu text-lg font-bold text-[#B91C1C]">
                  {topic.backgroundTitle}:
                </h4>
                <div className={`mt-1.5 space-y-2.5 font-urdu text-[#111827] ${proseSizeClass}`}>
                  {topic.backgroundParagraphs.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>
              </div>

              {/* Thematic Sections */}
              <div className="mt-5 space-y-5">
                {topic.sections.map((section) => {
                  const firstVerse = section.verses?.[0];
                  const remainingVerses = section.verses?.slice(1) ?? [];
                  const headingColorClass =
                    section.headingColor === 'crimson'
                      ? 'text-[#B91C1C]'
                      : 'text-[#1D4ED8]';

                  return (
                    <section key={section.id} className="space-y-2.5">
                      {firstVerse ? (
                        <div className="print-avoid-break space-y-2">
                          <h4 className={`font-urdu text-lg font-bold ${headingColorClass}`}>
                            {section.heading}
                          </h4>
                          {section.introText && (
                            <p className={`font-urdu text-[#111827] ${proseSizeClass}`}>
                              {section.introText}
                            </p>
                          )}
                          <div className="border border-[#E5E7EB] bg-[#FAF8F4] p-3.5">
                            <div className="mb-1.5 flex items-center justify-between">
                              <span className="font-urdu-tight text-xs font-bold text-[#B91C1C]">
                                آیت ({firstVerse.ayahRef}):
                              </span>
                            </div>
                            <p className={`pb-1 font-arabic text-[#111827] ${arabicSizeClass}`}>
                              {firstVerse.arabic}
                            </p>
                            <p className={`mt-3.5 font-urdu text-[#111827] ${proseSizeClass}`}>
                              <strong className="font-bold text-[#1D4ED8]">ترجمہ: </strong>
                              {firstVerse.translation}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <>
                          <h4
                            className={`pdf-keep-with-next font-urdu text-lg font-bold ${headingColorClass}`}
                          >
                            {section.heading}
                          </h4>
                          {section.introText && (
                            <p
                              className={`pdf-keep-with-next font-urdu text-[#111827] ${proseSizeClass}`}
                            >
                              {section.introText}
                            </p>
                          )}
                        </>
                      )}

                      {/* Remaining Quranic Verses + Idiomatic Translation */}
                      {remainingVerses.map((verse, vIdx) => (
                        <div
                          key={vIdx + 1}
                          className="print-avoid-break border border-[#E5E7EB] bg-[#FAF8F4] p-3.5"
                        >
                          <div className="mb-1.5 flex items-center justify-between">
                            <span className="font-urdu-tight text-xs font-bold text-[#B91C1C]">
                              آیت ({verse.ayahRef}):
                            </span>
                          </div>
                          <p className={`pb-1 font-arabic text-[#111827] ${arabicSizeClass}`}>
                            {verse.arabic}
                          </p>
                          <p className={`mt-3.5 font-urdu text-[#111827] ${proseSizeClass}`}>
                            <strong className="font-bold text-[#1D4ED8]">ترجمہ: </strong>
                            {verse.translation}
                          </p>
                        </div>
                      ))}

                      {section.explanationHeading && (
                        <p className="pdf-keep-with-next font-urdu text-base font-bold text-[#1D4ED8]">
                          {section.explanationHeading}
                        </p>
                      )}

                      {section.bullets && (
                        <ul
                          className={`list-disc space-y-2 pr-6 font-urdu text-[#111827] ${proseSizeClass}`}
                        >
                          {section.bullets.map((bullet, bIdx) => (
                            <li key={bIdx}>
                              {bullet.lead && (
                                <strong className="font-bold text-[#111827]">
                                  {bullet.lead}{' '}
                                </strong>
                              )}
                              <span>{bullet.text}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {section.paragraphs &&
                        section.paragraphs.map((p, pIdx) => (
                          <p key={pIdx} className={`font-urdu text-[#111827] ${proseSizeClass}`}>
                            {p}
                          </p>
                        ))}

                      {section.hadithRef && (
                        <div className="print-avoid-break border border-[#E5E7EB] bg-[#FCFBF8] p-3.5">
                          <p className="font-urdu text-sm font-bold text-[#B91C1C]">
                            {section.hadithRef.label}
                          </p>
                          <p className={`mt-1.5 font-urdu text-[#111827] ${proseSizeClass}`}>
                            {section.hadithRef.text}
                          </p>
                          <p className="mt-2 font-urdu-tight text-xs font-semibold text-[#1D4ED8]">
                            {section.hadithRef.citation}
                          </p>
                        </div>
                      )}
                    </section>
                  );
                })}
              </div>

              {/* SLO I-11-A-05: Benefits & Harms of Neglect */}
              <div className="mt-5 space-y-3">
                <div className="print-avoid-break border border-[#D6D3CD] bg-[#FCFBF8] p-3.5">
                  <h4 className="font-urdu text-lg font-bold text-[#B91C1C]">
                    {topic.benefitsTitle}
                  </h4>

                  <div className="mt-2.5 grid gap-5 md:grid-cols-2">
                    <div>
                      <h5 className="font-urdu text-base font-bold text-[#1D4ED8]">
                        دنیاوی فوائد و ثمرات:
                      </h5>
                      <ul
                        className={`mt-1.5 list-disc space-y-2 pr-5 font-urdu text-[#111827] ${proseSizeClass}`}
                      >
                        {topic.worldlyBenefits.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h5 className="font-urdu text-base font-bold text-[#1D4ED8]">
                        اخروی فوائد و ثمرات:
                      </h5>
                      <ul
                        className={`mt-1.5 list-disc space-y-2 pr-5 font-urdu text-[#111827] ${proseSizeClass}`}
                      >
                        {topic.hereafterBenefits.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="print-avoid-break border border-[#D6D3CD] bg-[#FCFBF8] p-3.5">
                  <h5 className="font-urdu text-base font-bold text-[#B91C1C]">
                    {topic.neglectHarmsTitle}
                  </h5>
                  <ul
                    className={`mt-1.5 list-disc space-y-2 pr-5 font-urdu text-[#111827] ${proseSizeClass}`}
                  >
                    {topic.neglectHarms.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Conclusion */}
              <div className="mt-4 print-avoid-break">
                <h4 className="font-urdu text-lg font-bold text-[#1D4ED8]">
                  {topic.conclusionTitle}
                </h4>
                <p className={`mt-1 font-urdu text-[#111827] ${proseSizeClass}`}>
                  {topic.conclusionText}
                </p>
              </div>
            </div>

            <SheetFooter pageNumber={showOverviewPages ? 5 + tIdx : tIdx + 1} />
          </article>
        ))
      )}
    </div>
  );
}

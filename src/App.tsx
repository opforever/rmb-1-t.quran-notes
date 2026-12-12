import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { getSurahBundle, SURAH_BUNDLES } from './data/surahRegistry';
import { AppViewMode, SurahId } from './types/notes';
import { filterTopics, filterWords } from './utils/notesHelpers';
import { exportNotesToPdf } from './utils/pdfExport';
import { TopUtilityBar } from './components/TopUtilityBar';
import { DocumentSidebar } from './components/DocumentSidebar';
import { NotesDocumentView } from './components/NotesDocumentView';
import { TheoryPracticeView } from './components/TheoryPracticeView';

function loadCompletedMap(storageKey: string): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, boolean>;
  } catch {
    return {};
  }
}

function loadInitialCompletionState(): Record<SurahId, Record<string, boolean>> {
  return {
    'al-baqarah': loadCompletedMap(getSurahBundle('al-baqarah').storageKey),
    'aal-imran': loadCompletedMap(getSurahBundle('aal-imran').storageKey),
    'al-anfal': loadCompletedMap(getSurahBundle('al-anfal').storageKey),
    'at-tawbah': loadCompletedMap(getSurahBundle('at-tawbah').storageKey),
  };
}

export default function App() {
  const [activeSurahId, setActiveSurahId] = useState<SurahId>('al-baqarah');
  const [activeView, setActiveView] = useState<AppViewMode>('notes');
  const [searchQuery, setSearchQuery] = useState('');
  const [fontScale, setFontScale] = useState<'normal' | 'large'>('normal');
  const [activeAnchor, setActiveAnchor] = useState('sheet-cover');
  const [completedBySurah, setCompletedBySurah] = useState<
    Record<SurahId, Record<string, boolean>>
  >(loadInitialCompletionState);
  const [pdfProgress, setPdfProgress] = useState<{ current: number; total: number } | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const activeSurah = getSurahBundle(activeSurahId);
  const completedTopics = completedBySurah[activeSurahId] ?? {};

  useEffect(() => {
    document.title = `${activeSurah.coverInfo.surahTitle} مکمل نوٹس — گیارہویں جماعت (ترجمۃ القرآن المجید)`;
  }, [activeSurah.coverInfo.surahTitle]);

  const filteredTopics = filterTopics(activeSurah.topics, searchQuery);
  const filteredWords = filterWords(activeSurah.vocabularyWords, searchQuery);

  const completedCount = activeSurah.topics.filter((t) => completedTopics[t.id]).length;

  const handleSelectSurah = (id: SurahId) => {
    if (id === activeSurahId) return;
    setActiveSurahId(id);
    setSearchQuery('');
    setActiveAnchor('sheet-cover');
    setPdfError(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleToggleComplete = (topicId: string) => {
    const currentKey = activeSurah.storageKey;
    setCompletedBySurah((prev) => {
      const currentMap = prev[activeSurahId] ?? {};
      const nextMap = { ...currentMap, [topicId]: !currentMap[topicId] };
      try {
        window.localStorage.setItem(currentKey, JSON.stringify(nextMap));
      } catch {
        // Ignore storage errors in restricted environments
      }
      return {
        ...prev,
        [activeSurahId]: nextMap,
      };
    });
  };

  const handleJumpToSection = (anchorId: string) => {
    setActiveView('notes');
    setActiveAnchor(anchorId);
    setSearchQuery('');
    window.requestAnimationFrame(() => {
      const el = document.getElementById(anchorId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handlePrint = () => {
    if (activeView !== 'notes') {
      setActiveView('notes');
      setSearchQuery('');
      window.setTimeout(() => window.print(), 120);
    } else {
      window.print();
    }
  };

  const handleDownloadPdf = async () => {
    if (pdfProgress) return;
    setPdfError(null);

    if (activeView !== 'notes' || searchQuery.trim() !== '') {
      setActiveView('notes');
      setSearchQuery('');
      await new Promise<void>((resolve) => window.setTimeout(resolve, 150));
    }

    const totalExpectedSheets = 4 + activeSurah.topics.length;
    setPdfProgress({ current: 0, total: totalExpectedSheets });
    try {
      await exportNotesToPdf({
        sheetSelector: '#notes-document-root .a4-sheet',
        fileName: activeSurah.pdfFileName,
        onProgress: (current, total) => setPdfProgress({ current, total }),
      });
    } catch {
      setPdfError('PDF بنانے میں عارضی مسئلہ پیش آیا، براہِ کرم "پرنٹ" بٹن استعمال کریں۔');
    } finally {
      setPdfProgress(null);
    }
  };

  const handleChangeView = (view: AppViewMode) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#F4F1EA] text-[#111827]">
      <Analytics />
      <TopUtilityBar
        surahs={SURAH_BUNDLES}
        activeSurah={activeSurah}
        onSelectSurah={handleSelectSurah}
        activeView={activeView}
        onChangeView={handleChangeView}
        searchQuery={searchQuery}
        onChangeSearch={setSearchQuery}
        fontScale={fontScale}
        onToggleFontScale={() =>
          setFontScale((prev) => (prev === 'normal' ? 'large' : 'normal'))
        }
        onDownloadPdf={handleDownloadPdf}
        pdfProgress={pdfProgress}
        onPrint={handlePrint}
        completedCount={completedCount}
        totalTopicsCount={activeSurah.topics.length}
      />

      {pdfError && (
        <div
          role="alert"
          className="mx-auto mt-3 max-w-7xl px-4 sm:px-6 print:hidden"
        >
          <div className="flex items-center justify-between border border-[#B91C1C] bg-[#FEF2F2] px-4 py-2 font-urdu-tight text-xs text-[#B91C1C]">
            <span>{pdfError}</span>
            <button
              type="button"
              onClick={() => setPdfError(null)}
              className="font-bold underline"
            >
              بند کریں
            </button>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8 print:max-w-none print:p-0">
        {activeView === 'notes' && (
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
            <DocumentSidebar
              surahTitle={activeSurah.coverInfo.surahTitle}
              vocabRangeLabel={activeSurah.vocabRangeLabel}
              topics={activeSurah.topics}
              completedTopicIds={completedTopics}
              onToggleComplete={handleToggleComplete}
              activeAnchor={activeAnchor}
              onJumpToSection={handleJumpToSection}
            />
            <div className="min-w-0 flex-1">
              <NotesDocumentView
                surah={activeSurah}
                topics={filteredTopics}
                searchQuery={searchQuery}
                fontScale={fontScale}
              />
            </div>
          </div>
        )}

        {activeView === 'vocab' && (
          <section className="a4-sheet mx-auto max-w-5xl p-6 sm:p-10">
            <div className="border-b border-[#E5E7EB] pb-4 text-center">
              <h2 className="font-urdu text-2xl font-bold text-[#B91C1C] sm:text-3xl">
                {activeSurah.coverInfo.surahTitle} کے منتخب الفاظ معانی ({activeSurah.vocabRangeLabel})
              </h2>
              <p className="mt-1 font-urdu-tight text-sm text-[#4B5563]">
                امتحانی پرچے میں حصہ اول (2 معروضی) اور حصہ دوم ب (5 الفاظ = 5 نمبر) انہی منتخب الفاظ میں سے آتے ہیں۔
              </p>
            </div>

            {filteredWords.length === 0 ? (
              <p className="py-12 text-center font-urdu text-base text-[#B91C1C]">
                آپ کی تلاش کے مطابق کوئی قرآنی لفظ نہیں ملا۔
              </p>
            ) : (
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {filteredWords.map((word) => (
                  <div
                    key={word.frameworkId}
                    className="flex items-center justify-between border border-[#D6D3CD] bg-[#FCFBF8] px-4 py-3"
                  >
                    <div>
                      <span className="font-ui text-xs font-semibold text-[#6B7280]">
                        #{word.frameworkId}
                      </span>
                      <p className="font-arabic text-2xl font-bold text-[#B91C1C]">
                        {word.arabic}
                      </p>
                    </div>
                    <div className="text-left">
                      <p className="font-urdu text-base font-semibold text-[#111827]">
                        {word.urduMeaning}
                      </p>
                      {word.rootNote && (
                        <p className="font-urdu-tight text-[11px] text-[#6B7280]">
                          مادہ: {word.rootNote}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {activeView === 'practice' && (
          <div className="mx-auto max-w-5xl">
            <TheoryPracticeView
              key={activeSurah.id}
              surah={activeSurah}
              onJumpToTopic={handleJumpToSection}
            />
          </div>
        )}
      </main>
    </div>
  );
}

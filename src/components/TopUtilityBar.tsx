import { BookOpen, Download, FileText, GraduationCap, Loader2, Printer, Search, X } from 'lucide-react';
import { AppViewMode, SurahBundle, SurahId } from '../types/notes';

interface TopUtilityBarProps {
  surahs: SurahBundle[];
  activeSurah: SurahBundle;
  onSelectSurah: (id: SurahId) => void;
  activeView: AppViewMode;
  onChangeView: (view: AppViewMode) => void;
  searchQuery: string;
  onChangeSearch: (q: string) => void;
  fontScale: 'normal' | 'large';
  onToggleFontScale: () => void;
  onDownloadPdf: () => void;
  pdfProgress: { current: number; total: number } | null;
  onPrint: () => void;
  completedCount: number;
  totalTopicsCount: number;
}

export function TopUtilityBar({
  surahs,
  activeSurah,
  onSelectSurah,
  activeView,
  onChangeView,
  searchQuery,
  onChangeSearch,
  fontScale,
  onToggleFontScale,
  onDownloadPdf,
  pdfProgress,
  onPrint,
  completedCount,
  totalTopicsCount,
}: TopUtilityBarProps) {
  return (
    <header className="z-30 border-b border-[#D6D3CD] bg-[#FAF8F4]/95 backdrop-blur-sm md:sticky md:top-0 print:hidden">
      <div className="mx-auto flex w-full max-w-7xl min-w-0 flex-wrap items-center justify-between gap-2.5 px-3 py-2 sm:px-6">
        {/* Brand, Course Title & Surah Switcher */}
        <div className="flex min-w-0 max-w-full flex-wrap items-center gap-2.5 sm:gap-3">
          <div className="flex min-w-0 max-w-full items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#B91C1C]/30 bg-[#FEF2F2] text-[#B91C1C]">
              <BookOpen className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h1 className="font-urdu-tight text-sm font-bold text-[#111827] sm:text-base">
                {activeSurah.coverInfo.surahTitle} — مکمل نوٹس
              </h1>
              <p className="font-urdu-tight text-[11px] text-[#4B5563]">
                گیارہویں جماعت | ترجمۃ القرآن المجید (نظریاتی نصاب • {completedCount}/{totalTopicsCount} مضامین مکمل)
              </p>
            </div>
          </div>

          <div
            role="group"
            aria-label="سورت منتخب کریں"
            className="flex shrink-0 border border-[#D6D3CD] bg-white"
          >
            {surahs.map((surah, idx) => {
              const isSelected = surah.id === activeSurah.id;
              return (
                <button
                  key={surah.id}
                  type="button"
                  onClick={() => onSelectSurah(surah.id)}
                  aria-pressed={isSelected}
                  className={`whitespace-nowrap px-2.5 py-1 font-urdu-tight text-xs transition-colors ${
                    idx > 0 ? 'border-r border-[#D6D3CD]' : ''
                  } ${
                    isSelected
                      ? 'bg-[#1D4ED8] font-bold text-white'
                      : 'text-[#374151] hover:bg-[#F3F4F6]'
                  }`}
                >
                  {surah.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav
          aria-label="بنیادی حصے"
          className="grid w-full min-w-0 grid-cols-3 border border-[#D6D3CD] bg-[#FFFFFF] sm:w-auto sm:flex"
        >
          <button
            type="button"
            onClick={() => onChangeView('notes')}
            className={`flex items-center justify-center gap-1.5 px-2 py-1.5 font-urdu-tight text-xs transition-colors sm:px-3 sm:text-sm ${
              activeView === 'notes'
                ? 'bg-[#B91C1C] font-semibold text-white'
                : 'text-[#374151] hover:bg-[#F3F4F6]'
            }`}
          >
            <FileText className="hidden h-3.5 w-3.5 sm:inline" />
            <span>مکمل نوٹس</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeView('vocab')}
            className={`flex items-center justify-center gap-1.5 border-r border-[#D6D3CD] px-2 py-1.5 font-urdu-tight text-xs transition-colors sm:px-3 sm:text-sm ${
              activeView === 'vocab'
                ? 'bg-[#B91C1C] font-semibold text-white'
                : 'text-[#374151] hover:bg-[#F3F4F6]'
            }`}
          >
            <BookOpen className="hidden h-3.5 w-3.5 sm:inline" />
            <span>الفاظ معانی ({activeSurah.vocabularyWords.length})</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeView('practice')}
            className={`flex items-center justify-center gap-1.5 border-r border-[#D6D3CD] px-2 py-1.5 font-urdu-tight text-xs transition-colors sm:px-3 sm:text-sm ${
              activeView === 'practice'
                ? 'bg-[#B91C1C] font-semibold text-white'
                : 'text-[#374151] hover:bg-[#F3F4F6]'
            }`}
          >
            <GraduationCap className="hidden h-3.5 w-3.5 sm:inline" />
            <span>امتحان مشق</span>
          </button>
        </nav>

        {/* Search & Utilities */}
        <div className="flex w-full min-w-0 flex-wrap items-center gap-2 sm:w-auto">
          {activeView !== 'practice' && (
            <div className="relative flex min-w-[140px] flex-1 items-center sm:flex-initial">
              <Search className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-[#6B7280]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onChangeSearch(e.target.value)}
                placeholder={
                  activeView === 'vocab'
                    ? 'لفظ یا معنی تلاش کریں...'
                    : 'موضوع یا آیت تلاش کریں...'
                }
                aria-label="تلاش"
                className="w-full border border-[#D6D3CD] bg-white py-1.5 pr-8 pl-7 font-urdu-tight text-xs text-[#111827] placeholder:text-[#6B7280] focus:border-[#1D4ED8] focus:outline-none sm:w-56"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onChangeSearch('')}
                  aria-label="تلاش صاف کریں"
                  className="absolute left-2 text-[#6B7280] hover:text-[#111827]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={onToggleFontScale}
            title="فونٹ کا سائز تبدیل کریں"
            className="whitespace-nowrap border border-[#D6D3CD] bg-white px-2.5 py-1.5 font-urdu-tight text-xs font-semibold text-[#374151] hover:bg-[#F3F4F6]"
          >
            {fontScale === 'normal' ? 'بڑا فونٹ' : 'عام فونٹ'}
          </button>

          <button
            type="button"
            onClick={onDownloadPdf}
            disabled={pdfProgress !== null}
            className="flex whitespace-nowrap items-center gap-1.5 border border-[#B91C1C] bg-[#B91C1C] px-3 py-1.5 font-urdu-tight text-xs font-semibold text-white transition-colors hover:bg-[#991B1B] disabled:cursor-wait disabled:opacity-75"
          >
            {pdfProgress ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>
                  PDF تیاری ({pdfProgress.current}/{pdfProgress.total})
                </span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5" />
                <span>PDF ڈاؤنلوڈ</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onPrint}
            title="براؤزر پرنٹ"
            className="flex whitespace-nowrap items-center gap-1.5 border border-[#1E293B] bg-[#1E293B] px-2.5 py-1.5 font-urdu-tight text-xs font-semibold text-white transition-colors hover:bg-[#0F172A]"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>پرنٹ</span>
          </button>
        </div>
      </div>
    </header>
  );
}

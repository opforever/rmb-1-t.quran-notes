import { CheckSquare, Square } from 'lucide-react';
import { TopicNote } from '../types/notes';

interface DocumentSidebarProps {
  surahTitle: string;
  vocabRangeLabel: string;
  topics: TopicNote[];
  completedTopicIds: Record<string, boolean>;
  onToggleComplete: (topicId: string) => void;
  activeAnchor: string;
  onJumpToSection: (anchorId: string) => void;
}

export function DocumentSidebar({
  surahTitle,
  vocabRangeLabel,
  topics,
  completedTopicIds,
  onToggleComplete,
  activeAnchor,
  onJumpToSection,
}: DocumentSidebarProps) {
  const staticSections = [
    { id: 'sheet-cover', label: 'سرِ ورق (Cover Page)' },
    { id: 'sheet-blueprint', label: 'پرچہ کا خاکہ اور فہرست' },
    { id: 'sheet-vocab', label: `منتخب الفاظ معانی (${vocabRangeLabel})` },
    { id: 'sheet-intro', label: `${surahTitle}: مکمل تعارف و فضائل` },
  ];

  return (
    <aside className="w-full shrink-0 lg:sticky lg:top-20 lg:w-72 lg:self-start print:hidden">
      {/* Mobile Compact Jump Bar */}
      <div className="mb-4 border border-[#D6D3CD] bg-white p-3 lg:hidden">
        <label
          htmlFor="mobile-section-jump"
          className="mb-1.5 block font-urdu-tight text-xs font-semibold text-[#4B5563]"
        >
          فوری عنوان منتخب کریں:
        </label>
        <select
          id="mobile-section-jump"
          value={activeAnchor}
          onChange={(e) => onJumpToSection(e.target.value)}
          className="w-full min-w-0 max-w-full border border-[#D6D3CD] bg-[#FAF8F4] px-3 py-2 font-urdu-tight text-sm text-[#111827] focus:border-[#1D4ED8] focus:outline-none"
        >
          {staticSections.map((sec) => (
            <option key={sec.id} value={sec.id}>
              {sec.label}
            </option>
          ))}
          {topics.map((topic) => (
            <option key={topic.id} value={topic.id}>
              {topic.number}۔ {topic.title}
            </option>
          ))}
        </select>
      </div>

      {/* Desktop Sticky Table of Contents */}
      <div className="hidden border border-[#D6D3CD] bg-white p-4 lg:block">
        <h2 className="border-b border-[#E5E7EB] pb-2 font-urdu-tight text-sm font-bold text-[#B91C1C]">
          فہرستِ مضامین ({surahTitle})
        </h2>

        <ul className="mt-3 space-y-1">
          {staticSections.map((sec) => {
            const isActive = activeAnchor === sec.id;
            return (
              <li key={sec.id}>
                <button
                  type="button"
                  onClick={() => onJumpToSection(sec.id)}
                  className={`w-full px-2.5 py-1.5 text-right font-urdu-tight text-xs transition-colors ${
                    isActive
                      ? 'bg-[#EFF6FF] font-bold text-[#1D4ED8]'
                      : 'text-[#374151] hover:bg-[#F9FAFB]'
                  }`}
                >
                  {sec.label}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="my-3 border-t border-[#E5E7EB]" />

        <p className="mb-2 font-urdu-tight text-xs font-bold text-[#1D4ED8]">
          منتخب تفصیلی مضامین (1 تا {topics.length}):
        </p>

        <ul className="space-y-1.5">
          {topics.map((topic) => {
            const isDone = Boolean(completedTopicIds[topic.id]);
            const isActive = activeAnchor === topic.id;
            return (
              <li
                key={topic.id}
                className={`flex items-start justify-between gap-2 px-2 py-1.5 transition-colors ${
                  isActive ? 'bg-[#FEF2F2]' : 'hover:bg-[#F9FAFB]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onJumpToSection(topic.id)}
                  className={`flex-1 text-right font-urdu-tight text-xs leading-6 ${
                    isActive
                      ? 'font-bold text-[#B91C1C]'
                      : 'text-[#1F2937]'
                  }`}
                >
                  {topic.number}۔ {topic.title}
                </button>
                <button
                  type="button"
                  onClick={() => onToggleComplete(topic.id)}
                  title={isDone ? 'تیاری مکمل نشان ہٹائیں' : 'تیاری مکمل نشان لگائیں'}
                  aria-label={`${topic.title} تیاری مکمل نشان`}
                  className="mt-1 shrink-0 text-[#4B5563] hover:text-[#15803D]"
                >
                  {isDone ? (
                    <CheckSquare className="h-4 w-4 text-[#15803D]" />
                  ) : (
                    <Square className="h-4 w-4" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}

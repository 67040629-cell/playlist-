import { ArrowLeft } from 'lucide-react';
import { useEffect } from 'react';
import type { ChoiceKey, QuizQuestion } from '../data/quizData';

interface QuizScreenProps {
  question: QuizQuestion;
  currentIndex: number;
  totalQuestions: number;
  selectedKey: ChoiceKey | null;
  direction: 'forward' | 'backward';
  isAdvancing: boolean;
  onSelect: (key: ChoiceKey, optionIndex: number) => void;
  onBack: () => void;
}

export function QuizScreen({
  question,
  currentIndex,
  totalQuestions,
  selectedKey,
  direction,
  isAdvancing,
  onSelect,
  onBack,
}: QuizScreenProps) {
  const progressPercent = ((currentIndex + 1) / totalQuestions) * 100;

  // Desktop keyboard shortcuts (A-D / 1-4 / ArrowLeft)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isAdvancing) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }

      const keyUpper = e.key.toUpperCase();
      const map: Record<string, ChoiceKey> = {
        A: 'A',
        B: 'B',
        C: 'C',
        D: 'D',
        '1': 'A',
        '2': 'B',
        '3': 'C',
        '4': 'D',
      };

      if (map[keyUpper]) {
        const chosen = map[keyUpper];
        const idx = question.options.findIndex((o) => o.key === chosen);
        if (idx >= 0) {
          onSelect(chosen, idx);
        }
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        onBack();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, isAdvancing, onBack, onSelect, question.options]);

  const slideClass =
    direction === 'backward' ? 'animate-slide-prev' : 'animate-slide-next';

  return (
    <section className="w-full max-w-2xl mx-auto" aria-live="polite">
      <div className="rounded-3xl bg-[#141722] border border-white/[0.08] p-6 sm:p-9 shadow-[0_24px_64px_rgba(0,0,0,0.42)] overflow-hidden">
        {/* Progress controls (stays steady while question slides) */}
        <div className="flex items-center justify-between gap-4 mb-4">
          <button
            type="button"
            onClick={onBack}
            disabled={currentIndex === 0 || isAdvancing}
            className="min-h-[40px] -ml-2 px-2 rounded-lg inline-flex items-center gap-1.5 text-sm text-neutral-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ED760]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>ย้อนกลับ</span>
          </button>

          <div className="flex items-center gap-2 text-sm text-neutral-300 tabular-nums">
            <span className="text-neutral-500">{question.trackLabel}</span>
            <span aria-hidden="true" className="text-neutral-600">
              ·
            </span>
            <span className="font-medium text-white">
              ข้อที่ {currentIndex + 1} / {totalQuestions}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div
          className="w-full h-1.5 rounded-full bg-white/[0.08] overflow-hidden mb-8"
          role="progressbar"
          aria-valuenow={currentIndex + 1}
          aria-valuemin={1}
          aria-valuemax={totalQuestions}
          aria-label={`ความคืบหน้าข้อที่ ${currentIndex + 1} จาก ${totalQuestions}`}
        >
          <div
            className="h-full rounded-full bg-[#1ED760] transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Animated Question & Options Slide/Fade container */}
        <div key={question.id} className={slideClass}>
          <h2 className="font-display text-2xl sm:text-[1.75rem] font-semibold leading-[1.35] text-white text-balance mb-7">
            {question.question}
          </h2>

          <div className="space-y-3">
            {question.options.map((opt, idx) => {
              const isSelected = selectedKey === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  disabled={isAdvancing}
                  onClick={() => onSelect(opt.key, idx)}
                  className={`group w-full min-h-[64px] text-left flex items-center gap-4 px-4 sm:px-5 py-3.5 rounded-2xl border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ED760] ${
                    isSelected
                      ? 'bg-[#1ED760]/[0.16] border-[#1ED760] text-white shadow-[0_0_24px_rgba(30,215,96,0.16)] scale-[0.99]'
                      : 'bg-[#0E1018] border-white/[0.08] text-neutral-200 hover:bg-[#191D2A] hover:border-white/22 hover:text-white active:scale-[0.99]'
                  }`}
                >
                  <span
                    className={`w-9 h-9 rounded-xl shrink-0 flex items-center justify-center font-display font-semibold text-sm transition-colors ${
                      isSelected
                        ? 'bg-[#1ED760] text-[#051F0E]'
                        : 'bg-white/[0.06] text-neutral-300 group-hover:bg-white/[0.12] group-hover:text-white'
                    }`}
                  >
                    {opt.key}
                  </span>
                  <span className="text-[0.97rem] sm:text-base leading-snug">
                    {opt.text}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Subtle equalizer progress hint */}
        <div className="mt-7 pt-5 border-t border-white/[0.06] flex items-center justify-between text-xs text-neutral-500">
          <div className="flex items-end gap-1 h-3.5" aria-hidden="true">
            <span className="w-0.5 h-full bg-[#1ED760]/70 rounded-full eq-bar" style={{ animationDelay: '0ms' }} />
            <span className="w-0.5 h-full bg-[#1ED760]/70 rounded-full eq-bar" style={{ animationDelay: '220ms' }} />
            <span className="w-0.5 h-full bg-[#1ED760]/70 rounded-full eq-bar" style={{ animationDelay: '440ms' }} />
          </div>
          <span>กดเลือกคำตอบเพื่อไปยังข้อถัดไปอัตโนมัติ</span>
        </div>
      </div>
    </section>
  );
}

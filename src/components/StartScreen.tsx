import { ArrowRight, Disc3, Volume2, VolumeX, X } from 'lucide-react';
import { useState } from 'react';
import { HERO_COVER_IMAGE } from '../data/quizData';

interface StartScreenProps {
  playerName: string;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onPlayerNameChange: (value: string) => void;
  onStart: () => void;
}

const VISUALIZER_DELAYS = [0, 140, 290, 90, 220, 340, 160, 40, 270, 190, 110, 310, 60, 240];
const VISUALIZER_HEIGHTS = [52, 82, 64, 96, 70, 88, 56, 92, 68, 80, 58, 90, 62, 48];

export function StartScreen({
  playerName,
  soundEnabled,
  onToggleSound,
  onPlayerNameChange,
  onStart,
}: StartScreenProps) {
  const [imgError, setImgError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart();
  };

  return (
    <section className="w-full max-w-5xl mx-auto animate-enter">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
        {/* Album artwork & vinyl column */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative w-52 sm:w-64 lg:w-full max-w-[330px] aspect-square flex items-center pr-6 sm:pr-0">
            {/* Spinning vinyl peeking out on mobile & desktop */}
            <div
              aria-hidden="true"
              className="flex absolute -right-2 sm:-right-10 top-1/2 -translate-y-1/2 w-[82%] aspect-square rounded-full vinyl-disc border border-white/12 shadow-2xl items-center justify-center animate-vinyl pointer-events-none"
            >
              <div className="w-[30%] aspect-square rounded-full bg-[#1ED760]/90 flex items-center justify-center shadow-inner">
                <div className="w-3 h-3 rounded-full bg-[#0B0D12]" />
              </div>
            </div>

            {/* Album Cover */}
            <div className="relative z-10 w-full h-full rounded-2xl overflow-hidden bg-[#151822] shadow-[0_28px_60px_rgba(0,0,0,0.68)] border border-white/12">
              {!imgError ? (
                <img
                  src={HERO_COVER_IMAGE}
                  alt="หูฟังสีดำวางบนเครื่องเล่นแผ่นเสียงในบรรยากาศสตูดิโอยามค่ำคืน"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover scale-[1.07]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1ED760]/25 via-[#151822] to-[#0B0D12] p-6">
                  <Disc3 className="w-16 h-16 text-[#1ED760] mb-3" />
                  <span className="font-display text-lg text-white text-center">
                    เพลย์ลิสต์บอกนิสัย
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Animated Audio Visualizer Bars */}
          <div
            className="mt-6 w-52 sm:w-64 lg:w-full max-w-[330px] flex items-end justify-center gap-1.5 h-10 px-2"
            aria-hidden="true"
          >
            {VISUALIZER_DELAYS.map((delay, idx) => (
              <span
                key={idx}
                className={`flex-1 max-w-[6px] rounded-full bg-gradient-to-t from-[#1ED760]/50 via-[#1ED760] to-[#6EE7B7] ${
                  soundEnabled ? 'viz-bar' : 'viz-bar-idle'
                }`}
                style={{
                  height: `${VISUALIZER_HEIGHTS[idx]}%`,
                  animationDelay: `${delay}ms`,
                  animationDuration: `${0.95 + (idx % 4) * 0.18}s`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Copy & input column */}
        <div className="lg:col-span-7 text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start gap-2.5 text-sm text-neutral-400 mb-3">
            <span>5 คำถาม</span>
            <span aria-hidden="true">·</span>
            <span>4 บุคลิก</span>
            <span aria-hidden="true">·</span>
            <span>เล่นจบใน 1 นาที</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.15] tracking-tight text-white text-balance mb-3">
            เพลย์ลิสต์บอกนิสัย
          </h1>

          <p className="text-lg sm:text-xl text-neutral-300 font-normal mb-8 text-balance">
            ลึกๆ แล้วคุณเป็นคนแบบไหน? ลองเช็กจากสไตล์การฟังเพลงและศิลปินที่ชอบดูสิ
          </p>

          <form
            onSubmit={handleSubmit}
            className="max-w-md mx-auto lg:mx-0 space-y-4 text-left"
          >
            <div>
              <label
                htmlFor="player-name"
                className="block text-sm font-medium text-neutral-300 mb-2"
              >
                ชื่อเล่น หรือศิลปิน / วงดนตรีที่ชอบ{' '}
                <span className="text-neutral-500 font-normal">(ไม่บังคับ)</span>
              </label>
              <div className="relative">
                <input
                  id="player-name"
                  type="text"
                  value={playerName}
                  maxLength={40}
                  onChange={(e) => onPlayerNameChange(e.target.value)}
                  placeholder="เช่น มายด์, Ink Waruntorn, BTS..."
                  autoComplete="off"
                  className="w-full min-h-[52px] pl-4 pr-11 rounded-xl bg-[#141721] border border-white/12 text-white placeholder:text-neutral-500 text-base focus:outline-none focus:border-[#1ED760] focus:ring-2 focus:ring-[#1ED760]/25 transition-colors"
                />
                {playerName.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onPlayerNameChange('')}
                    aria-label="ล้างข้อความ"
                    className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] rounded-lg flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="w-full min-h-[54px] px-6 rounded-xl bg-[#1ED760] hover:bg-[#22e066] active:scale-[0.985] text-[#051F0E] font-display font-semibold text-lg flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_12px_32px_rgba(30,215,96,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D12]"
            >
              <span>เริ่มเล่นเลย</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            {/* Explicit Web Audio API click sound toggle */}
            <div className="flex items-center justify-center lg:justify-start pt-1">
              <button
                type="button"
                onClick={onToggleSound}
                aria-pressed={!soundEnabled}
                className="min-h-[40px] px-3 -ml-3 rounded-lg inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ED760]"
              >
                {soundEnabled ? (
                  <>
                    <Volume2 className="w-4 h-4 text-[#1ED760]" />
                    <span>เสียงคลิก: เปิดอยู่</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-4 h-4 text-neutral-500" />
                    <span>เสียงคลิก: ปิดอยู่</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

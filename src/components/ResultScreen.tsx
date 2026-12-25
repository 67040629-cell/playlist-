import html2canvas from 'html2canvas';
import {
  Check,
  Copy,
  Download,
  Pause,
  Play,
  RotateCcw,
  Users,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  formatTime,
  PERSONALITY_RESULTS,
  type ChoiceKey,
  type PersonalityResult,
  type ScoreSummary,
} from '../data/quizData';
import { playPlayerToggleSound } from '../utils/sound';

interface ResultScreenProps {
  result: PersonalityResult;
  summary: ScoreSummary;
  playerName: string;
  soundEnabled: boolean;
  copied: boolean;
  onCopyShare: () => void;
  onExportToast: (ok: boolean) => void;
  onRestart: () => void;
}

export function ResultScreen({
  result,
  summary,
  playerName,
  soundEnabled,
  copied,
  onCopyShare,
  onExportToast,
  onRestart,
}: ResultScreenProps) {
  const [imgError, setImgError] = useState(false);
  const [isExportingPng, setIsExportingPng] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsedSec, setElapsedSec] = useState(42);

  const storyCardRef = useRef<HTMLDivElement | null>(null);
  const trimmedName = playerName.trim();
  const orderedKeys: ChoiceKey[] = ['A', 'B', 'C', 'D'];

  // Reset player progress when result changes
  useEffect(() => {
    setElapsedSec(42);
    setIsPlaying(true);
  }, [result.key]);

  // Real ticking timer when fake music player is playing
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) =>
        prev + 1 >= result.trackDurationSec ? 0 : prev + 1
      );
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, result.trackDurationSec]);

  const handleTogglePlay = () => {
    setIsPlaying((prev) => {
      const next = !prev;
      playPlayerToggleSound(soundEnabled, next);
      return next;
    });
  };

  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    setElapsedSec(Number(e.target.value));
  };

  const handleDownloadStoryPng = async () => {
    if (!storyCardRef.current || isExportingPng) return;
    setIsExportingPng(true);

    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const canvas = await html2canvas(storyCardRef.current, {
        scale: 3,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#0B0D12',
        logging: false,
      });

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      const safeName = trimmedName
        ? `-${trimmedName.replace(/\s+/g, '-')}`
        : '';
      link.download = `playlist-wrapped${safeName}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      onExportToast(true);
    } catch {
      onExportToast(false);
    } finally {
      setIsExportingPng(false);
    }
  };

  const playerProgress = Math.min(
    100,
    (elapsedSec / result.trackDurationSec) * 100
  );

  return (
    <section
      className="w-full max-w-5xl mx-auto animate-result-enter"
      aria-live="polite"
    >
      {/* Interactive Spotify Wrapped-style Result Card */}
      <div
        className="relative overflow-hidden rounded-3xl border shadow-[0_30px_80px_rgba(0,0,0,0.58)] p-6 sm:p-8 lg:p-10"
        style={{
          background: result.wrappedGradient,
          borderColor: result.accentBorder,
        }}
      >
        {/* Ambient radial glow layer */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: result.glowGradient }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left column: Album Art + Interactive Fake Music Player */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
            <div className="relative w-56 sm:w-64 lg:w-full max-w-[360px] aspect-square flex items-center">
              {/* Soft halo behind album cover */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-3xl blur-2xl opacity-35 pointer-events-none"
                style={{
                  background: `linear-gradient(135deg, ${result.accentHex}, ${result.accentSecondaryHex})`,
                }}
              />

              <div
                className="relative z-10 w-full h-full rounded-2xl overflow-hidden bg-[#0E1018] shadow-[0_24px_56px_rgba(0,0,0,0.62)] border"
                style={{ borderColor: result.accentBorder }}
              >
                {!imgError ? (
                  <img
                    src={result.coverImage}
                    alt={result.coverAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center text-6xl"
                    style={{ background: result.accentBg }}
                  >
                    <span aria-hidden="true">{result.emoji}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Interactive Fake Music Player Bar */}
            <div className="w-full max-w-[360px] mt-5 rounded-2xl bg-black/35 backdrop-blur-md border border-white/10 p-4">
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="min-w-0">
                  <div className="font-display text-sm font-semibold text-white truncate">
                    {result.trackTitle}
                  </div>
                  <div className="text-xs text-neutral-400 truncate">
                    {trimmedName
                      ? `เพลย์ลิสต์ของ ${trimmedName}`
                      : result.trackArtist}
                  </div>
                </div>

                {/* Live mini equalizer reflecting play/pause */}
                <div
                  className="flex items-end gap-0.5 h-3.5 shrink-0"
                  aria-hidden="true"
                >
                  {[0, 180, 340, 120].map((d, i) => (
                    <span
                      key={i}
                      className={`w-[3px] h-full rounded-full ${
                        isPlaying ? 'eq-bar' : 'opacity-40'
                      }`}
                      style={{
                        backgroundColor: result.accentHex,
                        animationDelay: `${d}ms`,
                        transform: isPlaying ? undefined : 'scaleY(0.32)',
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Scrubbable Progress Bar */}
              <div className="relative flex items-center mb-1.5">
                <div className="w-full h-1.5 rounded-full bg-white/15 overflow-hidden pointer-events-none">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${playerProgress}%`,
                      backgroundColor: result.accentHex,
                    }}
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={result.trackDurationSec}
                  value={elapsedSec}
                  onChange={handleScrub}
                  aria-label="เลื่อนเวลาเพลง"
                  className="absolute inset-0 w-full h-5 -top-1.5 opacity-0 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between text-[11px] text-neutral-400 tabular-nums mb-3">
                <span>{formatTime(elapsedSec)}</span>
                <span>{formatTime(result.trackDurationSec)}</span>
              </div>

              {/* Play / Pause Button */}
              <button
                type="button"
                onClick={handleTogglePlay}
                className="w-full min-h-[42px] rounded-xl flex items-center justify-center gap-2 font-display font-semibold text-sm text-[#071612] transition-transform active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                style={{ backgroundColor: result.accentHex }}
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4 fill-current" />
                    <span>พักเพลงชั่วคราว</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>เล่นเพลย์ลิสต์</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right column: Wrapped Title, Hashtags, Description, Stats Bars, Actions */}
          <div className="lg:col-span-7 flex flex-col">
            <div
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-sm font-medium mb-2"
              style={{ color: result.accentHex }}
            >
              <span>ผลลัพธ์ของคุณ</span>
              <span aria-hidden="true">·</span>
              <span>{result.genre}</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.7rem] font-bold leading-[1.18] text-white text-center lg:text-left text-balance mb-3">
              <span aria-hidden="true" className="mr-2">
                {result.emoji}
              </span>
              {result.title}
            </h2>

            {trimmedName && (
              <p className="text-center lg:text-left text-sm sm:text-base text-neutral-200 mb-3">
                จากสไตล์เพลงและศิลปินที่{' '}
                <span className="font-semibold text-white">{trimmedName}</span>{' '}
                เลือกฟัง
              </p>
            )}

            {/* Unboxed Hashtags line */}
            <div
              className="flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1 text-sm font-medium mb-5"
              style={{ color: result.accentHex }}
            >
              {result.hashtags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <p className="text-base sm:text-lg leading-relaxed text-neutral-100 text-center lg:text-left mb-2.5">
              {result.description}
            </p>
            <p className="text-sm text-neutral-300/85 text-center lg:text-left leading-relaxed mb-6">
              {result.moodLine}
            </p>

            {/* Compatible Match */}
            <div className="flex items-center justify-center lg:justify-start gap-2.5 py-3.5 px-4 rounded-2xl bg-black/25 border border-white/10 mb-6">
              <Users
                className="w-4 h-4 shrink-0"
                style={{ color: result.accentHex }}
              />
              <span className="text-sm text-neutral-300">คู่หูที่เข้ากันได้ดี:</span>
              <span className="text-sm sm:text-base font-semibold text-white">
                {result.compatible}
              </span>
            </div>

            {/* Animated Stats Bars */}
            <div className="pt-5 border-t border-white/10 mb-7">
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <span className="text-xs font-medium text-neutral-300">
                  สัดส่วนคำตอบทั้ง 5 ข้อ
                </span>
                {summary.wasTieBrokenByQ5 && (
                  <span className="text-xs text-neutral-300">
                    คะแนนเท่ากัน · ตัดสินด้วยข้อที่ 5
                  </span>
                )}
              </div>

              <div className="space-y-3">
                {orderedKeys.map((key, idx) => {
                  const info = PERSONALITY_RESULTS[key];
                  const count = summary.counts[key];
                  const isWinner = key === summary.winner;
                  const pct = (count / 5) * 100;

                  return (
                    <div
                      key={key}
                      className={`grid grid-cols-[112px_1fr_36px] items-center gap-3 text-xs sm:text-sm tabular-nums ${
                        isWinner ? 'text-white font-semibold' : 'text-neutral-300/80'
                      }`}
                    >
                      <span className="truncate">
                        {key} · {info.shortLabel}
                      </span>
                      <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full stat-bar-fill"
                          style={{
                            width: `${pct}%`,
                            animationDelay: `${idx * 90}ms`,
                            background: isWinner
                              ? `linear-gradient(90deg, ${info.accentHex}, ${info.accentSecondaryHex})`
                              : 'rgba(255,255,255,0.28)',
                          }}
                        />
                      </div>
                      <span className="text-right">{count}/5</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={onCopyShare}
                className="flex-1 min-h-[50px] px-5 rounded-xl font-display font-semibold text-base text-[#061812] flex items-center justify-center gap-2 transition-all active:scale-[0.985] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
                style={{
                  backgroundColor: copied ? '#1ED760' : result.accentHex,
                }}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" />
                    <span>คัดลอกข้อความแล้ว</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0" />
                    <span>คัดลอกข้อความไปแชร์</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDownloadStoryPng}
                disabled={isExportingPng}
                className="min-h-[50px] px-5 rounded-xl border border-white/18 bg-black/30 hover:bg-black/45 text-white font-display font-medium text-base flex items-center justify-center gap-2 transition-colors active:scale-[0.985] disabled:opacity-60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>
                  {isExportingPng ? 'กำลังสร้างรูป...' : 'บันทึกรูปการ์ด (PNG)'}
                </span>
              </button>

              <button
                type="button"
                onClick={onRestart}
                className="min-h-[50px] px-5 rounded-xl border border-white/12 hover:border-white/30 hover:bg-white/[0.06] text-neutral-200 hover:text-white font-display font-medium text-base flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4 shrink-0" />
                <span>เล่นอีกครั้ง</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Off-screen IG Story Card for html2canvas (strict hex/rgba inline styles for reliable parsing) */}
      <div
        ref={storyCardRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: '-9999px',
          top: 0,
          width: '420px',
          height: '746px',
          background: result.wrappedGradient,
          color: '#F3F4F6',
          fontFamily: '"Prompt", "Kanit", sans-serif',
          padding: '28px 26px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
          overflow: 'hidden',
        }}
      >
        {/* Top ambient glow */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: result.glowGradient,
            pointerEvents: 'none',
          }}
        />

        {/* Header */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontSize: '13px',
              color: 'rgba(243,244,246,0.72)',
              letterSpacing: '0.02em',
              marginBottom: '4px',
            }}
          >
            เพลย์ลิสต์บอกนิสัย
          </div>
          {trimmedName && (
            <div
              style={{
                fontFamily: '"Kanit", sans-serif',
                fontSize: '15px',
                fontWeight: 600,
                color: result.accentHex,
              }}
            >
              เพลย์ลิสต์ของ {trimmedName}
            </div>
          )}
        </div>

        {/* Cover + Core Archetype */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: '198px',
              height: '198px',
              borderRadius: '18px',
              overflow: 'hidden',
              border: `1px solid ${result.accentBorder}`,
              boxShadow: '0 18px 40px rgba(0,0,0,0.55)',
              backgroundColor: '#0E1018',
              marginBottom: '18px',
            }}
          >
            <img
              src={result.coverImage}
              alt=""
              crossOrigin="anonymous"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>

          <div
            style={{
              fontSize: '13px',
              fontWeight: 500,
              color: result.accentHex,
              marginBottom: '6px',
            }}
          >
            ผลลัพธ์ของคุณ · {result.genre}
          </div>

          <div
            style={{
              fontFamily: '"Kanit", sans-serif',
              fontSize: '25px',
              fontWeight: 700,
              lineHeight: 1.25,
              color: '#FFFFFF',
              marginBottom: '8px',
            }}
          >
            {result.emoji} {result.title}
          </div>

          <div
            style={{
              fontSize: '11.5px',
              color: result.accentHex,
              marginBottom: '12px',
            }}
          >
            {result.hashtags.join('  ')}
          </div>

          <div
            style={{
              fontSize: '13.5px',
              lineHeight: 1.55,
              color: 'rgba(243,244,246,0.92)',
              maxWidth: '330px',
              marginBottom: '14px',
            }}
          >
            {result.description}
          </div>

          <div
            style={{
              fontSize: '12.5px',
              color: 'rgba(243,244,246,0.82)',
              padding: '8px 16px',
              borderRadius: '12px',
              backgroundColor: 'rgba(0,0,0,0.28)',
              border: '1px solid rgba(255,255,255,0.10)',
            }}
          >
            คู่หูที่เข้ากันได้ดี: <strong style={{ color: '#FFFFFF' }}>{result.compatible}</strong>
          </div>
        </div>

        {/* Stats Bars + Mini Player footer */}
        <div style={{ position: 'relative', zIndex: 2 }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '7px',
              paddingTop: '14px',
              borderTop: '1px solid rgba(255,255,255,0.12)',
              marginBottom: '16px',
            }}
          >
            {orderedKeys.map((key) => {
              const info = PERSONALITY_RESULTS[key];
              const count = summary.counts[key];
              const isWinner = key === summary.winner;
              return (
                <div
                  key={key}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '86px 1fr 28px',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '11.5px',
                    color: isWinner ? '#FFFFFF' : 'rgba(243,244,246,0.68)',
                    fontWeight: isWinner ? 600 : 400,
                  }}
                >
                  <span>
                    {key} · {info.shortLabel}
                  </span>
                  <div
                    style={{
                      height: '7px',
                      borderRadius: '99px',
                      backgroundColor: 'rgba(255,255,255,0.12)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${(count / 5) * 100}%`,
                        borderRadius: '99px',
                        backgroundColor: isWinner
                          ? info.accentHex
                          : 'rgba(255,255,255,0.32)',
                      }}
                    />
                  </div>
                  <span style={{ textAlign: 'right' }}>{count}/5</span>
                </div>
              );
            })}
          </div>

          {/* Mini Player strip */}
          <div
            style={{
              backgroundColor: 'rgba(0,0,0,0.34)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '14px',
              padding: '10px 14px',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '11.5px',
                color: '#FFFFFF',
                fontWeight: 500,
                marginBottom: '6px',
              }}
            >
              <span>{result.trackTitle}</span>
              <span style={{ color: result.accentHex, fontSize: '11px' }}>
                {formatTime(elapsedSec)} / {formatTime(result.trackDurationSec)}
              </span>
            </div>
            <div
              style={{
                height: '4px',
                borderRadius: '99px',
                backgroundColor: 'rgba(255,255,255,0.15)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: `${playerProgress}%`,
                  borderRadius: '99px',
                  backgroundColor: result.accentHex,
                }}
              />
            </div>
          </div>

          <div
            style={{
              textAlign: 'center',
              fontSize: '10.5px',
              color: 'rgba(243,244,246,0.48)',
              marginTop: '12px',
            }}
          >
            ลึกๆ แล้วคุณเป็นคนแบบไหน? มาลองเล่นกัน
          </div>
        </div>
      </div>
    </section>
  );
}

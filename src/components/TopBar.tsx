import { Code2, Volume2, VolumeX } from 'lucide-react';

interface TopBarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onDownloadHtml: () => void;
  onGoHome: () => void;
}

export function TopBar({
  soundEnabled,
  onToggleSound,
  onDownloadHtml,
  onGoHome,
}: TopBarProps) {
  return (
    <header className="w-full max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4 shrink-0">
      <button
        type="button"
        onClick={onGoHome}
        className="font-display text-lg sm:text-xl font-semibold tracking-tight text-white hover:text-[#1ED760] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ED760] rounded-lg px-1 -ml-1"
      >
        เพลย์ลิสต์บอกนิสัย
      </button>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onDownloadHtml}
          className="min-h-[44px] px-3 sm:px-4 rounded-xl border border-white/10 text-xs sm:text-sm font-medium text-neutral-300 hover:text-white hover:border-white/25 hover:bg-white/[0.04] transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ED760]"
          title="ดาวน์โหลดไฟล์ HTML เดี่ยวสำหรับอัปโหลดขึ้น Tiiny.host หรือ Netlify Drop"
        >
          <Code2 className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">ดาวน์โหลดไฟล์ HTML เดี่ยว</span>
          <span className="sm:hidden">HTML</span>
        </button>

        <button
          type="button"
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'ปิดเสียงเอฟเฟกต์' : 'เปิดเสียงเอฟเฟกต์'}
          aria-pressed={!soundEnabled}
          className="min-h-[44px] min-w-[44px] rounded-xl border border-white/10 text-neutral-300 hover:text-white hover:border-white/25 hover:bg-white/[0.04] transition-colors flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ED760]"
          title={soundEnabled ? 'ปิดเสียงเอฟเฟกต์' : 'เปิดเสียงเอฟเฟกต์'}
        >
          {soundEnabled ? (
            <Volume2 className="w-4 h-4" />
          ) : (
            <VolumeX className="w-4 h-4 text-neutral-500" />
          )}
        </button>
      </div>
    </header>
  );
}

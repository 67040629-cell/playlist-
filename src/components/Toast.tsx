import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none animate-toast"
    >
      <div className="px-4 py-2.5 rounded-full bg-[#1ED760] text-[#051F0E] font-display font-semibold text-sm flex items-center gap-2 shadow-[0_14px_36px_rgba(0,0,0,0.45)] whitespace-nowrap">
        <Check className="w-4 h-4 shrink-0" />
        <span>{message}</span>
      </div>
    </div>
  );
}

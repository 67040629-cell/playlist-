let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioContextClass =
    window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  startOffset = 0,
  volume = 0.06,
  type: OscillatorType = 'sine'
) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playStartSound(enabled: boolean) {
  if (!enabled) return;
  playTone(392, 0.18, 0, 0.055, 'triangle'); // G4
  playTone(493.88, 0.22, 0.06, 0.05, 'triangle'); // B4
  playTone(587.33, 0.28, 0.12, 0.045, 'sine'); // D5
}

export function playSelectSound(enabled: boolean, index = 0) {
  if (!enabled) return;
  const notes = [440, 493.88, 523.25, 587.33]; // A4, B4, C5, D5
  playTone(notes[index % notes.length], 0.16, 0, 0.055, 'triangle');
}

export function playBackSound(enabled: boolean) {
  if (!enabled) return;
  playTone(329.63, 0.12, 0, 0.04, 'sine'); // E4
}

export function playCopySound(enabled: boolean) {
  if (!enabled) return;
  playTone(587.33, 0.11, 0, 0.045, 'sine'); // D5
  playTone(783.99, 0.18, 0.06, 0.045, 'sine'); // G5
}

export function playResultChord(enabled: boolean) {
  if (!enabled) return;
  // Warm major 7th chord arpeggio
  playTone(261.63, 0.65, 0, 0.045, 'sine'); // C4
  playTone(329.63, 0.65, 0.07, 0.04, 'sine'); // E4
  playTone(392.0, 0.65, 0.14, 0.04, 'sine'); // G4
  playTone(493.88, 0.78, 0.21, 0.045, 'triangle'); // B4
}

export function playPlayerToggleSound(enabled: boolean, isPlayingNow: boolean) {
  if (!enabled) return;
  if (isPlayingNow) {
    playTone(523.25, 0.1, 0, 0.045, 'triangle'); // C5
    playTone(659.25, 0.14, 0.045, 0.04, 'sine'); // E5
  } else {
    playTone(440, 0.1, 0, 0.04, 'sine'); // A4
    playTone(349.23, 0.12, 0.045, 0.035, 'sine'); // F4
  }
}

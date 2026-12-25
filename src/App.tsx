import { useCallback, useEffect, useRef, useState } from 'react';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import { StartScreen } from './components/StartScreen';
import { Toast } from './components/Toast';
import { TopBar } from './components/TopBar';
import {
  buildShareMessage,
  calculateQuizResult,
  PERSONALITY_RESULTS,
  QUIZ_QUESTIONS,
  type ChoiceKey,
} from './data/quizData';
import { downloadStandaloneHtmlFile } from './utils/exportSingleHtml';
import {
  playBackSound,
  playCopySound,
  playResultChord,
  playSelectSound,
  playStartSound,
} from './utils/sound';

type GamePhase = 'start' | 'quiz' | 'result';

export default function App() {
  const [phase, setPhase] = useState<GamePhase>('start');
  const [playerName, setPlayerName] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [navDirection, setNavDirection] = useState<'forward' | 'backward'>('forward');
  const [answers, setAnswers] = useState<(ChoiceKey | null)[]>(
    () => QUIZ_QUESTIONS.map(() => null)
  );
  const [isAdvancing, setIsAdvancing] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const advanceTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const copiedTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current) window.clearTimeout(advanceTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (copiedTimerRef.current) window.clearTimeout(copiedTimerRef.current);
    };
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  const handleStart = useCallback(() => {
    if (advanceTimerRef.current) {
      window.clearTimeout(advanceTimerRef.current);
    }
    setIsAdvancing(false);
    setCurrentIndex(0);
    setNavDirection('forward');
    setAnswers(QUIZ_QUESTIONS.map(() => null));
    setCopied(false);
    setPhase('quiz');
    playStartSound(soundEnabled);
  }, [soundEnabled]);

  const handleSelectOption = useCallback(
    (key: ChoiceKey, optionIndex: number) => {
      if (isAdvancing) return;
      setIsAdvancing(true);
      setAnswers((prev) => {
        const next = [...prev];
        next[currentIndex] = key;
        return next;
      });
      playSelectSound(soundEnabled, optionIndex);

      // Highlight selected option for 300ms before advancing automatically
      advanceTimerRef.current = window.setTimeout(() => {
        if (currentIndex < QUIZ_QUESTIONS.length - 1) {
          setNavDirection('forward');
          setCurrentIndex((i) => i + 1);
        } else {
          setPhase('result');
          playResultChord(soundEnabled);
        }
        setIsAdvancing(false);
      }, 300);
    },
    [currentIndex, isAdvancing, soundEnabled]
  );

  const handleBack = useCallback(() => {
    if (currentIndex === 0 || isAdvancing) return;
    setNavDirection('backward');
    setCurrentIndex((i) => i - 1);
    playBackSound(soundEnabled);
  }, [currentIndex, isAdvancing, soundEnabled]);

  const handleRestart = useCallback(() => {
    if (advanceTimerRef.current) {
      window.clearTimeout(advanceTimerRef.current);
    }
    setIsAdvancing(false);
    setCurrentIndex(0);
    setNavDirection('forward');
    setAnswers(QUIZ_QUESTIONS.map(() => null));
    setCopied(false);
    setPhase('start');
  }, []);

  const completedAnswers = answers.filter((a): a is ChoiceKey => a !== null);
  const summary =
    phase === 'result' && completedAnswers.length === QUIZ_QUESTIONS.length
      ? calculateQuizResult(completedAnswers)
      : null;
  const activeResult = summary ? PERSONALITY_RESULTS[summary.winner] : null;

  const handleCopyShare = useCallback(async () => {
    if (!activeResult) return;
    const text = buildShareMessage(activeResult, playerName);

    let success = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        success = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        success = false;
      }
    }

    if (success) {
      playCopySound(soundEnabled);
      setCopied(true);
      showToast('คัดลอกข้อความแล้ว นำไปวางแชร์ได้เลย');
      if (copiedTimerRef.current) window.clearTimeout(copiedTimerRef.current);
      copiedTimerRef.current = window.setTimeout(() => setCopied(false), 2400);
    } else {
      showToast('ไม่สามารถคัดลอกได้ กรุณาลองใหม่อีกครั้ง');
    }
  }, [activeResult, playerName, showToast, soundEnabled]);

  const handleExportToast = useCallback(
    (ok: boolean) => {
      if (ok) {
        playCopySound(soundEnabled);
        showToast('บันทึกรูปการ์ด (PNG) เรียบร้อยแล้ว');
      } else {
        showToast('ไม่สามารถบันทึกรูปได้ กรุณาลองใหม่อีกครั้ง');
      }
    },
    [showToast, soundEnabled]
  );

  const handleDownloadHtml = useCallback(() => {
    downloadStandaloneHtmlFile();
    playCopySound(soundEnabled);
    showToast('ดาวน์โหลดไฟล์ HTML เดี่ยวเรียบร้อยแล้ว');
  }, [showToast, soundEnabled]);

  const ambientBg =
    phase === 'result' && activeResult
      ? `radial-gradient(circle at 18% 12%, ${activeResult.accentHex}2A, transparent 50%), radial-gradient(circle at 82% 88%, ${activeResult.accentSecondaryHex}1C, transparent 54%)`
      : 'radial-gradient(circle at 18% 12%, rgba(30, 215, 96, 0.11), transparent 46%), radial-gradient(circle at 82% 86%, rgba(45, 212, 191, 0.07), transparent 50%)';

  return (
    <div
      className="min-h-screen flex flex-col bg-[#0B0D12] text-[#F3F4F6] transition-all duration-500"
      style={{ backgroundImage: ambientBg }}
    >
      <TopBar
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onDownloadHtml={handleDownloadHtml}
        onGoHome={handleRestart}
      />

      <main className="flex-1 w-full px-5 sm:px-8 py-6 sm:py-10 flex items-center justify-center">
        {phase === 'start' && (
          <StartScreen
            playerName={playerName}
            soundEnabled={soundEnabled}
            onToggleSound={handleToggleSound}
            onPlayerNameChange={setPlayerName}
            onStart={handleStart}
          />
        )}

        {phase === 'quiz' && (
          <QuizScreen
            question={QUIZ_QUESTIONS[currentIndex]}
            currentIndex={currentIndex}
            totalQuestions={QUIZ_QUESTIONS.length}
            selectedKey={answers[currentIndex]}
            direction={navDirection}
            isAdvancing={isAdvancing}
            onSelect={handleSelectOption}
            onBack={handleBack}
          />
        )}

        {phase === 'result' && activeResult && summary && (
          <ResultScreen
            result={activeResult}
            summary={summary}
            playerName={playerName}
            soundEnabled={soundEnabled}
            copied={copied}
            onCopyShare={handleCopyShare}
            onExportToast={handleExportToast}
            onRestart={handleRestart}
          />
        )}
      </main>

      <footer className="w-full max-w-6xl mx-auto px-5 sm:px-8 py-5 text-center text-xs text-neutral-500">
        เล่นฟรีบนเบราว์เซอร์ทั้งหมด · ไม่เก็บข้อมูลส่วนตัว
      </footer>

      <Toast message={toastMessage} />
    </div>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import { Language } from '../engine/types';
import { TRANSLATIONS } from '../i18n/translations';

interface MechanicalNumberRevealProps {
  lang: Language;
  targetToken: number | null;
  isRolling: boolean;
  isRevealed: boolean;
  forceSnapSignal: number;
  fastMode?: boolean;
  onRevealComplete: () => void;
}

type DigitStatus = 'idle' | 'fast' | 'medium' | 'suspense' | 'locked';

export const MechanicalNumberReveal: React.FC<MechanicalNumberRevealProps> = ({
  lang,
  targetToken,
  isRolling,
  isRevealed,
  forceSnapSignal,
  fastMode = false,
  onRevealComplete,
}) => {
  const t = TRANSLATIONS[lang].stage;
  const targetStr =
    targetToken !== null ? String(targetToken).padStart(4, '0') : '0000';

  const [digits, setDigits] = useState<string[]>(['0', '0', '0', '0']);
  const [statuses, setStatuses] = useState<DigitStatus[]>([
    'idle',
    'idle',
    'idle',
    'idle',
  ]);
  const [stageMessage, setStageMessage] = useState<string>('');
  const [nudgeOffset, setNudgeOffset] = useState<number>(0);

  const completedRef = useRef(false);
  const onRevealCompleteRef = useRef(onRevealComplete);
  onRevealCompleteRef.current = onRevealComplete;

  // Sync static display when restored from localStorage in 'revealed' or 'idle'
  useEffect(() => {
    if (!isRolling) {
      if (targetToken !== null && isRevealed) {
        setDigits(targetStr.split(''));
        setStatuses(['locked', 'locked', 'locked', 'locked']);
        setNudgeOffset(0);
      } else if (targetToken === null) {
        setDigits(['•', '•', '•', '•']);
        setStatuses(['idle', 'idle', 'idle', 'idle']);
        setStageMessage('');
        setNudgeOffset(0);
      }
    }
  }, [isRolling, isRevealed, targetToken, targetStr]);

  // Handle immediate COMPLETE REVEAL button snap
  useEffect(() => {
    if (forceSnapSignal > 0 && isRolling && targetToken !== null && !completedRef.current) {
      completedRef.current = true;
      setDigits(targetStr.split(''));
      setStatuses(['locked', 'locked', 'locked', 'locked']);
      setNudgeOffset(0);
      setStageMessage('');
      soundEngine.playDigitLock(4);
      onRevealCompleteRef.current();
    }
  }, [forceSnapSignal, isRolling, targetToken, targetStr]);

  // Choreographed 4-stage mechanical rolling animation
  useEffect(() => {
    if (!isRolling || targetToken === null) return;

    completedRef.current = false;
    const finalDigits = targetStr.split('');
    const startTime = performance.now();
    const timers: number[] = [];

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDigits(finalDigits);
      setStatuses(['locked', 'locked', 'locked', 'locked']);
      setNudgeOffset(0);
      const quickTimer = window.setTimeout(() => {
        if (!completedRef.current) {
          completedRef.current = true;
          soundEngine.playDigitLock(4);
          onRevealCompleteRef.current();
        }
      }, 300);
      return () => window.clearTimeout(quickTimer);
    }

    setStatuses(['fast', 'fast', 'medium', 'suspense']);
    setStageMessage(t.digit1Status);

    // Durations in ms (compact staggered cascade during 7th-prize auto-rotation)
    const D1_STOP = fastMode ? 420 : 1250;
    const D2_STOP = fastMode ? 680 : 1850;
    const D3_STOP = fastMode ? 980 : 3150;
    const D4_STOP = fastMode ? 1550 : 6200;

    let d1Locked = false;
    let d2Locked = false;
    let d3Locked = false;

    // Digit 1: very fast (~55ms)
    const i1 = window.setInterval(() => {
      if (completedRef.current) return;
      const elapsed = performance.now() - startTime;
      if (elapsed >= D1_STOP) {
        window.clearInterval(i1);
        if (!d1Locked) {
          d1Locked = true;
          setDigits((prev) => [finalDigits[0], prev[1], prev[2], prev[3]]);
          setStatuses((prev) => ['locked', prev[1], prev[2], prev[3]]);
          setStageMessage(t.digit2Status);
          soundEngine.playDigitLock(1);
        }
        return;
      }
      setDigits((prev) => [
        String(Math.floor(1 + Math.random() * 5)),
        prev[1],
        prev[2],
        prev[3],
      ]);
      soundEngine.playReelTick(1);
    }, 60);

    // Digit 2: very fast (~65ms), stops shortly after Digit 1
    const i2 = window.setInterval(() => {
      if (completedRef.current) return;
      const elapsed = performance.now() - startTime;
      if (elapsed >= D2_STOP) {
        window.clearInterval(i2);
        if (!d2Locked) {
          d2Locked = true;
          setDigits((prev) => [prev[0], finalDigits[1], prev[2], prev[3]]);
          setStatuses((prev) => [prev[0], 'locked', prev[2], prev[3]]);
          setStageMessage(t.digit3Status);
          soundEngine.playDigitLock(2);
        }
        return;
      }
      setDigits((prev) => [
        prev[0],
        String(Math.floor(Math.random() * 10)),
        prev[2],
        prev[3],
      ]);
      if (d1Locked) soundEngine.playReelTick(2);
    }, 70);

    // Digit 3: slower speed (~145ms)
    const i3 = window.setInterval(() => {
      if (completedRef.current) return;
      const elapsed = performance.now() - startTime;
      if (elapsed >= D3_STOP) {
        window.clearInterval(i3);
        if (!d3Locked) {
          d3Locked = true;
          setDigits((prev) => [prev[0], prev[1], finalDigits[2], prev[3]]);
          setStatuses((prev) => [prev[0], prev[1], 'locked', prev[3]]);
          setStageMessage(t.digit4Status);
          soundEngine.playDigitLock(3);
        }
        return;
      }
      setDigits((prev) => [
        prev[0],
        prev[1],
        String(Math.floor(Math.random() * 10)),
        prev[3],
      ]);
      if (d2Locked) soundEngine.playReelTick(3);
    }, 150);

    // Digit 4: slowest + suspenseful "almost stops, shuffles up/down, restarts, settles"
    const targetD4 = Number(finalDigits[3]);
    const scheduleD4Step = (delay: number, fn: () => void) => {
      const id = window.setTimeout(() => {
        if (!completedRef.current) fn();
      }, delay);
      timers.push(id);
    };

    // Continuous slow roll until D3 stops
    let currentD4 = (targetD4 + 4) % 10;
    const d4RollStop = fastMode ? 1050 : 3400;
    const i4 = window.setInterval(() => {
      if (completedRef.current) return;
      const elapsed = performance.now() - startTime;
      if (elapsed >= d4RollStop) {
        window.clearInterval(i4);
        return;
      }
      currentD4 = (currentD4 + 1) % 10;
      setDigits((prev) => [prev[0], prev[1], prev[2], String(currentD4)]);
      setNudgeOffset((o) => (o === 0 ? -4 : 0));
      if (d3Locked) soundEngine.playReelTick(4, 0.2);
    }, fastMode ? 130 : 240);

    // Suspense choreography after D3 stops:
    // Almost stops on a neighbor digit, nudges up & down, restarts, almost stops again, settles!
    const suspenseSteps: Array<{
      at: number;
      digit: number;
      nudge: number;
      pitch: number;
      msg?: string;
    }> = fastMode
      ? [
          { at: 1120, digit: (targetD4 + 9) % 10, nudge: -6, pitch: 0.65, msg: t.suspenseStatus },
          { at: 1320, digit: (targetD4 + 1) % 10, nudge: 5, pitch: 0.9 },
        ]
      : [
          { at: 3500, digit: (targetD4 + 7) % 10, nudge: -6, pitch: 0.3 },
          { at: 3820, digit: (targetD4 + 8) % 10, nudge: 5, pitch: 0.45, msg: t.suspenseStatus },
          { at: 4180, digit: (targetD4 + 9) % 10, nudge: -8, pitch: 0.6 },
          // Fake almost-stop pause (4180 -> 4680) then nudges back up!
          { at: 4680, digit: (targetD4 + 8) % 10, nudge: 9, pitch: 0.72 },
          { at: 4950, digit: (targetD4 + 9) % 10, nudge: -5, pitch: 0.8 },
          { at: 5220, digit: (targetD4 + 1) % 10, nudge: 7, pitch: 0.88 },
          // Second fake almost-stop pause (5220 -> 5680)
          { at: 5680, digit: (targetD4 + 9) % 10, nudge: -6, pitch: 0.95 },
          { at: 5950, digit: targetD4, nudge: 4, pitch: 1.0 },
        ];

    for (const step of suspenseSteps) {
      scheduleD4Step(step.at, () => {
        setDigits((prev) => [prev[0], prev[1], prev[2], String(step.digit)]);
        setNudgeOffset(step.nudge);
        if (step.msg) setStageMessage(step.msg);
        soundEngine.playReelTick(4, step.pitch);
      });
    }

    // Final settle & lock at D4_STOP
    scheduleD4Step(D4_STOP, () => {
      completedRef.current = true;
      setDigits(finalDigits);
      setStatuses(['locked', 'locked', 'locked', 'locked']);
      setNudgeOffset(0);
      setStageMessage('');
      soundEngine.playDigitLock(4);
      onRevealCompleteRef.current();
    });

    return () => {
      window.clearInterval(i1);
      window.clearInterval(i2);
      window.clearInterval(i3);
      window.clearInterval(i4);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [isRolling, targetToken, targetStr, fastMode, t.digit1Status, t.digit2Status, t.digit3Status, t.digit4Status, t.suspenseStatus]);

  return (
    <div className="relative flex w-full flex-col items-center">
      {/* Golden Mechanical Machine Frame */}
      <div className="relative w-full max-w-3xl rounded-3xl border-2 border-[#D4AF37]/70 bg-gradient-to-b from-[#3E2408] via-[#1C0B05] to-[#0A0507] p-4 shadow-[0_24px_70px_rgba(0,0,0,0.85),0_0_50px_rgba(212,175,55,0.2)] sm:p-7">
        {/* Decorative Corner Rivets */}
        {['top-3 left-3', 'top-3 right-3', 'bottom-3 left-3', 'bottom-3 right-3'].map(
          (pos, idx) => (
            <div
              key={idx}
              className={`absolute ${pos} h-3 w-3 rounded-full bg-gradient-to-br from-[#FFF1B0] via-[#D4AF37] to-[#6E4B0A] shadow-inner`}
            />
          ),
        )}

        {/* Top Brass Plaque */}
        <div className="mb-4 flex items-center justify-center gap-2">
          <div className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <span className="gold-text-gradient font-display text-xs font-bold uppercase tracking-[0.28em] sm:text-sm">
            KARWAAN 2.0 GOLDEN REEL • 1001 – 5999
          </span>
          <div className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </div>

        {/* Four Mechanical Drum Slots */}
        <div className="grid grid-cols-4 gap-2.5 rounded-2xl border border-[#D4AF37]/40 bg-[#070305] p-3 shadow-[inset_0_12px_30px_rgba(0,0,0,0.95)] sm:gap-5 sm:p-5">
          {digits.map((digit, index) => {
            const st = statuses[index];
            const isLocked = st === 'locked';
            const isSuspense = index === 3 && st === 'suspense';
            const isSpinning = st !== 'idle' && st !== 'locked';

            return (
              <div
                key={index}
                className={`relative flex h-28 items-center justify-center overflow-hidden rounded-xl border-2 transition-all duration-300 sm:h-40 md:h-44 ${
                  isLocked
                    ? 'border-[#FFE885] bg-gradient-to-b from-[#2A1A06] via-[#130A03] to-[#261605] shadow-[0_0_28px_rgba(249,224,118,0.35),inset_0_0_18px_rgba(212,175,55,0.22)]'
                    : isSuspense
                    ? 'border-[#FF9D42] bg-gradient-to-b from-[#260D09] via-[#0E0405] to-[#240B08] shadow-[0_0_25px_rgba(255,157,66,0.35)]'
                    : 'border-[#8C6A1D]/60 bg-gradient-to-b from-[#1B1105] via-[#090504] to-[#1A1005]'
                }`}
              >
                {/* Mechanical Drum Ridges Top & Bottom */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-7 bg-gradient-to-b from-black/85 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-7 bg-gradient-to-t from-black/85 to-transparent" />
                {/* Glass Sheen */}
                <div className="pointer-events-none absolute inset-x-2 top-1.5 h-1/3 rounded-t-lg bg-gradient-to-b from-white/10 to-transparent" />

                {/* Center Indicator Notches */}
                <div className="pointer-events-none absolute left-0 top-1/2 h-2 w-1.5 -translate-y-1/2 rounded-r bg-[#D4AF37]" />
                <div className="pointer-events-none absolute right-0 top-1/2 h-2 w-1.5 -translate-y-1/2 rounded-l bg-[#D4AF37]" />

                <motion.span
                  key={`${index}-${digit}-${isSpinning ? 'spin' : 'stop'}`}
                  initial={
                    isSpinning
                      ? { y: index === 3 ? nudgeOffset - 12 : -18, opacity: 0.75 }
                      : { scale: 0.85, opacity: 0.8 }
                  }
                  animate={{
                    y: isSuspense ? nudgeOffset : 0,
                    scale: isLocked ? 1.06 : 1,
                    opacity: 1,
                  }}
                  transition={{
                    duration: index <= 1 ? 0.05 : index === 2 ? 0.1 : 0.16,
                    ease: 'easeOut',
                  }}
                  className={`select-none font-display text-5xl font-black tracking-tight sm:text-7xl md:text-8xl ${
                    isLocked
                      ? 'gold-text-gradient drop-shadow-[0_4px_18px_rgba(249,224,118,0.65)]'
                      : st === 'idle'
                      ? 'text-[#6A5120]/70'
                      : 'text-[#F8DC7A]'
                  }`}
                >
                  {digit}
                </motion.span>
              </div>
            );
          })}
        </div>

        {/* Live Rolling Status / Suspense Caption */}
        <div className="mt-4 min-h-[28px] text-center">
          <AnimatePresence mode="wait">
            {isRolling && stageMessage && (
              <motion.p
                key={stageMessage}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37]/15 px-4 py-1 text-xs font-semibold text-[#FFE596] sm:text-sm"
              >
                <span className="h-2 w-2 animate-ping rounded-full bg-[#FFE596]" />
                {stageMessage}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Huge Golden Revealed Typography */}
        <AnimatePresence>
          {isRevealed && targetToken !== null && (
            <motion.div
              initial={{ opacity: 0, scale: 0.75, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18 }}
              className="mt-2 flex flex-col items-center rounded-2xl border border-[#FFE488]/40 bg-gradient-to-b from-[#3E0A16]/75 to-[#1B0309]/90 px-4 py-4 text-center shadow-[0_0_45px_rgba(249,224,118,0.2)]"
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-[#F9E076]">
                <Sparkles className="h-4 w-4" />
                <span>{TRANSLATIONS[lang].winnerAnnouncement.winningToken}</span>
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="gold-text-gradient mt-1 font-display text-6xl font-black tracking-widest drop-shadow-[0_6px_30px_rgba(249,224,118,0.55)] sm:text-8xl">
                {targetStr}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

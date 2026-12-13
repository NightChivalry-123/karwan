import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TOTAL_SILVER_COINS, SILVER_GRAMS_PER_COIN } from '../engine/drawEngine';
import { Language } from '../engine/types';
import { TRANSLATIONS } from '../i18n/translations';
import { SilverCoinIcon } from './IndianOrnament';

interface SilverCoinBowlProps {
  lang: Language;
  remainingCoins: number;
  lastAwardedCoins: number;
  revealPulseKey: number;
}

export const SilverCoinBowl: React.FC<SilverCoinBowlProps> = ({
  lang,
  remainingCoins,
  lastAwardedCoins,
  revealPulseKey,
}) => {
  const t = TRANSLATIONS[lang].bowl;
  const safeRemaining = Math.max(0, Math.min(TOTAL_SILVER_COINS, remainingCoins));
  const awardedTotal = TOTAL_SILVER_COINS - safeRemaining;

  const [displayBalance, setDisplayBalance] = useState<number>(safeRemaining);
  const [flyingCoins, setFlyingCoins] = useState<number[]>([]);
  const prevBalanceRef = useRef<number>(safeRemaining);

  // Smooth animated counter when balance changes
  useEffect(() => {
    const startVal = prevBalanceRef.current;
    const endVal = safeRemaining;
    if (startVal === endVal) {
      setDisplayBalance(endVal);
      return;
    }

    // Trigger flying coins animation when coins decrease
    if (endVal < startVal) {
      const burstCount = Math.min(12, Math.max(4, Math.ceil((startVal - endVal) / 5)));
      setFlyingCoins(Array.from({ length: burstCount }, (_, i) => Date.now() + i));
    }

    const duration = 900;
    const startTime = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startVal + (endVal - startVal) * eased);
      setDisplayBalance(Math.max(0, current));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        prevBalanceRef.current = endVal;
      }
    };

    rafId = requestAnimationFrame(step);
    const clearFlying = window.setTimeout(() => setFlyingCoins([]), 1200);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(clearFlying);
    };
  }, [safeRemaining, revealPulseKey]);

  const fillRatio = safeRemaining / TOTAL_SILVER_COINS;
  // Render up to 34 visual coins heaped inside the bowl proportionally
  const visibleBowlCoins = Math.round(fillRatio * 34);

  return (
    <div className="flex flex-col items-center text-center">
      {/* Header Badge */}
      <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#E5ECF5]/35 bg-white/5 px-4 py-1 text-xs font-bold tracking-wider text-[#EEF4FC] sm:text-sm">
        <SilverCoinIcon size={18} />
        <span>{t.totalLabel}</span>
      </div>

      {/* Ornate Silver Bowl Illustration */}
      <div className="relative my-2 flex h-44 w-64 items-center justify-center sm:h-48 sm:w-72">
        {/* Flying Coins leaving the bowl on deduction */}
        <AnimatePresence>
          {flyingCoins.map((id, idx) => {
            const angle = -65 + idx * (130 / Math.max(1, flyingCoins.length - 1));
            const rad = (angle * Math.PI) / 180;
            const dx = Math.sin(rad) * 110;
            const dy = -Math.cos(rad) * 85 - 20;
            return (
              <motion.div
                key={id}
                initial={{ x: 0, y: 0, opacity: 1, scale: 0.9 }}
                animate={{ x: dx, y: dy, opacity: 0, scale: 0.45, rotate: 240 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.95, delay: idx * 0.04, ease: 'easeOut' }}
                className="pointer-events-none absolute top-14 z-30"
              >
                <SilverCoinIcon size={24} />
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Bowl SVG + Piled Silver Coins */}
        <svg viewBox="0 0 280 180" className="h-full w-full drop-shadow-[0_14px_28px_rgba(0,0,0,0.65)]">
          <defs>
            <linearGradient id="bowlBodyGrad" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" stopColor="#8E9BAE" />
              <stop offset="28%" stopColor="#F5F8FC" />
              <stop offset="55%" stopColor="#C1CDDC" />
              <stop offset="82%" stopColor="#7C8B9E" />
              <stop offset="100%" stopColor="#E1E8F2" />
            </linearGradient>
            <linearGradient id="bowlRimGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#B8C4D4" />
              <stop offset="50%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#9EACC0" />
            </linearGradient>
            <radialGradient id="coinMiniGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#DDE6F2" />
              <stop offset="100%" stopColor="#8190A4" />
            </radialGradient>
          </defs>

          {/* Back Bowl Interior */}
          <ellipse cx="140" cy="74" rx="108" ry="26" fill="#2A3340" stroke="url(#bowlRimGrad)" strokeWidth="4" />

          {/* Heaped Silver Coins Inside Bowl */}
          {Array.from({ length: visibleBowlCoins }).map((_, i) => {
            const row = Math.floor(i / 8);
            const col = i % 8;
            const cx = 62 + col * 22 + (row % 2) * 8;
            const cy = 76 - row * 9 - Math.sin((col / 7) * Math.PI) * 10;
            return (
              <g key={i}>
                <ellipse
                  cx={cx}
                  cy={cy}
                  rx="13"
                  ry="7.5"
                  fill="url(#coinMiniGrad)"
                  stroke="#F7FAFF"
                  strokeWidth="1.1"
                />
                <ellipse
                  cx={cx}
                  cy={cy}
                  rx="8.5"
                  ry="4.5"
                  fill="none"
                  stroke="#7D8C9F"
                  strokeOpacity="0.45"
                  strokeWidth="0.8"
                />
              </g>
            );
          })}

          {/* Front Bowl Body */}
          <path
            d="M32 74 C36 132, 82 152, 140 152 C198 152, 244 132, 248 74 C215 92, 65 92, 32 74 Z"
            fill="url(#bowlBodyGrad)"
            stroke="#E7EEF8"
            strokeWidth="2"
          />
          {/* Engraved Traditional Border on Bowl */}
          <path
            d="M46 94 C95 110, 185 110, 234 94"
            fill="none"
            stroke="#596779"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          {/* Pedestal Base */}
          <path
            d="M104 148 L176 148 L188 168 L92 168 Z"
            fill="url(#bowlBodyGrad)"
            stroke="#D9E3F0"
            strokeWidth="1.5"
          />
          <ellipse cx="140" cy="168" rx="52" ry="7" fill="#7D8B9E" stroke="#F0F5FC" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Live Silver Coin Balance Readout */}
      <div className="mt-1 flex flex-col items-center">
        <div className="text-xs font-semibold uppercase tracking-widest text-[#D8E2EE]">
          {t.remainingLabel}
        </div>
        <div className="flex items-baseline gap-2">
          <span className="silver-text-gradient font-display text-5xl font-black tracking-tight drop-shadow-[0_4px_18px_rgba(255,255,255,0.28)] sm:text-6xl">
            {displayBalance}
          </span>
          <span className="text-sm font-bold text-[#DCE6F2]">
            / {TOTAL_SILVER_COINS} {t.coinsWord}
          </span>
        </div>
        <div className="mt-0.5 text-xs font-medium text-[#B8C6D8]">
          ({displayBalance * SILVER_GRAMS_PER_COIN} {t.silverUnit} • {t.eachCoinNote})
        </div>
      </div>

      {/* Awarded vs Remaining Pill */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs">
        <span className="rounded-full border border-[#D4AF37]/40 bg-[#3B0A16] px-3 py-1 font-semibold text-[#FFE699]">
          {t.awardedLabel}: {awardedTotal} {t.coinsWord}
        </span>
        {lastAwardedCoins > 0 && (
          <span className="rounded-full border border-emerald-400/40 bg-emerald-950/60 px-3 py-1 font-semibold text-emerald-200">
            -{lastAwardedCoins} {t.coinsWord}
          </span>
        )}
      </div>

      {safeRemaining === 0 && (
        <div className="mt-3 rounded-xl border border-[#FFE588]/60 bg-gradient-to-r from-[#D4AF37]/20 via-[#F9E076]/25 to-[#D4AF37]/20 px-4 py-2 text-xs font-bold text-[#FFF0B8] sm:text-sm">
          {t.zeroReached}
        </div>
      )}
    </div>
  );
};

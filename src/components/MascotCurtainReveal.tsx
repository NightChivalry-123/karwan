import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { soundEngine } from '../audio/soundEngine';
import { Language } from '../engine/types';
import { TRANSLATIONS } from '../i18n/translations';
import { KarwaanHeritageRotator } from './KarwaanHeritageRotator';
import { SilverCoinBowl } from './SilverCoinBowl';

interface MascotCurtainRevealProps {
  lang: Language;
  remainingCoins: number;
  lastAwardedCoins: number;
  shouldAnimateFirstReveal: boolean;
  firstCurtainRevealed: boolean;
  onFirstRevealComplete: () => void;
  revealPulseKey: number;
}

/** Cute cartoon-style Indian male mascot in traditional kurta & festive waistcoat */
export const CuteIndianMascot: React.FC<{
  pose: 'walking' | 'grabbing' | 'cheering';
  className?: string;
}> = ({ pose, className = '' }) => {
  const isWalking = pose === 'walking';
  const isGrabbing = pose === 'grabbing';

  return (
    <motion.svg
      viewBox="0 0 140 185"
      className={className}
      animate={
        isWalking
          ? { y: [0, -6, 0, -6, 0], rotate: [-2, 2, -2] }
          : pose === 'cheering'
          ? { y: [0, -5, 0] }
          : { y: 0 }
      }
      transition={{
        duration: isWalking ? 0.65 : 1.8,
        repeat: isWalking || pose === 'cheering' ? Infinity : 0,
        ease: 'easeInOut',
      }}
      aria-label="Marwari Yuva Manch Mascot"
    >
      {/* Soft Ground Shadow */}
      <ellipse cx="70" cy="176" rx="34" ry="6" fill="rgba(0,0,0,0.4)" />

      {/* Traditional Mojari Shoes & Pajama Legs */}
      <motion.g
        animate={isWalking ? { x: [-4, 4, -4] } : { x: 0 }}
        transition={{ duration: 0.45, repeat: isWalking ? Infinity : 0 }}
      >
        <rect x="49" y="135" width="14" height="32" rx="6" fill="#F8EED8" />
        <path d="M44 166 Q54 161 65 166 Q65 173 51 173 Q42 172 44 166 Z" fill="#8C1D24" stroke="#D4AF37" strokeWidth="1.5" />
      </motion.g>
      <motion.g
        animate={isWalking ? { x: [4, -4, 4] } : { x: 0 }}
        transition={{ duration: 0.45, repeat: isWalking ? Infinity : 0 }}
      >
        <rect x="77" y="135" width="14" height="32" rx="6" fill="#F8EED8" />
        <path d="M75 166 Q86 161 96 166 Q98 172 89 173 Q75 173 75 166 Z" fill="#8C1D24" stroke="#D4AF37" strokeWidth="1.5" />
      </motion.g>

      {/* Cream Kurta Lower Flare */}
      <path
        d="M42 86 L98 86 L104 142 Q70 148 36 142 Z"
        fill="#FFF5E1"
        stroke="#D4AF37"
        strokeWidth="1.5"
      />

      {/* Festive Maroon Waistcoat (Bandi) with Gold Buttons & Piping */}
      <path
        d="M44 82 Q70 76 96 82 L99 124 Q70 130 41 124 Z"
        fill="#7A0E22"
        stroke="#F6D56F"
        strokeWidth="2"
      />
      <line x1="70" y1="84" x2="70" y2="126" stroke="#F6D56F" strokeWidth="1.5" />
      <circle cx="70" cy="94" r="2.2" fill="#FFE68C" />
      <circle cx="70" cy="105" r="2.2" fill="#FFE68C" />
      <circle cx="70" cy="116" r="2.2" fill="#FFE68C" />

      {/* Left Arm */}
      <motion.g
        animate={
          isGrabbing
            ? { rotate: 42 }
            : pose === 'cheering'
            ? { rotate: [20, 48, 20] }
            : { rotate: [-10, 14, -10] }
        }
        style={{ originX: '44px', originY: '88px' }}
        transition={{ duration: 0.9, repeat: pose === 'cheering' || isWalking ? Infinity : 0 }}
      >
        <path d="M44 86 Q25 96 22 112" stroke="#FFF5E1" strokeWidth="12" strokeLinecap="round" fill="none" />
        <circle cx="21" cy="113" r="6.5" fill="#F2B88D" />
      </motion.g>

      {/* Right Arm */}
      <motion.g
        animate={
          isGrabbing
            ? { rotate: -42 }
            : pose === 'cheering'
            ? { rotate: [-25, -52, -25] }
            : { rotate: [10, -14, 10] }
        }
        style={{ originX: '96px', originY: '88px' }}
        transition={{ duration: 0.9, repeat: pose === 'cheering' || isWalking ? Infinity : 0 }}
      >
        <path d="M96 86 Q115 96 118 112" stroke="#FFF5E1" strokeWidth="12" strokeLinecap="round" fill="none" />
        <circle cx="119" cy="113" r="6.5" fill="#F2B88D" />
      </motion.g>

      {/* Head & Ears */}
      <circle cx="38" cy="54" r="6" fill="#EDAB7C" />
      <circle cx="102" cy="54" r="6" fill="#EDAB7C" />
      <circle cx="70" cy="52" r="30" fill="#F5BF94" stroke="#D99668" strokeWidth="1.2" />

      {/* Neat Dark Hair */}
      <path
        d="M40 48 Q42 20 70 20 Q98 20 100 48 Q90 34 70 36 Q50 34 40 48 Z"
        fill="#231618"
      />

      {/* Festive Golden-Maroon Safa / Turban Crest Accent or Tilak */}
      <path d="M68 35 L72 35 L71 42 L69 42 Z" fill="#D92338" />
      <circle cx="70" cy="34" r="1.5" fill="#FFE68C" />

      {/* Cute Expressive Eyes & Eyebrows */}
      <path d="M53 46 Q58 43 63 46" stroke="#231618" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M77 46 Q82 43 87 46" stroke="#231618" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <circle cx="58" cy="53" r="3.8" fill="#1F1416" />
      <circle cx="82" cy="53" r="3.8" fill="#1F1416" />
      <circle cx="59.3" cy="51.8" r="1.3" fill="#FFFFFF" />
      <circle cx="83.3" cy="51.8" r="1.3" fill="#FFFFFF" />

      {/* Rosy Cheeks & Big Friendly Smile */}
      <ellipse cx="49" cy="60" rx="5" ry="3" fill="#F28A8A" fillOpacity="0.45" />
      <ellipse cx="91" cy="60" rx="5" ry="3" fill="#F28A8A" fillOpacity="0.45" />
      <path
        d="M57 64 Q70 75 83 64"
        stroke="#7D232A"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="#FFFFFF"
      />
    </motion.svg>
  );
};

export const MascotCurtainReveal: React.FC<MascotCurtainRevealProps> = ({
  lang,
  remainingCoins,
  lastAwardedCoins,
  shouldAnimateFirstReveal,
  firstCurtainRevealed,
  onFirstRevealComplete,
  revealPulseKey,
}) => {
  const t = TRANSLATIONS[lang].mascot;
  const [stage, setStage] = useState<'closed' | 'walking' | 'grabbing' | 'open'>(
    firstCurtainRevealed ? 'open' : 'closed',
  );

  useEffect(() => {
    if (firstCurtainRevealed) {
      setStage('open');
      return;
    }
    if (!shouldAnimateFirstReveal) {
      setStage('closed');
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setStage('open');
      onFirstRevealComplete();
      return;
    }

    setStage('walking');
    const t1 = window.setTimeout(() => setStage('grabbing'), 1400);
    const t2 = window.setTimeout(() => {
      setStage('open');
      soundEngine.playCurtainOpen();
    }, 2200);
    const t3 = window.setTimeout(() => {
      onFirstRevealComplete();
    }, 3300);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [shouldAnimateFirstReveal, firstCurtainRevealed, onFirstRevealComplete]);

  const caption =
    stage === 'walking'
      ? t.welcomeCaption
      : stage === 'grabbing'
      ? t.openingCurtain
      : firstCurtainRevealed && revealPulseKey > 1
      ? t.quickRevealCaption
      : t.bowlRevealed;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/45 bg-gradient-to-b from-[#2A050D] via-[#1B0308] to-[#0D0204] p-4 shadow-[0_18px_50px_rgba(0,0,0,0.75)] sm:p-6">
      {/* Ornate Golden Top Curtain Pelmet / Valance */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-5 bg-gradient-to-b from-[#6B0A1A] via-[#8E1226] to-[#4A0511] border-b-2 border-[#D4AF37]/80 shadow-md" />

      {/* Main Theater Stage */}
      <div className="relative mt-3 flex min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#120307]/85 px-3 py-5 sm:min-h-[370px]">
        {/* Warm Spotlight behind Bowl */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(249,224,118,0.16),transparent_65%)]" />

        {/* Silver Coin Bowl (Revealed behind curtains) */}
        <motion.div
          animate={{
            scale: stage === 'open' ? 1 : 0.9,
            opacity: stage === 'open' ? 1 : 0.25,
          }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative z-10 w-full"
        >
          <SilverCoinBowl
            lang={lang}
            remainingCoins={remainingCoins}
            lastAwardedCoins={lastAwardedCoins}
            revealPulseKey={revealPulseKey}
          />
        </motion.div>

        {/* Red Velvet Curtains Overlay */}
        <AnimatePresence>
          {stage !== 'open' && (
            <>
              <motion.div
                key="left-curtain"
                initial={{ x: '0%' }}
                exit={{ x: '-102%' }}
                transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                className="velvet-curtain-pattern absolute inset-y-0 left-0 z-20 w-1/2 border-r-4 border-[#D4AF37]/80 shadow-[8px_0_30px_rgba(0,0,0,0.7)]"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-black/45" />
                {/* Gold Curtain Tassel Tie */}
                <div className="absolute right-3 top-1/2 h-16 w-2 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#FFF1B0] to-[#9E7216] shadow-lg" />
              </motion.div>

              <motion.div
                key="right-curtain"
                initial={{ x: '0%' }}
                exit={{ x: '102%' }}
                transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                className="velvet-curtain-pattern absolute inset-y-0 right-0 z-20 w-1/2 border-l-4 border-[#D4AF37]/80 shadow-[-8px_0_30px_rgba(0,0,0,0.7)]"
              >
                <div className="absolute inset-0 bg-gradient-to-l from-black/35 via-transparent to-black/45" />
                <div className="absolute left-3 top-1/2 h-16 w-2 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#FFF1B0] to-[#9E7216] shadow-lg" />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Cute Male Mascot */}
        <motion.div
          initial={firstCurtainRevealed ? { x: 0, opacity: 1 } : { x: -220, opacity: 0 }}
          animate={
            stage === 'walking'
              ? { x: 0, opacity: 1 }
              : stage === 'grabbing'
              ? { x: 0, opacity: 1, scale: 1.04 }
              : stage === 'open'
              ? { x: 0, opacity: 1, scale: 0.92 }
              : { x: -220, opacity: 0.9 }
          }
          transition={{ duration: 1.15, ease: 'easeOut' }}
          className={`pointer-events-none z-30 flex items-center gap-3 ${
            stage === 'open'
              ? 'mt-3 sm:mt-0 sm:absolute sm:bottom-2 sm:left-3'
              : 'absolute bottom-4 left-1/2 -translate-x-1/2'
          }`}
        >
          <CuteIndianMascot
            pose={
              stage === 'walking'
                ? 'walking'
                : stage === 'grabbing'
                ? 'grabbing'
                : 'cheering'
            }
            className={
              stage === 'open'
                ? 'h-24 w-20 sm:h-32 sm:w-24 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]'
                : 'h-36 w-28 sm:h-44 sm:w-36 drop-shadow-[0_12px_22px_rgba(0,0,0,0.75)]'
            }
          />
        </motion.div>
      </div>

      {/* Mascot Dialogue Caption */}
      <div className="mt-3 text-center">
        <span className="inline-block rounded-full border border-[#D4AF37]/35 bg-[#3B0814]/80 px-4 py-1 text-xs font-medium text-[#FFE6A3] sm:text-sm">
          {caption}
        </span>
      </div>

      {/* Auto-Rotating Marwari Quotes & Silver / MYM Heritage Artworks */}
      <KarwaanHeritageRotator lang={lang} />
    </div>
  );
};

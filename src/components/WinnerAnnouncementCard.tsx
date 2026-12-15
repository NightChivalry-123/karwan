import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Sparkles } from 'lucide-react';
import {
  getNextPrizeAfter,
  getReversePrizeLabel,
  SILVER_GRAMS_PER_COIN,
} from '../engine/drawEngine';
import { Language, WinnerRecord } from '../engine/types';
import { TRANSLATIONS } from '../i18n/translations';
import { SilverCoinIcon } from './IndianOrnament';

interface WinnerAnnouncementCardProps {
  lang: Language;
  winner: WinnerRecord;
  remainingCoins: number;
  totalWinnersCount: number;
  onNextWinner: () => void;
  isOperator: boolean;
}

export const WinnerAnnouncementCard: React.FC<WinnerAnnouncementCardProps> = ({
  lang,
  winner,
  remainingCoins,
  totalWinnersCount,
  onNextWinner,
  isOperator,
}) => {
  const t = TRANSLATIONS[lang].winnerAnnouncement;
  const prizeName = lang === 'hi' ? winner.prizeNameHi : winner.prizeNameEn;
  const nextPrize = getNextPrizeAfter(totalWinnersCount);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="gold-metallic-border relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#480B19] via-[#2B050D] to-[#170207] p-5 text-center sm:p-7"
    >
      <div className="pointer-events-none absolute -top-20 left-1/2 h-40 w-72 -translate-x-1/2 rounded-full bg-[#F9E076]/15 blur-3xl" />

      <div className="relative z-10 flex flex-col items-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#FFE588]/45 bg-[#D4AF37]/15 px-4 py-1 text-xs font-extrabold uppercase tracking-[0.2em] text-[#FFE89C] sm:text-sm">
          <Award className="h-4 w-4 text-[#FFE89C]" />
          <span>{t.congratulations}</span>
        </div>

        <div className="mt-3 text-xs font-bold uppercase tracking-[0.22em] text-[#E6CE9E]">
          {t.winningToken}
        </div>
        <div className="gold-text-gradient font-display text-6xl font-black tracking-widest sm:text-7xl">
          {String(winner.token).padStart(4, '0')}
        </div>

        <div className="mt-2 inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-[#D4AF37]/40 bg-[#1B0308]/80 px-5 py-2.5">
          <span className="rounded-lg bg-[#D4AF37]/20 px-2.5 py-0.5 font-display text-sm font-black text-[#FFE99D] sm:text-base">
            {getReversePrizeLabel(winner.drawIndex, lang)}
          </span>
          <span className="font-display text-lg font-extrabold text-[#FFE596] sm:text-2xl">
            {prizeName}
            {winner.totalSlotsInTier > 1
              ? ` (${winner.slotIndex}/${winner.totalSlotsInTier})`
              : ''}
          </span>
          <span className="text-[#D4AF37]">•</span>
          <span className="inline-flex items-center gap-1.5 text-base font-extrabold text-[#F0F5FC] sm:text-xl">
            <SilverCoinIcon size={22} />
            {winner.coinsAwarded} {t.silverCoinsLabel}
            <span className="text-xs font-medium text-[#BAC7D8]">
              ({winner.coinsAwarded * SILVER_GRAMS_PER_COIN}g)
            </span>
          </span>
        </div>

        {/* Balance & Next Prize */}
        <div className="mt-4 grid w-full max-w-xl grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-2.5">
            <div className="text-[11px] uppercase tracking-wider text-[#BFCBDD]">
              {t.remainingBalanceLabel}
            </div>
            <div className="mt-0.5 text-lg font-extrabold text-white">
              {remainingCoins} {TRANSLATIONS[lang].bowl.coinsWord}
            </div>
          </div>

          <div className="rounded-xl border border-[#D4AF37]/25 bg-black/30 px-4 py-2.5">
            <div className="text-[11px] uppercase tracking-wider text-[#DEC388]">
              {t.nextPrizeLabel}
            </div>
            <div className="mt-0.5 text-sm font-bold text-[#FFE99D]">
              {nextPrize
                ? `${getReversePrizeLabel(totalWinnersCount + 1, lang)} • ${
                    lang === 'hi' ? nextPrize.tier.nameHi : nextPrize.tier.nameEn
                  }${
                    nextPrize.tier.winnersCount > 1
                      ? ` (${nextPrize.nextSlot}/${nextPrize.tier.winnersCount})`
                      : ''
                  } — ${nextPrize.tier.coinsPerWinner} ${TRANSLATIONS[lang].bowl.coinsWord}`
                : t.finalWinnerDone}
            </div>
          </div>
        </div>

        {nextPrize && isOperator && (
          <button
            type="button"
            onClick={onNextWinner}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#FFF1B8] bg-gradient-to-r from-[#C8961E] via-[#F7DE7B] to-[#C8961E] px-6 py-2.5 text-sm font-extrabold text-[#25030A] shadow-lg transition hover:scale-105 active:scale-95"
          >
            <Sparkles className="h-4 w-4" />
            <span>{TRANSLATIONS[lang].stage.nextWinner}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </motion.div>
  );
};

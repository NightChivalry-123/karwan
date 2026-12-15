import React from 'react';
import { CheckCircle2, Clock, Sparkles, Trophy } from 'lucide-react';
import {
  getCurrentPrizeProgress,
  getReversePrizeLabel,
  PRIZE_TIERS,
  TOTAL_SILVER_COINS,
  TOTAL_WINNERS_COUNT,
} from '../engine/drawEngine';
import { Language, WinnerRecord } from '../engine/types';
import { TRANSLATIONS } from '../i18n/translations';
import { SilverCoinIcon } from './IndianOrnament';

interface PrizeGridSectionProps {
  lang: Language;
  winners: readonly WinnerRecord[];
}

export const PrizeGridSection: React.FC<PrizeGridSectionProps> = ({
  lang,
  winners,
}) => {
  const t = TRANSLATIONS[lang].prizes;
  const activePrize = getCurrentPrizeProgress(winners);

  return (
    <section id="prizes" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#3B0814]/80 px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#FFE79B]">
          <Trophy className="h-3.5 w-3.5" />
          <span>27 {t.winnersWord} • 291 {t.silverCoins}</span>
        </div>
        <h2 className="gold-text-gradient mt-2 font-display text-2xl font-extrabold sm:text-4xl">
          {t.sectionTitle}
        </h2>
        <p className="mt-1 text-sm text-[#E7D3AD]">{t.sectionSubtitle}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PRIZE_TIERS.map((tier) => {
          const tierWinners = winners.filter((w) => w.prizeId === tier.id);
          const isComplete = tierWinners.length >= tier.winnersCount;
          const isActive = activePrize?.tier.id === tier.id;
          const title = lang === 'hi' ? tier.nameHi : tier.nameEn;

          return (
            <div
              key={tier.id}
              className={`relative flex flex-col justify-between rounded-2xl border p-4 transition ${
                isActive
                  ? 'border-[#FFE685] bg-gradient-to-b from-[#530E1F] to-[#27050D] shadow-[0_0_32px_rgba(249,224,118,0.28)]'
                  : isComplete
                  ? 'border-emerald-400/45 bg-gradient-to-b from-[#173024]/70 to-[#140509]'
                  : 'border-[#D4AF37]/30 bg-[#24050C]/80'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-lg font-extrabold text-[#FFF3CE]">
                    {title}
                  </h3>
                  {isComplete ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-200">
                      <CheckCircle2 className="h-3 w-3" />
                      {t.completedBadge}
                    </span>
                  ) : isActive ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FFE685]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#FFE89C]">
                      <Sparkles className="h-3 w-3" />
                      {t.activeBadge}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-[#CBB58A]">
                      <Clock className="h-3 w-3" />
                      {t.pendingBadge}
                    </span>
                  )}
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <SilverCoinIcon size={28} />
                  <div>
                    <div className="text-xl font-black text-white">
                      {tier.coinsPerWinner}{' '}
                      <span className="text-xs font-semibold text-[#CFD9E6]">
                        {t.silverCoins}
                      </span>
                    </div>
                    <div className="text-xs text-[#DFC8A0]">
                      {tier.winnersCount}{' '}
                      {tier.winnersCount === 1 ? t.winnerWord : t.winnersWord} •{' '}
                      {t.totalCoinsCol}: {tier.totalCoins}
                    </div>
                  </div>
                </div>
              </div>

              {/* Winner Tokens Badges inside Prize Card */}
              <div className="mt-4 border-t border-white/10 pt-3">
                {tierWinners.length === 0 ? (
                  <div className="text-xs italic text-[#BFA87E]">—</div>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {tierWinners.map((w) => (
                      <span
                        key={w.id}
                        className="rounded-lg border border-[#D4AF37]/50 bg-[#150307] px-2 py-0.5 font-display text-xs font-bold text-[#FFE693]"
                      >
                        {getReversePrizeLabel(w.drawIndex, lang)}: {w.token}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Grand Total Bar */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D4AF37]/45 bg-[#2A060E]/90 px-5 py-3.5 text-sm">
        <span className="font-bold text-[#FFE89C]">{t.totalRowLabel}</span>
        <span className="font-extrabold text-white">
          {TOTAL_WINNERS_COUNT} {t.winnersWord} • {TOTAL_SILVER_COINS} {t.silverCoins} (2,910g)
        </span>
      </div>
    </section>
  );
};

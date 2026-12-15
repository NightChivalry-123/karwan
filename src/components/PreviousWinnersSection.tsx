import React, { useMemo, useState } from 'react';
import { History, Search } from 'lucide-react';
import { getReversePrizeLabel } from '../engine/drawEngine';
import { Language, WinnerRecord } from '../engine/types';
import { TRANSLATIONS } from '../i18n/translations';
import { SilverCoinIcon } from './IndianOrnament';

interface PreviousWinnersSectionProps {
  lang: Language;
  winners: readonly WinnerRecord[];
}

export const PreviousWinnersSection: React.FC<PreviousWinnersSectionProps> = ({
  lang,
  winners,
}) => {
  const t = TRANSLATIONS[lang].winnersSection;
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const reversed = [...winners].reverse();
    if (!q) return reversed;
    return reversed.filter(
      (w) =>
        String(w.token).includes(q) ||
        w.prizeNameEn.toLowerCase().includes(q) ||
        w.prizeNameHi.toLowerCase().includes(q),
    );
  }, [winners, query]);

  return (
    <section id="winners" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <div className="gold-metallic-border rounded-3xl bg-[#20040B]/85 p-5 sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F9E076]">
              <History className="h-4 w-4" />
              <span>{winners.length} / 27</span>
            </div>
            <h2 className="gold-text-gradient font-display text-2xl font-extrabold sm:text-3xl">
              {t.title}
            </h2>
            <p className="text-xs text-[#DFC79F] sm:text-sm">{t.subtitle}</p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D4AF37]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full rounded-full border border-[#D4AF37]/40 bg-[#120206] py-2 pl-9 pr-4 text-xs text-white placeholder-[#9C8258] focus:border-[#FFE588] focus:outline-none sm:text-sm"
            />
          </div>
        </div>

        {winners.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-[#D4AF37]/30 bg-black/25 py-10 text-center text-sm text-[#D8C19B]">
            {t.emptyState}
          </div>
        ) : (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#D4AF37]/30 text-xs uppercase tracking-wider text-[#E8CE96]">
                  <th className="px-3 py-2.5">{t.drawNo}</th>
                  <th className="px-3 py-2.5">{t.tokenNo}</th>
                  <th className="px-3 py-2.5">{t.prizeCol}</th>
                  <th className="px-3 py-2.5">{t.coinsCol}</th>
                  <th className="px-3 py-2.5 text-right">{t.balanceAfterCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {filtered.map((w) => (
                  <tr key={w.id} className="transition hover:bg-white/5">
                    <td className="px-3 py-3 font-semibold text-[#D6BF97]">
                      {getReversePrizeLabel(w.drawIndex, lang)}
                    </td>
                    <td className="px-3 py-3">
                      <span className="inline-block rounded-lg border border-[#D4AF37]/50 bg-[#140307] px-3 py-1 font-display text-base font-black tracking-wider text-[#FFE68F]">
                        {String(w.token).padStart(4, '0')}
                      </span>
                    </td>
                    <td className="px-3 py-3 font-semibold text-[#FFF4D6]">
                      {lang === 'hi' ? w.prizeNameHi : w.prizeNameEn}
                      {w.totalSlotsInTier > 1
                        ? ` (${w.slotIndex}/${w.totalSlotsInTier})`
                        : ''}
                    </td>
                    <td className="px-3 py-3">
                      <span className="inline-flex items-center gap-1.5 font-bold text-[#E6EEF8]">
                        <SilverCoinIcon size={18} />
                        {w.coinsAwarded}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-right font-bold text-[#B9C8DA]">
                      {w.remainingCoinsAfter}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};

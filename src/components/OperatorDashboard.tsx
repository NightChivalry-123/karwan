import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Lock,
  Maximize,
  Minimize,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Square,
  Undo2,
  Unlock,
  Zap,
} from 'lucide-react';
import {
  getCurrentPrizeProgress,
  getReversePrizeLabel,
  PRIZE_TIERS,
  TOTAL_WINNERS_COUNT,
} from '../engine/drawEngine';
import { Language, PersistedDrawState } from '../engine/types';
import { TRANSLATIONS } from '../i18n/translations';

export const DEFAULT_OPERATOR_PIN = '2026';

interface OperatorDashboardProps {
  lang: Language;
  state: PersistedDrawState;
  isOperator: boolean;
  isFullscreen: boolean;
  autoSeventhRunning: boolean;
  onAuthorizeOperator: (authorized: boolean) => void;
  onStartDraw: () => void;
  onCompleteReveal: () => void;
  onNextWinner: () => void;
  onStartAutoSeventh: () => void;
  onStopAutoSeventh: () => void;
  onUndoLast: () => void;
  onResetEvent: () => void;
  onDownloadCsv: () => void;
  onToggleFullscreen: () => void;
}

export const OperatorDashboard: React.FC<OperatorDashboardProps> = ({
  lang,
  state,
  isOperator,
  isFullscreen,
  autoSeventhRunning,
  onAuthorizeOperator,
  onStartDraw,
  onCompleteReveal,
  onNextWinner,
  onStartAutoSeventh,
  onStopAutoSeventh,
  onUndoLast,
  onResetEvent,
  onDownloadCsv,
  onToggleFullscreen,
}) => {
  const t = TRANSLATIONS[lang].operator;
  const st = TRANSLATIONS[lang].stage;

  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [confirmAction, setConfirmAction] = useState<'undo' | 'reset' | null>(null);

  const currentPrize = getCurrentPrizeProgress(state.winners);
  const remainingCategories = PRIZE_TIERS.filter((tier) => {
    const count = state.winners.filter((w) => w.prizeId === tier.id).length;
    return count < tier.winnersCount;
  });

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === DEFAULT_OPERATOR_PIN) {
      setPinError(false);
      setPinInput('');
      onAuthorizeOperator(true);
    } else {
      setPinError(true);
    }
  };

  const canStart =
    isOperator &&
    state.phase === 'idle' &&
    !state.fifthCelebrationActive &&
    state.winners.length < TOTAL_WINNERS_COUNT;

  const canCompleteReveal = isOperator && state.phase === 'rolling';
  const canNextWinner =
    isOperator &&
    state.phase === 'revealed' &&
    !state.fifthCelebrationActive &&
    state.winners.length < TOTAL_WINNERS_COUNT;

  return (
    <section id="operator" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <div className="gold-metallic-border rounded-3xl bg-gradient-to-b from-[#2A060E] to-[#140206] p-5 sm:p-7">
        {/* Header + Lock Status */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#D4AF37]/25 pb-5 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F9E076]">
              <ShieldCheck className="h-4 w-4" />
              <span>
                {isOperator
                  ? TRANSLATIONS[lang].nav.operatorAuthorized
                  : TRANSLATIONS[lang].nav.operatorLocked}
              </span>
            </div>
            <h2 className="gold-text-gradient font-display text-2xl font-extrabold sm:text-3xl">
              {t.title}
            </h2>
            <p className="text-xs text-[#DEC79F] sm:text-sm">{t.subtitle}</p>
          </div>

          {isOperator ? (
            <button
              type="button"
              onClick={() => onAuthorizeOperator(false)}
              className="inline-flex items-center gap-2 self-start rounded-full border border-emerald-400/50 bg-emerald-950/60 px-4 py-2 text-xs font-bold text-emerald-200 transition hover:bg-emerald-900/70 sm:self-auto"
            >
              <Unlock className="h-4 w-4" />
              <span>{t.lockBtn}</span>
            </button>
          ) : (
            <form onSubmit={handleUnlockSubmit} className="flex flex-wrap items-center gap-2">
              <input
                type="password"
                inputMode="numeric"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setPinError(false);
                }}
                placeholder={t.pinPlaceholder}
                aria-label={t.pinLabel}
                className="w-40 rounded-full border border-[#D4AF37]/50 bg-[#0E0104] px-4 py-2 text-xs text-white placeholder-[#9C8258] focus:border-[#FFE588] focus:outline-none sm:text-sm"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F7DE7B] px-4 py-2 text-xs font-extrabold text-[#24030A] shadow transition hover:scale-105 sm:text-sm"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>{t.unlockBtn}</span>
              </button>
            </form>
          )}
        </div>

        {!isOperator && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#E5CFA6]">
            <span>{t.pinHint} ({t.pinLabel})</span>
            {pinError && <span className="font-bold text-rose-400">{t.wrongPin}</span>}
          </div>
        )}

        {/* Live Telemetry Stats */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: t.statsTokensDrawn, value: String(state.drawnTokens.length) },
            {
              label: t.statsTotalWinners,
              value: `${state.winners.length} / ${TOTAL_WINNERS_COUNT}`,
            },
            {
              label: t.statsCurrentPrize,
              value: currentPrize
                ? `${getReversePrizeLabel(state.winners.length + 1, lang)} • ${
                    lang === 'hi'
                      ? currentPrize.tier.nameHi
                      : currentPrize.tier.nameEn
                  }`
                : '—',
            },
            {
              label: t.statsPrizeProgress,
              value: currentPrize
                ? `${currentPrize.nextSlot} / ${currentPrize.tier.winnersCount}`
                : `${TOTAL_WINNERS_COUNT} / ${TOTAL_WINNERS_COUNT}`,
            },
            {
              label: t.statsRemainingCoins,
              value: `${state.remainingCoins}`,
            },
            {
              label: t.statsRemainingCategories,
              value: `${remainingCategories.length}`,
            },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-[#D4AF37]/25 bg-black/30 p-3.5"
            >
              <div className="text-[11px] font-medium text-[#D9BE8F]">
                {stat.label}
              </div>
              <div className="mt-1 font-display text-lg font-extrabold text-white sm:text-xl">
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Remaining Prize Categories Chips */}
        {remainingCategories.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#DEC79F]">
              {t.statsRemainingCategories}:
            </span>
            {remainingCategories.map((tier) => {
              const done = state.winners.filter((w) => w.prizeId === tier.id).length;
              return (
                <span
                  key={tier.id}
                  className="rounded-full border border-[#D4AF37]/30 bg-[#3B0814]/75 px-3 py-1 text-xs font-medium text-[#FFEAB6]"
                >
                  {lang === 'hi' ? tier.nameHi : tier.nameEn} ({done}/{tier.winnersCount})
                </span>
              );
            })}
          </div>
        )}

        {/* Controls Grid */}
        <div className="mt-6">
          <div className="mb-3 text-xs font-bold uppercase tracking-wider text-[#F9E076]">
            {t.controlsTitle}
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              disabled={!canStart}
              onClick={onStartDraw}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#C8961E] to-[#F7DE7B] px-4 py-2.5 text-xs font-extrabold text-[#24030A] shadow transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
            >
              <Play className="h-4 w-4" />
              <span>{st.startDraw}</span>
            </button>

            <button
              type="button"
              disabled={!canCompleteReveal}
              onClick={onCompleteReveal}
              className="inline-flex items-center gap-2 rounded-xl border border-amber-300/60 bg-amber-500/20 px-4 py-2.5 text-xs font-bold text-amber-100 transition hover:bg-amber-500/30 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
            >
              <Zap className="h-4 w-4" />
              <span>{st.completeReveal}</span>
            </button>

            <button
              type="button"
              disabled={!canNextWinner}
              onClick={onNextWinner}
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/50 bg-emerald-500/20 px-4 py-2.5 text-xs font-bold text-emerald-100 transition hover:bg-emerald-500/30 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
            >
              <Sparkles className="h-4 w-4" />
              <span>{st.nextWinner}</span>
            </button>

            {currentPrize?.tier.id === 'seventh' && (
              autoSeventhRunning ? (
                <button
                  type="button"
                  disabled={!isOperator}
                  onClick={onStopAutoSeventh}
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-rose-400 bg-rose-600/80 px-4 py-2.5 text-xs font-extrabold text-white shadow transition hover:bg-rose-500 disabled:opacity-40 sm:text-sm"
                >
                  <Square className="h-4 w-4 fill-current" />
                  <span>{st.stopAutoSeventh}</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!isOperator || state.phase === 'rolling'}
                  onClick={onStartAutoSeventh}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#FFE588]/60 bg-[#4A0B1B] px-4 py-2.5 text-xs font-bold text-[#FFE89C] transition hover:bg-[#611024] disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
                >
                  <Play className="h-4 w-4" />
                  <span>{st.startAutoSeventh}</span>
                </button>
              )
            )}

            <button
              type="button"
              disabled={!isOperator || state.winners.length === 0 || state.phase === 'rolling'}
              onClick={() => setConfirmAction('undo')}
              className="inline-flex items-center gap-2 rounded-xl border border-orange-400/50 bg-orange-950/50 px-4 py-2.5 text-xs font-bold text-orange-200 transition hover:bg-orange-900/60 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
            >
              <Undo2 className="h-4 w-4" />
              <span>{t.undoLast}</span>
            </button>

            <button
              type="button"
              disabled={!isOperator || state.phase === 'rolling'}
              onClick={() => setConfirmAction('reset')}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-500/50 bg-rose-950/60 px-4 py-2.5 text-xs font-bold text-rose-200 transition hover:bg-rose-900/70 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
            >
              <RotateCcw className="h-4 w-4" />
              <span>{t.resetEvent}</span>
            </button>

            <button
              type="button"
              disabled={state.winners.length === 0}
              onClick={onDownloadCsv}
              className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/50 bg-[#3B0A16] px-4 py-2.5 text-xs font-bold text-[#FFE9A6] transition hover:bg-[#520F20] disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
            >
              <Download className="h-4 w-4" />
              <span>{t.downloadCsv}</span>
            </button>

            <button
              type="button"
              onClick={onToggleFullscreen}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/20 sm:text-sm"
            >
              {isFullscreen ? (
                <Minimize className="h-4 w-4" />
              ) : (
                <Maximize className="h-4 w-4" />
              )}
              <span>
                {isFullscreen
                  ? TRANSLATIONS[lang].nav.exitFullscreen
                  : TRANSLATIONS[lang].nav.fullscreen}
              </span>
            </button>
          </div>
        </div>

        <p className="mt-4 flex items-center gap-2 text-xs text-[#CAB58D]">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{t.persistenceNote}</span>
        </p>
      </div>

      {/* Confirmation Modal for Undo & Reset */}
      {confirmAction && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="gold-metallic-border w-full max-w-md rounded-3xl bg-[#25050C] p-6 text-center shadow-2xl">
            <AlertTriangle className="mx-auto h-10 w-10 text-amber-400" />
            <h3 className="mt-3 font-display text-xl font-extrabold text-[#FFE89E]">
              {confirmAction === 'undo' ? t.confirmUndoTitle : t.confirmResetTitle}
            </h3>
            <p className="mt-2 text-sm text-[#EAD6B3]">
              {confirmAction === 'undo' ? t.confirmUndoBody : t.confirmResetBody}
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setConfirmAction(null)}
                className="rounded-full border border-white/25 px-5 py-2 text-sm font-semibold text-white hover:bg-white/10"
              >
                {t.confirmCancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirmAction === 'undo') onUndoLast();
                  else onResetEvent();
                  setConfirmAction(null);
                }}
                className="rounded-full bg-rose-600 px-5 py-2 text-sm font-bold text-white hover:bg-rose-500"
              >
                {t.confirmYes}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

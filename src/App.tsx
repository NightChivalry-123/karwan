import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  History,
  Lock,
  Maximize,
  Minimize,
  Music,
  Play,
  Sparkles,
  Square,
  Unlock,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { soundEngine } from './audio/soundEngine';
import { ConfettiOverlay } from './components/ConfettiOverlay';
import {
  EventInfoSection,
  FooterSection,
} from './components/EventInfoAndFooter';
import { FiveMemberCelebration } from './components/FiveMemberCelebration';
import { MandalaBackdrop, SilverCoinIcon } from './components/IndianOrnament';
import { IntroCoinRain } from './components/IntroCoinRain';
import { MascotCurtainReveal } from './components/MascotCurtainReveal';
import { MechanicalNumberReveal } from './components/MechanicalNumberReveal';
import { OperatorDashboard } from './components/OperatorDashboard';
import { PreviousWinnersSection } from './components/PreviousWinnersSection';
import { PrizeGridSection } from './components/PrizeGridSection';
import { WinnerAnnouncementCard } from './components/WinnerAnnouncementCard';
import {
  beginDrawRoll,
  commitRevealedWinner,
  completeFifthCelebration,
  createInitialDrawState,
  formatWinnersCsv,
  getCurrentPrizeProgress,
  getReversePrizeLabel,
  markFirstCurtainRevealed,
  prepareNextWinner,
  TOTAL_WINNERS_COUNT,
  undoLastDraw,
} from './engine/drawEngine';
import { defaultDrawStorage } from './engine/storage';
import { Language, PersistedDrawState } from './engine/types';
import { TRANSLATIONS } from './i18n/translations';

export function App() {
  // Bilingual state — Hindi is default
  const [lang, setLang] = useState<Language>('hi');
  const t = TRANSLATIONS[lang];

  // Intro silver coin rain ALWAYS shows on fresh page open
  const [showIntro, setShowIntro] = useState<boolean>(true);

  // Persistent Draw State loaded from localStorage
  const [drawState, setDrawState] = useState<PersistedDrawState>(() =>
    defaultDrawStorage.load(),
  );

  // Operator authorization (prevents accidental clicks on live stage)
  const [isOperator, setIsOperator] = useState<boolean>(false);

  // Audio UI state (default muted until visitor interacts)
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [musicEnabled, setMusicEnabled] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(65);

  // Visual cue states
  const [forceSnapSignal, setForceSnapSignal] = useState<number>(0);
  const [confettiBurstKey, setConfettiBurstKey] = useState<number>(0);
  const [bowlPulseKey, setBowlPulseKey] = useState<number>(0);
  const [lastAwardedCoins, setLastAwardedCoins] = useState<number>(0);
  const [shouldAnimateFirstReveal, setShouldAnimateFirstReveal] =
    useState<boolean>(false);
  const [celebrationModalOpen, setCelebrationModalOpen] = useState<boolean>(
    () => defaultDrawStorage.load().fifthCelebrationActive,
  );
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // 7th Prize only: automatic 3-second slot rotation & operator stop control
  const [autoSeventhRunning, setAutoSeventhRunning] = useState<boolean>(false);
  const [autoCountdown, setAutoCountdown] = useState<number | null>(null);

  // Persist every drawState change to storage adapter
  useEffect(() => {
    defaultDrawStorage.save(drawState);
  }, [drawState]);

  // Track browser fullscreen changes
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const syncAudioFromEngine = useCallback(() => {
    const s = soundEngine.getSettings();
    setSoundEnabled(s.soundEnabled);
    setMusicEnabled(s.musicEnabled);
    setVolume(Math.round(s.volume * 100));
  }, []);

  const handleEnterOrSkipIntro = useCallback(async () => {
    await soundEngine.unlockOnInteraction(true);
    syncAudioFromEngine();
    soundEngine.playCoinRainBurst(7);
    soundEngine.startMusicLoop('festive');
    setShowIntro(false);
  }, [syncAudioFromEngine]);

  const handleToggleSound = useCallback(async () => {
    if (!soundEngine.isUnlocked()) {
      await soundEngine.unlockOnInteraction(false);
    }
    const next = !soundEnabled;
    soundEngine.setSoundEnabled(next);
    setSoundEnabled(next);
    if (next) {
      soundEngine.playCoinClink(1.1, 0.2);
    }
  }, [soundEnabled]);

  const handleToggleMusic = useCallback(async () => {
    if (!soundEngine.isUnlocked()) {
      await soundEngine.unlockOnInteraction(false);
    }
    const next = !musicEnabled;
    soundEngine.setMusicEnabled(next);
    setMusicEnabled(next);
    if (next) {
      soundEngine.startMusicLoop(
        celebrationModalOpen ? 'celebration' : 'festive',
      );
    }
  }, [musicEnabled, celebrationModalOpen]);

  const handleVolumeChange = useCallback((val: number) => {
    setVolume(val);
    soundEngine.setVolume(val / 100);
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial on unsupported mobile browsers
    }
  }, []);

  // Operator actions
  const handleStartDraw = useCallback(() => {
    if (!isOperator) return;
    const progress = getCurrentPrizeProgress(drawState.winners);
    if (progress?.tier.id === 'seventh') {
      setAutoSeventhRunning(true);
    }
    setDrawState((prev) => {
      try {
        return beginDrawRoll(prev);
      } catch {
        return prev;
      }
    });
  }, [isOperator, drawState.winners]);

  const handleStartAutoSeventh = useCallback(() => {
    if (!isOperator) return;
    const progress = getCurrentPrizeProgress(drawState.winners);
    if (progress?.tier.id !== 'seventh') return;
    setAutoSeventhRunning(true);
    setAutoCountdown(null);
    setDrawState((prev) => {
      try {
        const prepped = prev.phase === 'revealed' ? prepareNextWinner(prev) : prev;
        if (prepped.phase !== 'idle') return prev;
        return beginDrawRoll(prepped);
      } catch {
        return prev;
      }
    });
  }, [isOperator, drawState.winners]);

  const handleStopAutoSeventh = useCallback(() => {
    setAutoSeventhRunning(false);
    setAutoCountdown(null);
  }, []);

  const handleCompleteReveal = useCallback(() => {
    if (!isOperator || drawState.phase !== 'rolling') return;
    setForceSnapSignal((n) => n + 1);
  }, [isOperator, drawState.phase]);

  const handleRevealComplete = useCallback(() => {
    setDrawState((prev) => {
      if (prev.phase !== 'rolling') return prev;
      const { state: nextState, newWinner, triggeredFifthCelebration } =
        commitRevealedWinner(prev);

      if (newWinner) {
        setLastAwardedCoins(newWinner.coinsAwarded);
        setBowlPulseKey((k) => k + 1);
        setConfettiBurstKey((k) => k + 1);
        soundEngine.playWinnerAnnouncement();

        const bowlDelay = !prev.firstCurtainRevealed ? 2300 : 350;
        window.setTimeout(() => {
          soundEngine.playCoinBowlDeduction(newWinner.coinsAwarded);
        }, bowlDelay);

        if (!prev.firstCurtainRevealed) {
          setShouldAnimateFirstReveal(true);
        }

        if (nextState.remainingCoins === 0) {
          window.setTimeout(() => {
            soundEngine.playGrandCompletion();
          }, 1200);
        }

        if (triggeredFifthCelebration) {
          window.setTimeout(() => {
            setCelebrationModalOpen(true);
          }, 2300);
        }
      }
      return nextState;
    });
  }, []);

  const handleFirstCurtainRevealDone = useCallback(() => {
    setShouldAnimateFirstReveal(false);
    setDrawState((prev) => markFirstCurtainRevealed(prev));
  }, []);

  const handleContinueAfterFifthCelebration = useCallback(() => {
    setCelebrationModalOpen(false);
    setDrawState((prev) => completeFifthCelebration(prev));
    soundEngine.playCoinClink(1.15, 0.2);
  }, []);

  const handleNextWinner = useCallback(() => {
    if (!isOperator) return;
    setDrawState((prev) => prepareNextWinner(prev));
  }, [isOperator]);

  const handleUndoLast = useCallback(() => {
    if (!isOperator) return;
    setAutoSeventhRunning(false);
    setAutoCountdown(null);
    setCelebrationModalOpen(false);
    setLastAwardedCoins(0);
    setDrawState((prev) => undoLastDraw(prev));
  }, [isOperator]);

  const handleResetEvent = useCallback(() => {
    if (!isOperator) return;
    setAutoSeventhRunning(false);
    setAutoCountdown(null);
    setCelebrationModalOpen(false);
    setLastAwardedCoins(0);
    setShouldAnimateFirstReveal(false);
    defaultDrawStorage.clear();
    setDrawState(createInitialDrawState());
  }, [isOperator]);

  const handleDownloadCsv = useCallback(() => {
    const csv = formatWinnersCsv(drawState.winners);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `karwaan-2.0-lucky-draw-2026-winners-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [drawState.winners]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const currentPrize = getCurrentPrizeProgress(drawState.winners);
  const isSeventhPrize = currentPrize?.tier.id === 'seventh';

  // Stop 7th-prize auto-rotation automatically once all 20 winners of 7th Prize are complete
  useEffect(() => {
    if (!isSeventhPrize && autoSeventhRunning) {
      setAutoSeventhRunning(false);
      setAutoCountdown(null);
    }
  }, [isSeventhPrize, autoSeventhRunning]);

  // 7th Prize only: rotate next slot automatically 3 seconds after reveal
  useEffect(() => {
    if (
      !autoSeventhRunning ||
      !isSeventhPrize ||
      drawState.phase !== 'revealed' ||
      shouldAnimateFirstReveal
    ) {
      setAutoCountdown(null);
      return;
    }

    setAutoCountdown(3);
    const t2 = window.setTimeout(() => setAutoCountdown(2), 1000);
    const t1 = window.setTimeout(() => setAutoCountdown(1), 2000);
    const tRotate = window.setTimeout(() => {
      setAutoCountdown(null);
      setDrawState((prev) => {
        const nextP = getCurrentPrizeProgress(prev.winners);
        if (!nextP || nextP.tier.id !== 'seventh') return prev;
        try {
          const prepped = prepareNextWinner(prev);
          return beginDrawRoll(prepped);
        } catch {
          return prev;
        }
      });
    }, 3000);

    return () => {
      window.clearTimeout(t2);
      window.clearTimeout(t1);
      window.clearTimeout(tRotate);
    };
  }, [autoSeventhRunning, isSeventhPrize, drawState.phase, shouldAnimateFirstReveal]);

  const latestWinner =
    drawState.winners.length > 0
      ? drawState.winners[drawState.winners.length - 1]
      : null;

  const isRevealedOnStage =
    (drawState.phase === 'revealed' || drawState.phase === 'completed') &&
    drawState.activeToken !== null;

  const currentPrizeBannerText = (() => {
    if (!currentPrize) return t.stage.allCompleteTitle;
    const rankLabel = getReversePrizeLabel(drawState.winners.length + 1, lang);
    if (currentPrize.tier.id === 'seventh') {
      return `${rankLabel} • ${t.stage.seventhProgress(
        currentPrize.nextSlot,
        currentPrize.tier.winnersCount,
      )}`;
    }
    const tierName =
      lang === 'hi' ? currentPrize.tier.nameHi : currentPrize.tier.nameEn;
    return currentPrize.tier.id === 'bumper'
      ? tierName
      : `${rankLabel} • ${tierName}`;
  })();

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Golden Confetti & Silver Particles Layer */}
      <ConfettiOverlay burstKey={confettiBurstKey} />

      {/* Opening Silver Coin Rain Introduction (always appears on fresh open) */}
      <AnimatePresence>
        {showIntro && (
          <IntroCoinRain
            lang={lang}
            onLanguageChange={setLang}
            onEnterDraw={handleEnterOrSkipIntro}
            onSkipIntro={handleEnterOrSkipIntro}
          />
        )}
      </AnimatePresence>

      {/* Special 5-Member Celebration Scene Immediately After 5th Prize */}
      <AnimatePresence>
        {celebrationModalOpen && drawState.fifthCelebrationActive && (
          <FiveMemberCelebration
            lang={lang}
            remainingCoins={drawState.remainingCoins}
            onContinue={handleContinueAfterFifthCelebration}
          />
        )}
      </AnimatePresence>

      {/* Subtle Ambient Mandala */}
      <div className="pointer-events-none fixed -top-44 left-1/2 -z-10 -translate-x-1/2 opacity-25">
        <MandalaBackdrop className="h-[680px] w-[680px]" />
      </div>

      {/* Top Sticky Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-[#D4AF37]/30 bg-[#1B0308]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <SilverCoinIcon size={32} />
            <div>
              <div className="gold-text-gradient font-display text-sm font-black leading-tight sm:text-base">
                {t.intro.orgName}
              </div>
              <div className="text-[11px] font-semibold text-[#EAD4AA]">
                {t.intro.eventTitle}
              </div>
            </div>
          </div>

          {/* Nav Links (Desktop) */}
          <nav className="hidden items-center gap-4 text-xs font-semibold text-[#F2DFBA] lg:flex">
            <button
              type="button"
              onClick={() => scrollToSection('stage')}
              className="hover:text-[#FFE588]"
            >
              {t.nav.stage}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('prizes')}
              className="hover:text-[#FFE588]"
            >
              {t.nav.prizes}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('winners')}
              className="hover:text-[#FFE588]"
            >
              {t.nav.winners}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('operator')}
              className="hover:text-[#FFE588]"
            >
              {t.nav.operator}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('event-info')}
              className="hover:text-[#FFE588]"
            >
              {t.nav.eventInfo}
            </button>
          </nav>

          {/* Controls: Language, Audio, Operator Badge, Fullscreen */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {/* Language Switcher */}
            <div
              className="inline-flex rounded-full border border-[#D4AF37]/45 bg-[#2A050D] p-0.5"
              role="group"
              aria-label="Language Switcher"
            >
              <button
                type="button"
                onClick={() => setLang('hi')}
                className={`rounded-full px-2.5 py-1 text-xs font-bold transition ${
                  lang === 'hi'
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#F7DE7B] text-[#24030A]'
                    : 'text-[#F5E4BF] hover:text-white'
                }`}
              >
                हिंदी
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`rounded-full px-2.5 py-1 text-xs font-bold transition ${
                  lang === 'en'
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#F7DE7B] text-[#24030A]'
                    : 'text-[#F5E4BF] hover:text-white'
                }`}
              >
                English
              </button>
            </div>

            {/* Sound Toggle */}
            <button
              type="button"
              onClick={handleToggleSound}
              title={soundEnabled ? t.nav.soundOn : t.nav.soundOff}
              aria-label={soundEnabled ? t.nav.soundOn : t.nav.soundOff}
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-xs font-semibold transition ${
                soundEnabled
                  ? 'border-[#D4AF37]/60 bg-[#3E0916] text-[#FFE89C]'
                  : 'border-white/20 bg-black/30 text-white/65'
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">
                {soundEnabled ? t.nav.soundOn : t.nav.soundOff}
              </span>
            </button>

            {/* Music Toggle */}
            <button
              type="button"
              onClick={handleToggleMusic}
              title={musicEnabled ? t.nav.musicOn : t.nav.musicOff}
              aria-label={musicEnabled ? t.nav.musicOn : t.nav.musicOff}
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-xs font-semibold transition ${
                musicEnabled
                  ? 'border-[#D4AF37]/60 bg-[#3E0916] text-[#FFE89C]'
                  : 'border-white/20 bg-black/30 text-white/65'
              }`}
            >
              <Music className="h-3.5 w-3.5" />
              <span className="hidden md:inline">
                {musicEnabled ? t.nav.musicOn : t.nav.musicOff}
              </span>
            </button>

            {/* Volume Slider */}
            <div className="hidden items-center gap-1.5 rounded-full border border-[#D4AF37]/30 bg-[#26040C] px-2.5 py-1 md:flex">
              <input
                type="range"
                min={0}
                max={100}
                value={volume}
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                aria-label={t.nav.volume}
                className="h-1.5 w-16 accent-[#F7DE7B]"
              />
            </div>

            {/* Operator Lock Indicator */}
            <button
              type="button"
              onClick={() => scrollToSection('operator')}
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-xs font-bold transition ${
                isOperator
                  ? 'border-emerald-400/60 bg-emerald-950/70 text-emerald-200'
                  : 'border-[#D4AF37]/40 bg-[#320611] text-[#FFE6A3]'
              }`}
            >
              {isOperator ? (
                <Unlock className="h-3.5 w-3.5" />
              ) : (
                <Lock className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">
                {isOperator ? t.nav.operatorAuthorized : t.nav.operatorLocked}
              </span>
            </button>

            {/* Fullscreen */}
            <button
              type="button"
              onClick={handleToggleFullscreen}
              aria-label={
                isFullscreen ? t.nav.exitFullscreen : t.nav.fullscreen
              }
              className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/40 bg-[#320611] p-1.5 text-xs font-semibold text-[#FFE6A3] hover:bg-[#490B1A] sm:px-3"
            >
              {isFullscreen ? (
                <Minimize className="h-3.5 w-3.5" />
              ) : (
                <Maximize className="h-3.5 w-3.5" />
              )}
              <span className="hidden xl:inline">
                {isFullscreen ? t.nav.exitFullscreen : t.nav.fullscreen}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {/* LIVE LUCKY DRAW STAGE */}
        <section
          id="stage"
          className="mx-auto w-full max-w-7xl px-3 py-6 sm:px-6 sm:py-8"
        >
          {/* Current Prize Banner */}
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#3A0814]/90 px-4 py-1 text-xs font-extrabold uppercase tracking-[0.22em] text-[#FFE89C]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-rose-500" />
              <span>{t.stage.liveBadge}</span>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#DEC79F] sm:text-sm">
                {t.stage.currentPrizeLabel}:
              </span>
              <span className="gold-text-gradient font-display text-2xl font-black sm:text-4xl">
                {currentPrizeBannerText}
              </span>
              {currentPrize && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5ECF5]/40 bg-white/10 px-3.5 py-1 text-xs font-extrabold text-white sm:text-sm">
                  <SilverCoinIcon size={18} />
                  {currentPrize.tier.coinsPerWinner} {t.bowl.coinsWord}
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-[#CBB58A]">{t.stage.tokenRangeHint}</p>
          </div>

          {/* 2-Column LED Stage Grid */}
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Left/Center: 4-Digit Mechanical Reels + Action Buttons + Winner Announcement */}
            <div className="flex flex-col gap-5 lg:col-span-7">
              <MechanicalNumberReveal
                lang={lang}
                targetToken={drawState.activeToken}
                isRolling={drawState.phase === 'rolling'}
                isRevealed={isRevealedOnStage}
                forceSnapSignal={forceSnapSignal}
                fastMode={isSeventhPrize && autoSeventhRunning}
                onRevealComplete={handleRevealComplete}
              />

              {/* 7th Prize Auto-Rotation Status Banner */}
              {isSeventhPrize && autoSeventhRunning && (
                <div className="flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-[#FFE588]/50 bg-[#3C0B19]/90 px-4 py-2.5 text-center shadow-lg">
                  <span className="h-2.5 w-2.5 animate-ping rounded-full bg-emerald-400" />
                  <span className="text-xs font-bold text-[#FFE99E] sm:text-sm">
                    {autoCountdown !== null
                      ? t.stage.autoNextIn(autoCountdown)
                      : t.stage.seventhProgress(
                          currentPrize.nextSlot,
                          currentPrize.tier.winnersCount,
                        )}
                  </span>
                </div>
              )}

              {/* Stage Draw Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3">
                {drawState.winners.length < TOTAL_WINNERS_COUNT ? (
                  isOperator ? (
                    <>
                      {drawState.phase === 'idle' && (
                        <button
                          type="button"
                          onClick={handleStartDraw}
                          disabled={drawState.fifthCelebrationActive}
                          className="inline-flex items-center gap-2 rounded-full border-2 border-[#FFF1B8] bg-gradient-to-r from-[#B8860B] via-[#F7DE7B] to-[#C8961E] px-7 py-3.5 text-sm font-extrabold text-[#24030A] shadow-[0_0_32px_rgba(247,222,123,0.45)] transition hover:scale-105 active:scale-95 disabled:opacity-40 sm:text-base"
                        >
                          <Play className="h-5 w-5 fill-current" />
                          <span>
                            {isSeventhPrize
                              ? t.stage.startAutoSeventh
                              : t.stage.startDraw}
                          </span>
                        </button>
                      )}

                      {drawState.phase === 'rolling' && (
                        <button
                          type="button"
                          onClick={handleCompleteReveal}
                          className="inline-flex items-center gap-2 rounded-full border-2 border-amber-300 bg-amber-500/25 px-7 py-3.5 text-sm font-extrabold text-amber-100 shadow-lg transition hover:bg-amber-500/35 sm:text-base"
                        >
                          <Zap className="h-5 w-5" />
                          <span>{t.stage.completeReveal}</span>
                        </button>
                      )}

                      {isSeventhPrize && autoSeventhRunning && (
                        <button
                          type="button"
                          onClick={handleStopAutoSeventh}
                          className="inline-flex items-center gap-2 rounded-full border-2 border-rose-400 bg-rose-600 px-7 py-3.5 text-sm font-extrabold text-white shadow-[0_0_25px_rgba(225,29,72,0.5)] transition hover:bg-rose-500 active:scale-95 sm:text-base"
                        >
                          <Square className="h-4 w-4 fill-current" />
                          <span>{t.stage.stopAutoSeventh}</span>
                        </button>
                      )}

                      {drawState.phase === 'revealed' &&
                        !drawState.fifthCelebrationActive &&
                        !(isSeventhPrize && autoSeventhRunning) && (
                          <>
                            <button
                              type="button"
                              onClick={handleNextWinner}
                              className="inline-flex items-center gap-2 rounded-full border-2 border-[#FFF1B8] bg-gradient-to-r from-[#B8860B] via-[#F7DE7B] to-[#C8961E] px-7 py-3.5 text-sm font-extrabold text-[#24030A] shadow-lg transition hover:scale-105 active:scale-95 sm:text-base"
                            >
                              <Sparkles className="h-5 w-5" />
                              <span>{t.stage.nextWinner}</span>
                            </button>
                            {isSeventhPrize && (
                              <button
                                type="button"
                                onClick={handleStartAutoSeventh}
                                className="inline-flex items-center gap-2 rounded-full border border-[#FFE588]/60 bg-[#4A0B1B] px-6 py-3.5 text-xs font-extrabold text-[#FFE89C] transition hover:bg-[#611024] sm:text-sm"
                              >
                                <Play className="h-4 w-4 fill-current" />
                                <span>{t.stage.startAutoSeventh}</span>
                              </button>
                            )}
                          </>
                        )}

                      {drawState.fifthCelebrationActive && (
                        <button
                          type="button"
                          onClick={() => setCelebrationModalOpen(true)}
                          className="inline-flex items-center gap-2 rounded-full border-2 border-[#FFE68C] bg-[#4A0B1D] px-7 py-3.5 text-sm font-extrabold text-[#FFE89C] shadow-lg transition hover:scale-105"
                        >
                          <Sparkles className="h-5 w-5" />
                          <span>{t.winnerAnnouncement.triggerCelebrationBtn}</span>
                        </button>
                      )}
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => scrollToSection('operator')}
                      className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#320611] px-6 py-3 text-xs font-bold text-[#FFE89C] transition hover:bg-[#490B1A] sm:text-sm"
                    >
                      <Lock className="h-4 w-4" />
                      <span>{t.stage.unlockToDraw}</span>
                    </button>
                  )
                ) : (
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/50 bg-emerald-950/60 px-6 py-3 text-sm font-extrabold text-emerald-200">
                    <CheckCircle2 className="h-5 w-5" />
                    <span>{t.stage.allCompleteTitle}</span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => scrollToSection('winners')}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#26040C]/90 px-5 py-3 text-xs font-bold text-[#F7E5C0] transition hover:border-[#F9E076] hover:text-white sm:text-sm"
                >
                  <History className="h-4 w-4" />
                  <span>{t.stage.previousWinners}</span>
                </button>

                <button
                  type="button"
                  onClick={handleToggleFullscreen}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-xs font-bold text-white transition hover:bg-white/20 sm:text-sm"
                >
                  {isFullscreen ? (
                    <Minimize className="h-4 w-4" />
                  ) : (
                    <Maximize className="h-4 w-4" />
                  )}
                  <span>
                    {isFullscreen ? t.nav.exitFullscreen : t.nav.fullscreen}
                  </span>
                </button>
              </div>

              {!isOperator && (
                <p className="text-center text-xs text-[#C8B288]">
                  {t.stage.operatorOnlyHint}
                </p>
              )}

              {/* Grand Completion Summary when all 27 awarded */}
              {drawState.winners.length >= TOTAL_WINNERS_COUNT && (
                <div className="gold-metallic-border rounded-2xl bg-gradient-to-r from-[#3D0A18] via-[#2B0610] to-[#3D0A18] p-4 text-center">
                  <div className="font-display text-lg font-extrabold text-[#FFE99D] sm:text-xl">
                    {t.stage.allCompleteTitle}
                  </div>
                  <p className="mt-1 text-xs text-[#E7D3AD] sm:text-sm">
                    {t.stage.allCompleteSubtitle}
                  </p>
                </div>
              )}

              {/* Winner Announcement Card */}
              {latestWinner &&
                (drawState.phase === 'revealed' ||
                  drawState.phase === 'completed') && (
                  <WinnerAnnouncementCard
                    lang={lang}
                    winner={latestWinner}
                    remainingCoins={drawState.remainingCoins}
                    totalWinnersCount={drawState.winners.length}
                    onNextWinner={handleNextWinner}
                    isOperator={isOperator && !drawState.fifthCelebrationActive}
                  />
                )}
            </div>

            {/* Right: Cute Male Mascot + Red Velvet Curtain + Live Silver Coin Bowl */}
            <div className="lg:col-span-5">
              <MascotCurtainReveal
                lang={lang}
                remainingCoins={drawState.remainingCoins}
                lastAwardedCoins={lastAwardedCoins}
                shouldAnimateFirstReveal={shouldAnimateFirstReveal}
                firstCurtainRevealed={drawState.firstCurtainRevealed}
                onFirstRevealComplete={handleFirstCurtainRevealDone}
                revealPulseKey={bowlPulseKey}
              />
            </div>
          </div>
        </section>

        {/* PRIZE STRUCTURE CARDS */}
        <PrizeGridSection lang={lang} winners={drawState.winners} />

        {/* PREVIOUS WINNERS HISTORY */}
        <PreviousWinnersSection lang={lang} winners={drawState.winners} />

        {/* OPERATOR DASHBOARD */}
        <OperatorDashboard
          lang={lang}
          state={drawState}
          isOperator={isOperator}
          isFullscreen={isFullscreen}
          autoSeventhRunning={autoSeventhRunning}
          onAuthorizeOperator={(auth) => {
            if (!auth) {
              setAutoSeventhRunning(false);
              setAutoCountdown(null);
            }
            setIsOperator(auth);
          }}
          onStartDraw={handleStartDraw}
          onCompleteReveal={handleCompleteReveal}
          onNextWinner={handleNextWinner}
          onStartAutoSeventh={handleStartAutoSeventh}
          onStopAutoSeventh={handleStopAutoSeventh}
          onUndoLast={handleUndoLast}
          onResetEvent={handleResetEvent}
          onDownloadCsv={handleDownloadCsv}
          onToggleFullscreen={handleToggleFullscreen}
        />

        {/* OFFICIAL EVENT INFORMATION */}
        <EventInfoSection lang={lang} />
      </main>

      {/* FOOTER */}
      <FooterSection lang={lang} />
    </div>
  );
}

export default App;

import {
  PersistedDrawState,
  PrizeProgressInfo,
  PrizeTier,
  WinnerRecord,
} from './types';

export const TOKEN_MIN = 1001;
export const TOKEN_MAX = 5999;
export const TOTAL_SILVER_COINS = 291;
export const SILVER_GRAMS_PER_COIN = 10;
export const TOTAL_WINNERS_COUNT = 27;

// Drawn in reverse order: 7th Prize (20 winners) -> 6th -> 5th -> 4th -> 3rd -> 2nd -> 1st -> Bumper Prize
export const PRIZE_TIERS: PrizeTier[] = [
  {
    id: 'seventh',
    order: 1,
    nameEn: '7th Prize',
    nameHi: 'सप्तम पुरस्कार',
    winnersCount: 20,
    coinsPerWinner: 3,
    totalCoins: 60,
    accentColor: '#C5D0DE',
  },
  {
    id: 'sixth',
    order: 2,
    nameEn: '6th Prize',
    nameHi: 'षष्ठ पुरस्कार',
    winnersCount: 1,
    coinsPerWinner: 5,
    totalCoins: 5,
    accentColor: '#D6DFEA',
  },
  {
    id: 'fifth',
    order: 3,
    nameEn: '5th Prize',
    nameHi: 'पंचम पुरस्कार',
    winnersCount: 1,
    coinsPerWinner: 11,
    totalCoins: 11,
    accentColor: '#C8A338',
  },
  {
    id: 'fourth',
    order: 4,
    nameEn: '4th Prize',
    nameHi: 'चतुर्थ पुरस्कार',
    winnersCount: 1,
    coinsPerWinner: 21,
    totalCoins: 21,
    accentColor: '#D4AF37',
  },
  {
    id: 'third',
    order: 5,
    nameEn: '3rd Prize',
    nameHi: 'तृतीय पुरस्कार',
    winnersCount: 1,
    coinsPerWinner: 31,
    totalCoins: 31,
    accentColor: '#DFB342',
  },
  {
    id: 'second',
    order: 6,
    nameEn: '2nd Prize',
    nameHi: 'द्वितीय पुरस्कार',
    winnersCount: 1,
    coinsPerWinner: 41,
    totalCoins: 41,
    accentColor: '#E8BC3E',
  },
  {
    id: 'first',
    order: 7,
    nameEn: '1st Prize',
    nameHi: 'प्रथम पुरस्कार',
    winnersCount: 1,
    coinsPerWinner: 51,
    totalCoins: 51,
    accentColor: '#F6C945',
  },
  {
    id: 'bumper',
    order: 8,
    nameEn: 'Bumper Prize',
    nameHi: 'बम्पर पुरस्कार',
    winnersCount: 1,
    coinsPerWinner: 71,
    totalCoins: 71,
    accentColor: '#FFD700',
  },
];

export function createInitialDrawState(): PersistedDrawState {
  return {
    version: 1,
    remainingCoins: TOTAL_SILVER_COINS,
    totalCoinsPool: TOTAL_SILVER_COINS,
    winners: [],
    drawnTokens: [],
    activeToken: null,
    phase: 'idle',
    firstCurtainRevealed: false,
    fifthCelebrationTriggered: false,
    fifthCelebrationActive: false,
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Generates a cryptographically secure random integer in [min, max] inclusive
 * using rejection sampling on crypto.getRandomValues() to avoid modulo bias.
 */
export function secureRandomInt(
  min: number,
  max: number,
  cryptoProvider: Crypto = globalThis.crypto,
): number {
  if (!Number.isInteger(min) || !Number.isInteger(max) || min > max) {
    throw new Error(`Invalid range [${min}, ${max}]`);
  }
  if (!cryptoProvider || typeof cryptoProvider.getRandomValues !== 'function') {
    throw new Error('crypto.getRandomValues is unavailable in this environment');
  }
  const range = max - min + 1;
  const maxUnbiased = Math.floor(0x100000000 / range) * range;
  const buf = new Uint32Array(1);
  while (true) {
    cryptoProvider.getRandomValues(buf);
    const val = buf[0];
    if (val < maxUnbiased) {
      return min + (val % range);
    }
  }
}

/**
 * Selects a unique 4-digit winning token in [1001, 5999] inclusive
 * that has never been drawn before.
 */
export function generateUniqueToken(
  drawnTokens: readonly number[],
  cryptoProvider: Crypto = globalThis.crypto,
): number {
  const used = new Set(drawnTokens);
  const totalAvailable = TOKEN_MAX - TOKEN_MIN + 1;
  if (used.size >= totalAvailable) {
    throw new Error('All tokens in range 1001..5999 have been exhausted.');
  }
  let candidate = secureRandomInt(TOKEN_MIN, TOKEN_MAX, cryptoProvider);
  let attempts = 0;
  while (used.has(candidate) && attempts < 200) {
    candidate = secureRandomInt(TOKEN_MIN, TOKEN_MAX, cryptoProvider);
    attempts++;
  }
  if (!used.has(candidate)) {
    return candidate;
  }
  // Deterministic fallback scan across remaining unused pool if random hits collisions
  const remaining: number[] = [];
  for (let t = TOKEN_MIN; t <= TOKEN_MAX; t++) {
    if (!used.has(t)) remaining.push(t);
  }
  const pickIdx = secureRandomInt(0, remaining.length - 1, cryptoProvider);
  return remaining[pickIdx];
}

/**
 * Computes current prize tier and slot progress from existing winners.
 * Returns null if all 27 prizes have been awarded.
 */
export function getCurrentPrizeProgress(
  winners: readonly WinnerRecord[],
): PrizeProgressInfo | null {
  const counts = new Map<string, number>();
  for (const w of winners) {
    counts.set(w.prizeId, (counts.get(w.prizeId) ?? 0) + 1);
  }

  for (const tier of PRIZE_TIERS) {
    const done = counts.get(tier.id) ?? 0;
    if (done < tier.winnersCount) {
      return {
        tier,
        nextSlot: done + 1,
        winnersCompletedInTier: done,
        isComplete: false,
      };
    }
  }
  return null;
}

/**
 * Returns the next prize tier after the current draw completes, or null if none left.
 */
export function getNextPrizeAfter(
  winnersCountAfterDraw: number,
): PrizeProgressInfo | null {
  let cumulative = 0;
  for (const tier of PRIZE_TIERS) {
    const prevCumulative = cumulative;
    cumulative += tier.winnersCount;
    if (winnersCountAfterDraw < cumulative) {
      const doneInTier = winnersCountAfterDraw - prevCumulative;
      return {
        tier,
        nextSlot: doneInTier + 1,
        winnersCompletedInTier: doneInTier,
        isComplete: false,
      };
    }
  }
  return null;
}

/**
 * Pure state transition: Starts rolling a new unique token for the current prize.
 */
export function beginDrawRoll(
  state: PersistedDrawState,
  cryptoProvider: Crypto = globalThis.crypto,
): PersistedDrawState {
  if (state.phase === 'rolling') return state;
  if (state.phase === 'celebrating_5th' || state.fifthCelebrationActive) {
    return state;
  }
  if (state.winners.length >= TOTAL_WINNERS_COUNT) {
    return { ...state, phase: 'completed' };
  }

  const nextPrize = getCurrentPrizeProgress(state.winners);
  if (!nextPrize) {
    return { ...state, phase: 'completed' };
  }

  if (state.remainingCoins < nextPrize.tier.coinsPerWinner) {
    throw new Error('Insufficient silver coins remaining for next prize.');
  }

  const token = generateUniqueToken(state.drawnTokens, cryptoProvider);
  return {
    ...state,
    activeToken: token,
    phase: 'rolling',
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Pure state transition: Finalizes the reveal of `activeToken`, awards coins,
 * prevents negative balance, locks token, and triggers 5th-prize celebration if applicable.
 */
export function commitRevealedWinner(
  state: PersistedDrawState,
): { state: PersistedDrawState; newWinner: WinnerRecord | null; triggeredFifthCelebration: boolean } {
  if (state.phase !== 'rolling' || state.activeToken === null) {
    return { state, newWinner: null, triggeredFifthCelebration: false };
  }

  const currentPrize = getCurrentPrizeProgress(state.winners);
  if (!currentPrize) {
    return {
      state: { ...state, phase: 'completed', activeToken: null },
      newWinner: null,
      triggeredFifthCelebration: false,
    };
  }

  // Prevent duplicate token even if state somehow drifted
  if (state.drawnTokens.includes(state.activeToken)) {
    throw new Error(`Duplicate token detected: ${state.activeToken}`);
  }

  const coinsToAward = currentPrize.tier.coinsPerWinner;
  const nextRemaining = Math.max(0, state.remainingCoins - coinsToAward);

  const newWinner: WinnerRecord = {
    id: `win-${state.winners.length + 1}-${state.activeToken}`,
    drawIndex: state.winners.length + 1,
    token: state.activeToken,
    prizeId: currentPrize.tier.id,
    prizeNameEn: currentPrize.tier.nameEn,
    prizeNameHi: currentPrize.tier.nameHi,
    slotIndex: currentPrize.nextSlot,
    totalSlotsInTier: currentPrize.tier.winnersCount,
    coinsAwarded: coinsToAward,
    remainingCoinsAfter: nextRemaining,
    timestamp: new Date().toISOString(),
  };

  const nextWinners = [...state.winners, newWinner];
  const nextDrawnTokens = [...state.drawnTokens, state.activeToken];

  const isFifthPrize =
    currentPrize.tier.id === 'fifth' && !state.fifthCelebrationTriggered;
  const isAllDone = nextWinners.length >= TOTAL_WINNERS_COUNT;

  const nextState: PersistedDrawState = {
    ...state,
    remainingCoins: nextRemaining,
    winners: nextWinners,
    drawnTokens: nextDrawnTokens,
    activeToken: state.activeToken,
    phase: isAllDone ? 'completed' : 'revealed',
    fifthCelebrationTriggered: state.fifthCelebrationTriggered || isFifthPrize,
    fifthCelebrationActive: isFifthPrize,
    updatedAt: new Date().toISOString(),
  };

  return {
    state: nextState,
    newWinner,
    triggeredFifthCelebration: isFifthPrize,
  };
}

export function markFirstCurtainRevealed(
  state: PersistedDrawState,
): PersistedDrawState {
  if (state.firstCurtainRevealed) return state;
  return {
    ...state,
    firstCurtainRevealed: true,
    updatedAt: new Date().toISOString(),
  };
}

export function completeFifthCelebration(
  state: PersistedDrawState,
): PersistedDrawState {
  return {
    ...state,
    fifthCelebrationActive: false,
    phase: state.winners.length >= TOTAL_WINNERS_COUNT ? 'completed' : 'idle',
    activeToken: null,
    updatedAt: new Date().toISOString(),
  };
}

export function prepareNextWinner(
  state: PersistedDrawState,
): PersistedDrawState {
  if (state.fifthCelebrationActive) return state;
  if (state.winners.length >= TOTAL_WINNERS_COUNT) {
    return { ...state, phase: 'completed', activeToken: null };
  }
  return {
    ...state,
    phase: 'idle',
    activeToken: null,
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Undoes the most recent completed winner, restoring silver coins and unlocking token.
 */
export function undoLastDraw(state: PersistedDrawState): PersistedDrawState {
  if (state.winners.length === 0) return state;
  const removed = state.winners[state.winners.length - 1];
  const nextWinners = state.winners.slice(0, -1);
  const nextDrawnTokens = state.drawnTokens.filter((t) => t !== removed.token);
  const restoredCoins = Math.min(
    TOTAL_SILVER_COINS,
    state.remainingCoins + removed.coinsAwarded,
  );
  const wasFifth = removed.prizeId === 'fifth';

  return {
    ...state,
    remainingCoins: restoredCoins,
    winners: nextWinners,
    drawnTokens: nextDrawnTokens,
    activeToken: null,
    phase: 'idle',
    fifthCelebrationTriggered: wasFifth
      ? false
      : state.fifthCelebrationTriggered,
    fifthCelebrationActive: false,
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Maps a 1-based chronological drawIndex (1..27) to reverse prize numbering:
 * Draw 1 -> "26", Draw 2 -> "25", ..., Draw 26 -> "1", Draw 27 -> "Bumper" / "बम्पर".
 */
export function getReversePrizeNumber(
  drawIndex: number,
  lang: 'hi' | 'en' = 'en',
): string {
  if (drawIndex >= TOTAL_WINNERS_COUNT) {
    return lang === 'hi' ? 'बम्पर' : 'Bumper';
  }
  return String(Math.max(1, TOTAL_WINNERS_COUNT - drawIndex));
}

export function getReversePrizeLabel(
  drawIndex: number,
  lang: 'hi' | 'en' = 'en',
): string {
  if (drawIndex >= TOTAL_WINNERS_COUNT) {
    return lang === 'hi' ? 'बम्पर' : 'Bumper';
  }
  return `#${Math.max(1, TOTAL_WINNERS_COUNT - drawIndex)}`;
}

export function formatWinnersCsv(winners: readonly WinnerRecord[]): string {
  const headers = [
    'Prize No.',
    'Token Number',
    'Prize (English)',
    'Prize (Hindi)',
    'Winner Slot',
    'Silver Coins Awarded (10g each)',
    'Silver Grams',
    'Remaining Coins Balance',
    'Timestamp',
  ];
  const escape = (v: string | number) => {
    const str = String(v);
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const rows = winners.map((w) => [
    getReversePrizeNumber(w.drawIndex, 'en'),
    w.token,
    w.prizeNameEn,
    w.prizeNameHi,
    `${w.slotIndex} of ${w.totalSlotsInTier}`,
    w.coinsAwarded,
    w.coinsAwarded * SILVER_GRAMS_PER_COIN,
    w.remainingCoinsAfter,
    w.timestamp,
  ]);
  const lines = [
    headers.map(escape).join(','),
    ...rows.map((r) => r.map(escape).join(',')),
  ];
  // UTF-8 BOM for proper Devanagari display in Excel
  return '\uFEFF' + lines.join('\r\n');
}

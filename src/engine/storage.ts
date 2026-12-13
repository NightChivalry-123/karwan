import { createInitialDrawState, TOTAL_SILVER_COINS } from './drawEngine';
import { PersistedDrawState } from './types';

export const DRAW_STORAGE_KEY = 'mym_ranchi_caravan_draw_2026_v1';

/**
 * Storage adapter abstraction so localStorage can later be swapped
 * cleanly with a REST/WebSocket shared database backend without UI rewrites.
 */
export interface DrawStorageAdapter {
  load(): PersistedDrawState;
  save(state: PersistedDrawState): void;
  clear(): void;
}

export class LocalStorageDrawAdapter implements DrawStorageAdapter {
  private readonly key: string;

  constructor(key: string = DRAW_STORAGE_KEY) {
    this.key = key;
  }

  load(): PersistedDrawState {
    try {
      if (typeof window === 'undefined' || !window.localStorage) {
        return createInitialDrawState();
      }
      const raw = window.localStorage.getItem(this.key);
      if (!raw) return createInitialDrawState();
      const parsed = JSON.parse(raw) as Partial<PersistedDrawState>;
      if (
        typeof parsed !== 'object' ||
        parsed === null ||
        !Array.isArray(parsed.winners) ||
        !Array.isArray(parsed.drawnTokens) ||
        typeof parsed.remainingCoins !== 'number'
      ) {
        return createInitialDrawState();
      }
      // Recover cleanly if page refreshed mid-roll
      const safePhase =
        parsed.phase === 'rolling'
          ? 'idle'
          : parsed.phase ?? 'idle';

      return {
        version: parsed.version ?? 1,
        remainingCoins: Math.max(
          0,
          Math.min(TOTAL_SILVER_COINS, parsed.remainingCoins),
        ),
        totalCoinsPool: TOTAL_SILVER_COINS,
        winners: parsed.winners,
        drawnTokens: parsed.drawnTokens,
        activeToken: safePhase === 'idle' ? null : (parsed.activeToken ?? null),
        phase: safePhase,
        firstCurtainRevealed: Boolean(parsed.firstCurtainRevealed),
        fifthCelebrationTriggered: Boolean(parsed.fifthCelebrationTriggered),
        fifthCelebrationActive: Boolean(parsed.fifthCelebrationActive),
        updatedAt: parsed.updatedAt ?? new Date().toISOString(),
      };
    } catch {
      return createInitialDrawState();
    }
  }

  save(state: PersistedDrawState): void {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(this.key, JSON.stringify(state));
      }
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  clear(): void {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(this.key);
      }
    } catch {
      // Ignore gracefully
    }
  }
}

export const defaultDrawStorage = new LocalStorageDrawAdapter();

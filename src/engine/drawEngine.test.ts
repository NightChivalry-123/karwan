import { describe, expect, it } from 'vitest';
import {
  beginDrawRoll,
  commitRevealedWinner,
  completeFifthCelebration,
  createInitialDrawState,
  formatWinnersCsv,
  generateUniqueToken,
  getCurrentPrizeProgress,
  getReversePrizeLabel,
  getReversePrizeNumber,
  prepareNextWinner,
  PRIZE_TIERS,
  TOKEN_MAX,
  TOKEN_MIN,
  TOTAL_SILVER_COINS,
  TOTAL_WINNERS_COUNT,
  undoLastDraw,
} from './drawEngine';
import { LocalStorageDrawAdapter } from './storage';

describe('Caravan Lucky Draw 2026 - Draw Engine (Reverse Order)', () => {
  it('defines the exact 27-winner, 291-coin prize structure in reverse order (7th -> Bumper)', () => {
    const sumWinners = PRIZE_TIERS.reduce((acc, t) => acc + t.winnersCount, 0);
    const sumCoins = PRIZE_TIERS.reduce((acc, t) => acc + t.totalCoins, 0);
    expect(sumWinners).toBe(TOTAL_WINNERS_COUNT);
    expect(sumCoins).toBe(TOTAL_SILVER_COINS);
    expect(PRIZE_TIERS.map((t) => t.id)).toEqual([
      'seventh',
      'sixth',
      'fifth',
      'fourth',
      'third',
      'second',
      'first',
      'bumper',
    ]);
  });

  it('generates tokens strictly within [1001, 5999] with no duplicates', () => {
    const used: number[] = [];
    for (let i = 0; i < 200; i++) {
      const token = generateUniqueToken(used);
      expect(token).toBeGreaterThanOrEqual(TOKEN_MIN);
      expect(token).toBeLessThanOrEqual(TOKEN_MAX);
      expect(used.includes(token)).toBe(false);
      used.push(token);
    }
  });

  it('executes all 27 draws in reverse order with exact balance math, 5th-prize celebration at 215 coins, and final balance 0 on Bumper', () => {
    let state = createInitialDrawState();
    expect(state.remainingCoins).toBe(291);

    const expectedBalancesAfterDraw = [
      // Draws 1..20: 7th Prize x 20 (-3 each: 291 -> 231)
      288, 285, 282, 279, 276, 273, 270, 267, 264, 261,
      258, 255, 252, 249, 246, 243, 240, 237, 234, 231,
      226, // Draw 21: 6th Prize (-5)
      215, // Draw 22: 5th Prize (-11) -> triggers celebration!
      194, // Draw 23: 4th Prize (-21)
      163, // Draw 24: 3rd Prize (-31)
      122, // Draw 25: 2nd Prize (-41)
      71,  // Draw 26: 1st Prize (-51)
      0,   // Draw 27: Bumper Prize (-71)
    ];

    for (let i = 0; i < TOTAL_WINNERS_COUNT; i++) {
      const progressBefore = getCurrentPrizeProgress(state.winners);
      expect(progressBefore).not.toBeNull();
      if (i < 20) {
        expect(progressBefore?.tier.id).toBe('seventh');
        expect(progressBefore?.nextSlot).toBe(i + 1); // 1..20
      }

      state = beginDrawRoll(state);
      expect(state.phase).toBe('rolling');
      expect(state.activeToken).not.toBeNull();

      const res = commitRevealedWinner(state);
      state = res.state;
      expect(res.newWinner).not.toBeNull();
      expect(state.remainingCoins).toBe(expectedBalancesAfterDraw[i]);
      expect(state.remainingCoins).toBeGreaterThanOrEqual(0);

      // Verify 5th Prize celebration triggers ONLY at index 21 (22nd draw: 5th Prize)
      if (i === 21) {
        expect(res.triggeredFifthCelebration).toBe(true);
        expect(state.fifthCelebrationActive).toBe(true);
        expect(state.fifthCelebrationTriggered).toBe(true);
        expect(state.remainingCoins).toBe(215);

        // Normal draw cannot proceed while celebration active
        const blocked = beginDrawRoll(state);
        expect(blocked.phase).not.toBe('rolling');

        // Continuing celebration resumes at 4th Prize with 215 coins intact
        state = completeFifthCelebration(state);
        expect(state.fifthCelebrationActive).toBe(false);
        expect(state.remainingCoins).toBe(215);
        expect(state.winners.length).toBe(22);
        expect(getCurrentPrizeProgress(state.winners)?.tier.id).toBe('fourth');
      } else {
        expect(res.triggeredFifthCelebration).toBe(false);
        if (i < TOTAL_WINNERS_COUNT - 1) {
          state = prepareNextWinner(state);
        }
      }
    }

    expect(state.winners.length).toBe(27);
    expect(state.winners[0].prizeId).toBe('seventh');
    expect(state.winners[26].prizeId).toBe('bumper');
    expect(getReversePrizeNumber(1)).toBe('26');
    expect(getReversePrizeNumber(20)).toBe('7');
    expect(getReversePrizeNumber(21)).toBe('6');
    expect(getReversePrizeNumber(26)).toBe('1');
    expect(getReversePrizeNumber(27, 'en')).toBe('Bumper');
    expect(getReversePrizeNumber(27, 'hi')).toBe('बम्पर');
    expect(getReversePrizeLabel(1)).toBe('#26');
    expect(getReversePrizeLabel(26)).toBe('#1');
    expect(getReversePrizeLabel(27, 'en')).toBe('Bumper');
    expect(state.remainingCoins).toBe(0);
    expect(state.phase).toBe('completed');
    // Verify 27 strictly unique tokens
    expect(new Set(state.drawnTokens).size).toBe(27);
  });

  it('supports undoLastDraw cleanly and restores coins & unlocks tokens', () => {
    let state = createInitialDrawState();
    state = beginDrawRoll(state);
    const firstToken = state.activeToken!;
    state = commitRevealedWinner(state).state;
    expect(state.remainingCoins).toBe(288);
    expect(state.drawnTokens).toEqual([firstToken]);

    state = undoLastDraw(state);
    expect(state.remainingCoins).toBe(291);
    expect(state.winners.length).toBe(0);
    expect(state.drawnTokens).toEqual([]);
    expect(state.phase).toBe('idle');
  });

  it('formats CSV with UTF-8 BOM and all winner rows', () => {
    let state = createInitialDrawState();
    state = beginDrawRoll(state);
    state = commitRevealedWinner(state).state;
    const csv = formatWinnersCsv(state.winners);
    expect(csv.startsWith('\uFEFF')).toBe(true);
    expect(csv).toContain('Prize No.');
    expect(csv).toContain('26,');
    expect(csv).toContain('7th Prize');
    expect(csv).toContain('सप्तम पुरस्कार');
    expect(csv).toContain('3');
  });

  it('persists and restores exact state via LocalStorageDrawAdapter', () => {
    const adapter = new LocalStorageDrawAdapter('test_draw_key_2026');
    adapter.clear();

    let state = createInitialDrawState();
    state = beginDrawRoll(state);
    state = commitRevealedWinner(state).state;
    adapter.save(state);

    const restored = adapter.load();
    expect(restored.remainingCoins).toBe(288);
    expect(restored.winners.length).toBe(1);
    expect(restored.drawnTokens).toEqual(state.drawnTokens);
    adapter.clear();
  });
});

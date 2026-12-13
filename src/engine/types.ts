export type Language = 'hi' | 'en';

export type PrizeId =
  | 'bumper'
  | 'first'
  | 'second'
  | 'third'
  | 'fourth'
  | 'fifth'
  | 'sixth'
  | 'seventh';

export interface PrizeTier {
  id: PrizeId;
  order: number;
  nameEn: string;
  nameHi: string;
  winnersCount: number;
  coinsPerWinner: number;
  totalCoins: number;
  accentColor: string;
}

export interface WinnerRecord {
  id: string;
  drawIndex: number; // 1..27
  token: number; // 1001..5999
  prizeId: PrizeId;
  prizeNameEn: string;
  prizeNameHi: string;
  slotIndex: number; // 1-based within prize tier (e.g. 1..20 for 7th)
  totalSlotsInTier: number;
  coinsAwarded: number;
  remainingCoinsAfter: number;
  timestamp: string;
}

export type DrawPhase =
  | 'idle'
  | 'rolling'
  | 'revealed'
  | 'celebrating_5th'
  | 'completed';

export interface PersistedDrawState {
  version: number;
  remainingCoins: number;
  totalCoinsPool: number;
  winners: WinnerRecord[];
  drawnTokens: number[];
  activeToken: number | null;
  phase: DrawPhase;
  /** True once the first reveal's full mascot + curtain opening has been shown */
  firstCurtainRevealed: boolean;
  /** True once the 5th-prize 5-member celebration has been triggered/completed */
  fifthCelebrationTriggered: boolean;
  /** Pending celebration modal/scene right after 5th prize before 6th prize */
  fifthCelebrationActive: boolean;
  /** Last updated ISO string */
  updatedAt: string;
}

export interface PrizeProgressInfo {
  tier: PrizeTier;
  /** 1-based slot number for the NEXT draw in this tier, or winnersCount if complete */
  nextSlot: number;
  winnersCompletedInTier: number;
  isComplete: boolean;
}

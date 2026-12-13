export type MusicMode = 'none' | 'festive' | 'celebration';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private musicGain: GainNode | null = null;

  private unlocked = false;
  private soundEnabled = false;
  private musicEnabled = false;
  private volume = 0.65;

  private musicTimer: number | null = null;
  private musicMode: MusicMode = 'none';
  private musicStep = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();

      this.masterGain.gain.value = this.volume;
      this.sfxGain.gain.value = this.soundEnabled ? 0.9 : 0;
      this.musicGain.gain.value = this.musicEnabled ? 0.28 : 0;

      this.sfxGain.connect(this.masterGain);
      this.musicGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  public async unlockOnInteraction(enableByDefault = true): Promise<void> {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return;
      }
    }
    if (!this.unlocked) {
      this.unlocked = true;
      if (enableByDefault) {
        this.soundEnabled = true;
        this.musicEnabled = true;
        this.syncGains();
      }
    }
  }

  public isUnlocked(): boolean {
    return this.unlocked;
  }

  public setSoundEnabled(enabled: boolean): void {
    this.soundEnabled = enabled;
    if (enabled && !this.unlocked) {
      void this.unlockOnInteraction(false);
    }
    this.syncGains();
  }

  public setMusicEnabled(enabled: boolean): void {
    this.musicEnabled = enabled;
    if (enabled && !this.unlocked) {
      void this.unlockOnInteraction(false);
    }
    this.syncGains();
    if (!enabled) {
      this.stopMusicLoop();
    } else if (this.musicMode !== 'none') {
      this.startMusicLoop(this.musicMode);
    }
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    this.syncGains();
  }

  public getSettings() {
    return {
      unlocked: this.unlocked,
      soundEnabled: this.soundEnabled,
      musicEnabled: this.musicEnabled,
      volume: this.volume,
    };
  }

  private syncGains(): void {
    if (!this.ctx || !this.masterGain || !this.sfxGain || !this.musicGain) {
      return;
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.setTargetAtTime(this.volume, now, 0.03);
    this.sfxGain.gain.setTargetAtTime(
      this.soundEnabled ? 0.9 : 0,
      now,
      0.03,
    );
    this.musicGain.gain.setTargetAtTime(
      this.musicEnabled ? 0.28 : 0,
      now,
      0.08,
    );
  }

  private canPlaySfx(): boolean {
    return (
      this.unlocked &&
      this.soundEnabled &&
      this.ctx !== null &&
      this.sfxGain !== null
    );
  }

  /** Plays a realistic silver coin clink with inharmonic metallic partials */
  public playCoinClink(pitchMultiplier = 1, gainLevel = 0.25, delaySec = 0): void {
    if (!this.canPlaySfx() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime + delaySec;

    // Silver-like bright partials
    const partials = [2650, 4190, 6180];
    const gains = [0.55, 0.3, 0.15];

    partials.forEach((freq, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * pitchMultiplier, now);
      osc.frequency.exponentialRampToValueAtTime(
        freq * pitchMultiplier * 0.992,
        now + 0.28,
      );

      const amp = gainLevel * gains[idx];
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(amp, now + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.26 + idx * 0.05);

      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.38);
    });
  }

  /** Soft coin ground hit + metallic shimmer */
  public playCoinRainBurst(count = 6): void {
    if (!this.canPlaySfx() || !this.ctx || !this.sfxGain) return;
    for (let i = 0; i < count; i++) {
      const delay = i * 0.085 + Math.random() * 0.04;
      const pitch = 0.88 + Math.random() * 0.3;
      this.playCoinClink(pitch, 0.16, delay);

      // Soft ground thud
      const now = this.ctx.currentTime + delay + 0.02;
      const thud = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      thud.type = 'triangle';
      thud.frequency.setValueAtTime(140, now);
      thud.frequency.exponentialRampToValueAtTime(55, now + 0.07);
      g.gain.setValueAtTime(0.06, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
      thud.connect(g);
      g.connect(this.sfxGain);
      thud.start(now);
      thud.stop(now + 0.09);
    }
  }

  /** Mechanical reel tick differentiated by digit stage (1..4) */
  public playReelTick(stage: 1 | 2 | 3 | 4, suspensePitchBoost = 0): void {
    if (!this.canPlaySfx() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();

    if (stage <= 2) {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(920 + stage * 80, now);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.032);
      g.gain.setValueAtTime(0.11, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
    } else if (stage === 3) {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(680, now);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.055);
      g.gain.setValueAtTime(0.15, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
    } else {
      // Stage 4: suspenseful metallic tick
      osc.type = 'triangle';
      const base = 520 + suspensePitchBoost * 180;
      osc.frequency.setValueAtTime(base, now);
      osc.frequency.exponentialRampToValueAtTime(190, now + 0.08);
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    }

    osc.connect(g);
    g.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  /** Satisfying heavy metallic lock click when a digit stops */
  public playDigitLock(digitNumber: 1 | 2 | 3 | 4): void {
    if (!this.canPlaySfx() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;

    // Low mechanical latch thump
    const thump = this.ctx.createOscillator();
    const thumpGain = this.ctx.createGain();
    thump.type = 'sine';
    thump.frequency.setValueAtTime(190, now);
    thump.frequency.exponentialRampToValueAtTime(62, now + 0.09);
    thumpGain.gain.setValueAtTime(0.28, now);
    thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
    thump.connect(thumpGain);
    thumpGain.connect(this.sfxGain);
    thump.start(now);
    thump.stop(now + 0.11);

    // Golden bell ping ascending with each digit
    const bellFreqs = [523.25, 587.33, 659.25, 783.99];
    const bell = this.ctx.createOscillator();
    const bellGain = this.ctx.createGain();
    bell.type = 'sine';
    bell.frequency.setValueAtTime(bellFreqs[digitNumber - 1], now);
    bellGain.gain.setValueAtTime(0.16, now);
    bellGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
    bell.connect(bellGain);
    bellGain.connect(this.sfxGain);
    bell.start(now);
    bell.stop(now + 0.27);
  }

  /** Exciting victory fanfare + coin jingling + soft applause */
  public playWinnerAnnouncement(): void {
    if (!this.canPlaySfx() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];

    notes.forEach((freq, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const t = now + i * 0.095;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.2, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.58);
    });

    // Silver coin shimmer cascade
    for (let i = 0; i < 6; i++) {
      this.playCoinClink(0.95 + i * 0.06, 0.17, 0.18 + i * 0.07);
    }

    // Soft filtered applause wash
    this.playSoftApplause(1.2, 0.12);
  }

  private playSoftApplause(durationSec = 1.1, delaySec = 0.1): void {
    if (!this.ctx || !this.sfxGain) return;
    const sampleRate = this.ctx.sampleRate;
    const length = Math.floor(sampleRate * durationSec);
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      // Modulated soft clap-like texture
      const env = Math.sin((Math.PI * i) / length);
      const flutter = 0.6 + 0.4 * Math.sin(i * 0.015);
      data[i] = (Math.random() * 2 - 1) * env * flutter;
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1400;
    filter.Q.value = 0.7;

    const g = this.ctx.createGain();
    const now = this.ctx.currentTime + delaySec;
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.08, now + 0.2);
    g.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    src.connect(filter);
    filter.connect(g);
    g.connect(this.sfxGain);
    src.start(now);
    src.stop(now + durationSec + 0.05);
  }

  /** Coin bowl deduction cascade + balance settle chime */
  public playCoinBowlDeduction(coinsAwarded: number): void {
    if (!this.canPlaySfx() || !this.ctx || !this.sfxGain) return;
    const clinks = Math.min(10, Math.max(3, Math.ceil(coinsAwarded / 6)));
    for (let i = 0; i < clinks; i++) {
      this.playCoinClink(0.9 + Math.random() * 0.28, 0.2, i * 0.075);
    }

    // Settling balance chime
    const settleDelay = clinks * 0.075 + 0.1;
    const now = this.ctx.currentTime + settleDelay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now);
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    osc.connect(g);
    g.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.42);
  }

  /** Grand completion sound when remaining balance reaches 0 */
  public playGrandCompletion(): void {
    if (!this.canPlaySfx() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const chord = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    chord.forEach((freq, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const t = now + i * 0.11;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.22, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.3);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 1.35);
    });
    for (let i = 0; i < 12; i++) {
      this.playCoinClink(0.85 + Math.random() * 0.35, 0.18, 0.15 + i * 0.08);
    }
    this.playSoftApplause(2.0, 0.25);
  }

  /** Curtain whoosh sound */
  public playCurtainOpen(): void {
    if (!this.canPlaySfx() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const length = Math.floor(this.ctx.sampleRate * 0.9);
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((Math.PI * i) / length);
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(320, now);
    filter.frequency.exponentialRampToValueAtTime(950, now + 0.45);
    filter.frequency.exponentialRampToValueAtTime(260, now + 0.9);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.16, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.9);

    src.connect(filter);
    filter.connect(g);
    g.connect(this.sfxGain);
    src.start(now);
    src.stop(now + 0.95);
  }

  /** Starts gentle festive or cheerful celebration background music loop */
  public startMusicLoop(mode: Exclude<MusicMode, 'none'>): void {
    this.musicMode = mode;
    if (!this.unlocked || !this.musicEnabled) return;
    this.stopMusicLoop(false);

    // Indian Raag Bhupali pentatonic frequencies (Sa Re Ga Pa Dha Sa)
    const festiveNotes = [
      261.63, 293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66,
    ];
    const celebrationNotes = [
      329.63, 392.0, 440.0, 523.25, 440.0, 523.25, 587.33, 523.25,
    ];

    const scale = mode === 'celebration' ? celebrationNotes : festiveNotes;
    const intervalMs = mode === 'celebration' ? 380 : 560;

    const tick = () => {
      if (!this.ctx || !this.musicGain || !this.musicEnabled || !this.unlocked) {
        return;
      }
      const freq = scale[this.musicStep % scale.length];
      this.musicStep++;
      const now = this.ctx.currentTime;

      const osc = this.ctx.createOscillator();
      const harm = this.ctx.createOscillator();
      const g = this.ctx.createGain();

      osc.type = 'sine';
      harm.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      harm.frequency.setValueAtTime(freq * 2, now);

      const dur = mode === 'celebration' ? 0.5 : 0.72;
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.18, now + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      const harmGain = this.ctx.createGain();
      harmGain.gain.value = 0.25;

      osc.connect(g);
      harm.connect(harmGain);
      harmGain.connect(g);
      g.connect(this.musicGain);

      osc.start(now);
      harm.start(now);
      osc.stop(now + dur + 0.04);
      harm.stop(now + dur + 0.04);
    };

    tick();
    this.musicTimer = window.setInterval(tick, intervalMs);
  }

  public stopMusicLoop(clearMode = true): void {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    if (clearMode) {
      this.musicMode = 'none';
    }
  }
}

export const soundEngine = new SoundEngine();

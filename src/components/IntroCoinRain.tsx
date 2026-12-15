import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Coins, MapPin, Sparkles } from 'lucide-react';
import { Language } from '../engine/types';
import { TRANSLATIONS } from '../i18n/translations';
import { MandalaBackdrop, SilverCoinIcon, ToranDivider } from './IndianOrnament';

interface IntroCoinRainProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onEnterDraw: () => void;
  onSkipIntro: () => void;
}

interface CoinParticle {
  x: number;
  y: number;
  vy: number;
  vx: number;
  radius: number;
  rotY: number;
  rotSpeed: number;
  tilt: number;
  bounced: boolean;
  sparklePhase: number;
}

export const IntroCoinRain: React.FC<IntroCoinRainProps> = ({
  lang,
  onLanguageChange,
  onEnterDraw,
  onSkipIntro,
}) => {
  const t = TRANSLATIONS[lang].intro;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const count = prefersReducedMotion ? 18 : Math.min(72, Math.max(36, Math.floor(width / 22)));
    const coins: CoinParticle[] = Array.from({ length: count }).map((_, i) => ({
      x: Math.random() * width,
      y: -Math.random() * height - (i * 18),
      vy: 2.2 + Math.random() * 3.4,
      vx: (Math.random() - 0.5) * 0.85,
      radius: 12 + Math.random() * 14,
      rotY: Math.random() * Math.PI * 2,
      rotSpeed: 0.04 + Math.random() * 0.07,
      tilt: (Math.random() - 0.5) * 0.45,
      bounced: false,
      sparklePhase: Math.random() * Math.PI * 2,
    }));

    let rafId = 0;

    const drawCoin = (c: CoinParticle, time: number) => {
      const scaleX = Math.max(0.18, Math.abs(Math.cos(c.rotY)));
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.tilt);
      ctx.scale(scaleX, 1);

      // Outer coin body
      const grad = ctx.createRadialGradient(
        -c.radius * 0.3,
        -c.radius * 0.3,
        c.radius * 0.1,
        0,
        0,
        c.radius,
      );
      grad.addColorStop(0, '#FFFFFF');
      grad.addColorStop(0.35, '#EBF1F8');
      grad.addColorStop(0.75, '#B2C0D2');
      grad.addColorStop(1, '#738297');

      ctx.beginPath();
      ctx.arc(0, 0, c.radius, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Coin rim
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#F7FAFF';
      ctx.stroke();

      // Inner engraved ring
      ctx.beginPath();
      ctx.arc(0, 0, c.radius * 0.72, 0, Math.PI * 2);
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(74, 88, 108, 0.45)';
      ctx.stroke();

      // Specular gleam
      const gleam = 0.35 + 0.35 * Math.sin(time * 0.004 + c.sparklePhase);
      ctx.beginPath();
      ctx.arc(-c.radius * 0.28, -c.radius * 0.28, c.radius * 0.22, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${gleam})`;
      ctx.fill();

      ctx.restore();

      // Occasional sparkle star
      if (Math.sin(time * 0.008 + c.sparklePhase) > 0.88) {
        ctx.save();
        ctx.translate(c.x + c.radius * 0.5, c.y - c.radius * 0.5);
        ctx.strokeStyle = 'rgba(255, 250, 220, 0.9)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-5, 0);
        ctx.lineTo(5, 0);
        ctx.moveTo(0, -5);
        ctx.lineTo(0, 5);
        ctx.stroke();
        ctx.restore();
      }
    };

    const tick = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const c of coins) {
        if (!prefersReducedMotion) {
          c.y += c.vy;
          c.x += c.vx;
          c.rotY += c.rotSpeed;

          // Subtle bounce near bottom floor
          const floor = height - c.radius - 10;
          if (!c.bounced && c.y >= floor) {
            c.y = floor;
            c.vy = -c.vy * 0.38;
            c.bounced = true;
          } else if (c.bounced) {
            c.vy += 0.22;
            if (c.y > height + c.radius * 2) {
              c.y = -c.radius * 2 - Math.random() * 140;
              c.x = Math.random() * width;
              c.vy = 2.2 + Math.random() * 3.2;
              c.bounced = false;
            }
          }
        }
        drawCoin(c, time);
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6 } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between overflow-y-auto bg-gradient-to-b from-[#2A040C] via-[#1B0207] to-[#0E0104] px-4 py-6 sm:px-8"
      role="dialog"
      aria-modal="true"
      aria-label={t.eventTitle}
    >
      {/* Silver Coin Rain Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 h-full w-full"
      />

      {/* Ambient Mandala Glow */}
      <div className="pointer-events-none fixed inset-0 flex items-center justify-center overflow-hidden">
        <MandalaBackdrop className="h-[720px] w-[720px] opacity-60 animate-[spin_90s_linear_infinite]" />
      </div>

      {/* Top Bar: Language Toggle + Skip Intro */}
      <div className="relative z-10 flex w-full max-w-5xl items-center justify-between gap-3">
        <div className="inline-flex rounded-full border border-[#D4AF37]/40 bg-[#2A060E]/80 p-1 backdrop-blur-md">
          <button
            type="button"
            onClick={() => onLanguageChange('hi')}
            className={`rounded-full px-3.5 py-1 text-xs font-semibold transition sm:text-sm ${
              lang === 'hi'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#F7DE7B] text-[#2A040C]'
                : 'text-[#F6E6C2] hover:text-white'
            }`}
          >
            हिंदी
          </button>
          <button
            type="button"
            onClick={() => onLanguageChange('en')}
            className={`rounded-full px-3.5 py-1 text-xs font-semibold transition sm:text-sm ${
              lang === 'en'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#F7DE7B] text-[#2A040C]'
                : 'text-[#F6E6C2] hover:text-white'
            }`}
          >
            English
          </button>
        </div>

        <button
          type="button"
          onClick={onSkipIntro}
          className="rounded-full border border-[#D4AF37]/40 bg-[#2A060E]/80 px-4 py-1.5 text-xs font-medium text-[#FFEAB6] backdrop-blur-md transition hover:border-[#F9E076] hover:bg-[#490B18] sm:text-sm"
        >
          {t.skipBtn} →
        </button>
      </div>

      {/* Main Intro Content */}
      <div className="relative z-10 my-auto flex w-full max-w-4xl flex-col items-center py-6 text-center">
        {/* Motto Badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#3B0813]/85 px-5 py-1.5 shadow-lg backdrop-blur-md"
        >
          <Sparkles className="h-4 w-4 text-[#F9E076]" />
          <span className="font-hindi text-sm font-bold tracking-wide text-[#FFE999] sm:text-base">
            {t.motto}
          </span>
          <Sparkles className="h-4 w-4 text-[#F9E076]" />
        </motion.div>

        {/* Karwaan 2.0 Royal Rajasthani Camel & Silver Coin Bag Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.75 }}
          className="relative mb-4 h-36 w-32 overflow-hidden rounded-t-[4.5rem] rounded-b-2xl border-2 border-[#F7DE7B]/85 bg-[#24040C] shadow-[0_0_38px_rgba(247,222,123,0.3)] sm:h-44 sm:w-36"
        >
          <img
            src="/images/karwaan-mascot.jpg"
            alt="Rajasthani Karwaan 2.0 mascot in dhoti-kurta and pagri holding camel and silver coin bag"
            className="h-full w-full scale-[1.06] object-cover object-top"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#24040B]/70 via-transparent to-[#D4AF37]/10" />
        </motion.div>

        {/* Organization Name */}
        <motion.h2
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.55, duration: 0.8 }}
          className="gold-text-gradient font-display text-2xl font-extrabold tracking-wide drop-shadow-[0_4px_18px_rgba(212,175,55,0.28)] sm:text-4xl md:text-5xl"
        >
          {t.orgName}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-1.5 text-xs font-medium text-[#EBD7B2] sm:text-sm"
        >
          {t.affiliated}
        </motion.p>

        <div className="my-4 w-full max-w-md">
          <ToranDivider />
        </div>

        {/* Silver Coin Emblem + Event Title */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <div className="mb-3 flex items-center gap-2.5">
            <SilverCoinIcon size={34} className="drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]" />
            <span className="silver-text-gradient text-xs font-bold uppercase tracking-[0.25em] sm:text-sm">
              291 SILVER COINS • 27 WINNERS
            </span>
            <SilverCoinIcon size={34} className="drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]" />
          </div>

          <h1 className="gold-text-gradient font-display text-4xl font-black tracking-tight sm:text-6xl md:text-7xl">
            {t.eventTitle}
          </h1>

          <p className="mt-2 rounded-full bg-[#D4AF37]/15 px-5 py-1 text-sm font-semibold text-[#FFE8A3] ring-1 ring-[#D4AF37]/30 sm:text-lg">
            {t.causeLine}
          </p>
        </motion.div>

        {/* Event Details Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.35, duration: 0.7 }}
          className="mt-6 grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {[
            { icon: Calendar, label: t.dateLabel, value: t.dateValue },
            { icon: MapPin, label: t.venueLabel, value: t.venueValue },
            { icon: Clock, label: t.timeLabel, value: t.timeValue },
            { icon: Coins, label: t.contributionLabel, value: t.contributionValue },
          ].map((item, idx) => (
            <div
              key={idx}
              className="gold-metallic-border rounded-2xl bg-[#27050D]/80 px-3 py-3 text-center backdrop-blur-md"
            >
              <item.icon className="mx-auto mb-1 h-4 w-4 text-[#F9E076]" />
              <div className="text-[11px] font-medium uppercase tracking-wider text-[#D9B87A]">
                {item.label}
              </div>
              <div className="mt-0.5 text-xs font-bold text-[#FFF8EC] sm:text-sm">
                {item.value}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Enter Lucky Draw Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.7, duration: 0.6 }}
          className="mt-8 flex flex-col items-center gap-2.5"
        >
          <button
            type="button"
            onClick={onEnterDraw}
            className="group relative overflow-hidden rounded-full border-2 border-[#FFF1B8] bg-gradient-to-r from-[#B8860B] via-[#F7DE7B] to-[#C8961E] px-8 py-4 text-base font-extrabold text-[#26030A] shadow-[0_0_40px_rgba(247,222,123,0.45)] transition duration-300 hover:scale-105 hover:shadow-[0_0_55px_rgba(247,222,123,0.75)] active:scale-95 sm:px-12 sm:py-5 sm:text-xl"
          >
            <span className="pointer-events-none absolute inset-y-0 w-1/3 bg-white/40 blur-md animate-shimmer-sweep" />
            <span className="relative z-10 flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              <span>{t.enterBtn}</span>
            </span>
          </button>
          <span className="text-xs text-[#DFC8A0]/80">{t.audioHint}</span>
        </motion.div>
      </div>

      <div className="relative z-10 text-center text-xs text-[#D4AF37]/75">
        {TRANSLATIONS[lang].footer.madeWith}{' '}
        <span className="font-bold tracking-wider text-[#FFE596]">
          {TRANSLATIONS[lang].footer.teamName}
        </span>
      </div>
    </motion.div>
  );
};

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import { Language } from '../engine/types';
import { TRANSLATIONS } from '../i18n/translations';
import { SilverCoinIcon } from './IndianOrnament';

interface FiveMemberCelebrationProps {
  lang: Language;
  remainingCoins: number;
  onContinue: () => void;
}

interface CommunityMemberSpec {
  id: number;
  gender: 'male' | 'female';
  outfitColor: string;
  accentColor: string;
  skinTone: string;
  hairColor: string;
  hasSariPallu?: boolean;
  hasTurbanOrShawl?: boolean;
}

// EXACTLY FIVE (5) happy Indian community members (male & female)
const FIVE_MEMBERS: CommunityMemberSpec[] = [
  {
    id: 1,
    gender: 'male',
    outfitColor: '#FFF3D9',
    accentColor: '#9E1B32',
    skinTone: '#F2B98E',
    hairColor: '#231618',
  },
  {
    id: 2,
    gender: 'female',
    outfitColor: '#C41E3A',
    accentColor: '#F7D060',
    skinTone: '#EDB186',
    hairColor: '#1B1113',
    hasSariPallu: true,
  },
  {
    id: 3,
    gender: 'male',
    outfitColor: '#E8A825',
    accentColor: '#661020',
    skinTone: '#DDA074',
    hairColor: '#26181A',
  },
  {
    id: 4,
    gender: 'female',
    outfitColor: '#136F63',
    accentColor: '#FAD76B',
    skinTone: '#F4C198',
    hairColor: '#1E1315',
    hasSariPallu: true,
  },
  {
    id: 5,
    gender: 'male',
    outfitColor: '#FAF0DA',
    accentColor: '#D96B27',
    skinTone: '#E8AE82',
    hairColor: '#4A4346',
    hasTurbanOrShawl: true,
  },
];

const HappyMemberWithCoin: React.FC<{
  member: CommunityMemberSpec;
  arrived: boolean;
  index: number;
}> = ({ member, arrived, index }) => {
  return (
    <motion.div
      data-testid="celebration-member"
      animate={
        arrived
          ? { y: [0, -4, 0] }
          : { y: [0, -8, 0, -8, 0], rotate: [-1.5, 1.5, -1.5] }
      }
      transition={{
        duration: arrived ? 1.8 : 0.72,
        delay: index * 0.08,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className="relative flex flex-col items-center"
    >
      <svg
        viewBox="0 0 110 160"
        className="h-32 w-24 drop-shadow-[0_10px_14px_rgba(0,0,0,0.45)] sm:h-40 sm:w-28"
        aria-label={`Happy community member ${member.id} holding silver coins`}
      >
        {/* Shadow */}
        <ellipse cx="55" cy="152" rx="26" ry="5" fill="rgba(0,0,0,0.35)" />

        {/* Walking Legs */}
        <motion.rect
          x="40"
          y="115"
          width="11"
          height="29"
          rx="5"
          fill={member.gender === 'female' ? member.outfitColor : '#F7EBD2'}
          animate={arrived ? { x: 40 } : { x: [37, 43, 37] }}
          transition={{ duration: 0.55, repeat: arrived ? 0 : Infinity }}
        />
        <motion.rect
          x="59"
          y="115"
          width="11"
          height="29"
          rx="5"
          fill={member.gender === 'female' ? member.outfitColor : '#F7EBD2'}
          animate={arrived ? { x: 59 } : { x: [62, 56, 62] }}
          transition={{ duration: 0.55, repeat: arrived ? 0 : Infinity }}
        />

        {/* Footwear */}
        <ellipse cx="45" cy="146" rx="8" ry="4" fill="#681822" />
        <ellipse cx="65" cy="146" rx="8" ry="4" fill="#681822" />

        {/* Outfit Body */}
        {member.gender === 'female' ? (
          <>
            {/* Saree / Lehenga Skirt */}
            <path
              d="M35 76 L75 76 L83 136 Q55 142 27 136 Z"
              fill={member.outfitColor}
              stroke={member.accentColor}
              strokeWidth="1.8"
            />
            {/* Gold Border */}
            <path
              d="M28 131 Q55 137 82 131"
              stroke={member.accentColor}
              strokeWidth="3.5"
              fill="none"
            />
            {/* Festive Pallu */}
            {member.hasSariPallu && (
              <path
                d="M36 78 Q55 96 74 74 L76 105 Q55 112 34 102 Z"
                fill={member.accentColor}
                fillOpacity="0.28"
                stroke={member.accentColor}
                strokeWidth="1.5"
              />
            )}
          </>
        ) : (
          <>
            {/* Kurta */}
            <path
              d="M34 74 L76 74 L80 124 Q55 128 30 124 Z"
              fill={member.outfitColor}
              stroke="#D4AF37"
              strokeWidth="1.3"
            />
            {/* Waistcoat or Festive Shawl */}
            {member.hasTurbanOrShawl ? (
              <path
                d="M34 75 Q56 96 76 75 L78 106 Q55 112 32 98 Z"
                fill={member.accentColor}
                stroke="#F7D56B"
                strokeWidth="1.4"
              />
            ) : (
              <path
                d="M36 74 L74 74 L76 106 Q55 110 34 106 Z"
                fill={member.accentColor}
                stroke="#F7D56B"
                strokeWidth="1.5"
              />
            )}
          </>
        )}

        {/* Left Arm (Waves joyfully when arrived!) */}
        <motion.g
          animate={
            arrived
              ? { rotate: [-15, -48, -15] }
              : { rotate: [-8, 10, -8] }
          }
          transition={{ duration: 0.75, repeat: Infinity }}
          style={{ originX: '34px', originY: '78px' }}
        >
          <path
            d="M34 78 Q19 68 18 52"
            stroke={member.outfitColor}
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="18" cy="51" r="5.5" fill={member.skinTone} />
        </motion.g>

        {/* Right Arm proudly holding shiny Silver Coins forward! */}
        <path
          d="M76 78 Q92 84 95 72"
          stroke={member.outfitColor}
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="96" cy="70" r="5.5" fill={member.skinTone} />

        {/* Visibly Held Shiny Silver Coins + Sparkle */}
        <g transform="translate(88, 52)">
          <circle cx="10" cy="11" r="10.5" fill="#DCE6F3" stroke="#FFFFFF" strokeWidth="1.8" />
          <circle cx="10" cy="11" r="7" fill="none" stroke="#6E7F94" strokeWidth="1" />
          <circle cx="5" cy="15" r="8.5" fill="#F2F7FD" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="5" cy="15" r="5.5" fill="none" stroke="#6E7F94" strokeWidth="0.9" />
          {/* Sparkle Star */}
          <motion.path
            d="M14 -3 L15.5 1.5 L20 3 L15.5 4.5 L14 9 L12.5 4.5 L8 3 L12.5 1.5 Z"
            fill="#FFF7C2"
            animate={{ scale: [0.7, 1.3, 0.7], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 1.2, delay: index * 0.2, repeat: Infinity }}
          />
        </g>

        {/* Head & Hair */}
        {member.gender === 'female' && (
          <circle cx="55" cy="40" r="24" fill={member.hairColor} />
        )}
        <circle cx="55" cy="44" r="22" fill={member.skinTone} stroke="#C98A5F" strokeWidth="1" />
        {member.gender === 'male' ? (
          <path
            d="M34 40 Q36 18 55 18 Q74 18 76 40 Q66 28 55 30 Q44 28 34 40 Z"
            fill={member.hairColor}
          />
        ) : (
          <path
            d="M33 42 Q35 18 55 18 Q75 18 77 42 Q66 27 55 29 Q44 27 33 42 Z"
            fill={member.hairColor}
          />
        )}

        {/* Bindi for female members */}
        {member.gender === 'female' && (
          <circle cx="55" cy="36" r="2.2" fill="#D41E3A" />
        )}

        {/* Happy Sparkling Eyes & Big Joyful Smile */}
        <circle cx="47" cy="44" r="2.7" fill="#1F1416" />
        <circle cx="63" cy="44" r="2.7" fill="#1F1416" />
        <circle cx="48" cy="43" r="0.9" fill="#FFFFFF" />
        <circle cx="64" cy="43" r="0.9" fill="#FFFFFF" />
        <ellipse cx="41" cy="50" rx="3.8" ry="2.2" fill="#F08080" fillOpacity="0.45" />
        <ellipse cx="69" cy="50" rx="3.8" ry="2.2" fill="#F08080" fillOpacity="0.45" />
        <path
          d="M45 53 Q55 62 65 53"
          stroke="#7B2027"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="#FFFFFF"
        />
      </svg>
    </motion.div>
  );
};

export const FiveMemberCelebration: React.FC<FiveMemberCelebrationProps> = ({
  lang,
  remainingCoins,
  onContinue,
}) => {
  const t = TRANSLATIONS[lang].celebration5th;
  const [arrived, setArrived] = useState(false);

  useEffect(() => {
    soundEngine.startMusicLoop('celebration');

    // Gentle coin jingling ticks during the happy walk
    const j1 = window.setTimeout(() => soundEngine.playCoinClink(1.05, 0.18), 900);
    const j2 = window.setTimeout(() => soundEngine.playCoinClink(1.18, 0.16), 1900);
    const j3 = window.setTimeout(() => soundEngine.playCoinClink(0.95, 0.18), 2900);
    const j4 = window.setTimeout(() => soundEngine.playCoinClink(1.12, 0.18), 3800);

    const arriveTimer = window.setTimeout(() => {
      setArrived(true);
      soundEngine.playCoinClink(1.25, 0.22);
      soundEngine.playCoinClink(1.4, 0.18, 0.12);
    }, 4400);

    return () => {
      window.clearTimeout(j1);
      window.clearTimeout(j2);
      window.clearTimeout(j3);
      window.clearTimeout(j4);
      window.clearTimeout(arriveTimer);
      soundEngine.startMusicLoop('festive');
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between overflow-y-auto bg-gradient-to-b from-[#170924] via-[#2B0C28] to-[#1A050D] px-4 py-5 sm:px-8 sm:py-7"
      role="dialog"
      aria-modal="true"
      aria-label={t.englishLine1}
    >
      {/* Top Celebration Banner */}
      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#FFE588]/50 bg-[#3C0D26]/90 px-4 py-1.5 text-xs font-bold text-[#FFE89C] shadow-lg sm:text-sm">
          <Heart className="h-4 w-4 fill-rose-400 text-rose-400" />
          <span>{t.badge(remainingCoins)}</span>
          <SilverCoinIcon size={18} />
        </div>
        <p className="mt-2 text-xs font-medium text-[#EBD6B7] sm:text-sm">
          {t.replayWalkHint}
        </p>
      </div>

      {/* Scenic Indian Festive Evening Neighbourhood Stage */}
      <div className="relative my-4 w-full max-w-5xl overflow-hidden rounded-3xl border-2 border-[#D4AF37]/60 bg-gradient-to-b from-[#1A1336] via-[#31173C] to-[#231018] shadow-[0_24px_75px_rgba(0,0,0,0.85)]">
        {/* Evening Sky Stars & Glowing Crescent Moon */}
        <svg
          viewBox="0 0 1000 380"
          className="h-64 w-full object-cover sm:h-80 md:h-96"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#130D2B" />
              <stop offset="55%" stopColor="#381842" />
              <stop offset="100%" stopColor="#5D2430" />
            </linearGradient>
            <radialGradient id="warmGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFE899" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#FFE899" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="1000" height="380" fill="url(#skyGrad)" />

          {/* Twinkling Stars */}
          {[
            [90, 45],
            [170, 82],
            [260, 38],
            [380, 62],
            [490, 32],
            [620, 74],
            [740, 40],
            [860, 88],
            [930, 50],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r={idx % 2 === 0 ? 2.2 : 1.5}
              fill="#FFF6CC"
              opacity="0.85"
            />
          ))}

          {/* Moon */}
          <circle cx="120" cy="78" r="24" fill="#FFF3B8" opacity="0.9" />
          <circle cx="130" cy="72" r="22" fill="#1F1233" />

          {/* Warm Decorative Indian Homes in Background */}
          {[
            { x: 580, w: 135, h: 125, wall: '#C96846', roof: '#7D1E2E' },
            { x: 725, w: 145, h: 140, wall: '#D9934E', roof: '#8E1D34' },
            { x: 878, w: 110, h: 118, wall: '#B95B48', roof: '#6C1929' },
          ].map((house, i) => {
            const topY = 278 - house.h;
            return (
              <g key={i}>
                {/* House Aura */}
                <circle
                  cx={house.x + house.w / 2}
                  cy={topY + house.h / 2}
                  r="95"
                  fill="url(#warmGlow)"
                />
                {/* Main Wall */}
                <rect
                  x={house.x}
                  y={topY}
                  width={house.w}
                  height={house.h}
                  rx="4"
                  fill={house.wall}
                  stroke="#F7D56B"
                  strokeWidth="1.5"
                />
                {/* Sloped Festive Roof */}
                <polygon
                  points={`${house.x - 10},${topY} ${house.x + house.w / 2},${topY - 34} ${house.x + house.w + 10},${topY}`}
                  fill={house.roof}
                  stroke="#F7D56B"
                  strokeWidth="1.5"
                />
                {/* Warm Glowing Door & Windows */}
                <rect
                  x={house.x + house.w / 2 - 16}
                  y={278 - 54}
                  width="32"
                  height="54"
                  rx="16"
                  fill="#FFDA79"
                  stroke="#641620"
                  strokeWidth="2"
                />
                <rect
                  x={house.x + 14}
                  y={topY + 26}
                  width="24"
                  height="26"
                  rx="4"
                  fill="#FFE696"
                  stroke="#5A1B20"
                  strokeWidth="1.5"
                />
                <rect
                  x={house.x + house.w - 38}
                  y={topY + 26}
                  width="24"
                  height="26"
                  rx="4"
                  fill="#FFE696"
                  stroke="#5A1B20"
                  strokeWidth="1.5"
                />
                {/* Festive Toran Garland over Door */}
                <path
                  d={`M${house.x + 8} ${topY + 6} Q${house.x + house.w / 2} ${topY + 20} ${house.x + house.w - 8} ${topY + 6}`}
                  stroke="#FFAA2B"
                  strokeWidth="3"
                  strokeDasharray="5 3"
                  fill="none"
                />
                {/* Glowing Diyas outside */}
                <circle cx={house.x + 12} cy={276} r="3.5" fill="#FFDD55" />
                <circle cx={house.x + house.w - 12} cy={276} r="3.5" fill="#FFDD55" />
              </g>
            );
          })}

          {/* Decorative Neighbourhood Trees & Fairy Lights */}
          <path
            d="M0 95 Q250 130 560 95"
            stroke="#FFD66E"
            strokeWidth="1.5"
            strokeDasharray="2 12"
            fill="none"
          />
          <circle cx="70" cy="245" r="38" fill="#1F4D3A" />
          <rect x="64" y="260" width="12" height="25" fill="#4B2B1C" />
          <circle cx="515" cy="248" r="34" fill="#1F4D3A" />
          <rect x="509" y="262" width="12" height="22" fill="#4B2B1C" />

          {/* Cobblestone Path */}
          <rect x="0" y="278" width="1000" height="102" fill="#2A161E" />
          <rect x="0" y="278" width="1000" height="5" fill="#D4AF37" fillOpacity="0.45" />
          {Array.from({ length: 18 }).map((_, idx) => (
            <ellipse
              key={idx}
              cx={30 + idx * 56}
              cy={332 + (idx % 2) * 14}
              rx="18"
              ry="6"
              fill="#3F242D"
            />
          ))}
        </svg>

        {/* FIVE HAPPY COMMUNITY MEMBERS WALKING TOWARD THEIR HOMES */}
        <motion.div
          initial={{ x: '-35%' }}
          animate={{ x: arrived ? '8%' : '5%' }}
          transition={{ duration: 4.3, ease: 'easeInOut' }}
          className="absolute bottom-3 left-0 right-0 flex items-end justify-center gap-1 px-2 sm:gap-5"
        >
          {FIVE_MEMBERS.map((member, index) => (
            <HappyMemberWithCoin
              key={member.id}
              member={member}
              arrived={arrived}
              index={index}
            />
          ))}
        </motion.div>
      </div>

      {/* Emotional Bilingual Message + Continue Button */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.7 }}
        className="relative z-10 flex w-full max-w-4xl flex-col items-center rounded-3xl border border-[#D4AF37]/45 bg-[#260610]/90 px-5 py-5 text-center shadow-2xl backdrop-blur-md sm:px-8"
      >
        <div className="flex items-center gap-2 text-[#F9E076]">
          <Sparkles className="h-5 w-5" />
          <span className="font-hindi text-xl font-extrabold sm:text-2xl">
            {t.hindiLine1}
          </span>
          <Sparkles className="h-5 w-5" />
        </div>
        <p className="font-hindi mt-1 text-base font-semibold text-[#FFE6A6] sm:text-xl">
          {t.hindiLine2}
        </p>

        <div className="my-3 h-[1px] w-48 bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent" />

        <p className="font-display text-lg font-bold text-white sm:text-2xl">
          {t.englishLine1}
        </p>
        <p className="mt-0.5 text-sm font-medium text-[#EBD6B2] sm:text-base">
          {t.englishLine2}
        </p>

        <p className="mt-3 rounded-full bg-[#D4AF37]/15 px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#FFE48E] sm:text-sm">
          {t.thankYou}
        </p>

        <p className="mt-2 text-xs text-[#C7D3E3] sm:text-sm">
          {t.balanceNote(remainingCoins)}
        </p>

        <button
          type="button"
          onClick={onContinue}
          className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-[#FFF1B8] bg-gradient-to-r from-[#B8860B] via-[#F7DE7B] to-[#C8961E] px-7 py-3.5 text-sm font-extrabold text-[#24030A] shadow-[0_0_32px_rgba(247,222,123,0.45)] transition hover:scale-105 active:scale-95 sm:px-10 sm:text-base"
        >
          <span>{t.continueBtn}</span>
          <ArrowRight className="h-5 w-5" />
        </button>
      </motion.div>
    </motion.div>
  );
};

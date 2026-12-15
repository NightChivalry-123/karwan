import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Language } from '../engine/types';

export interface HeritageSlide {
  id: string;
  titleHi: string;
  titleEn: string;
  marwariQuoteHi: string[];
  translationEn: string;
  imageSrc?: string;
  imageAlt: string;
  renderArtwork?: () => React.ReactNode;
}

const SilverGivingArtwork: React.FC = () => (
  <svg
    viewBox="0 0 120 140"
    className="h-full w-full bg-gradient-to-b from-[#3E0A17] via-[#25040C] to-[#120206]"
    aria-label="Pure Silver Coin Giving"
  >
    <defs>
      <radialGradient id="silverGiftGlow" cx="50%" cy="42%" r="52%">
        <stop offset="0%" stopColor="#FFF8D6" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#25040C" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="coinFaceGrad" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="45%" stopColor="#E1EAF5" />
        <stop offset="100%" stopColor="#7C8B9F" />
      </radialGradient>
    </defs>
    <rect width="120" height="140" fill="url(#silverGiftGlow)" />
    {/* Golden Kalash / Bowl */}
    <path
      d="M28 84 C30 116, 46 124, 60 124 C74 124, 90 116, 92 84 Z"
      fill="#C99722"
      stroke="#FFE99A"
      strokeWidth="2"
    />
    <ellipse cx="60" cy="84" rx="32" ry="8" fill="#8B6310" stroke="#FFE99A" strokeWidth="1.5" />
    {/* Sparkling Falling Silver Coins */}
    {[
      [44, 34, 10],
      [68, 26, 11],
      [56, 50, 12],
      [38, 66, 9],
      [76, 62, 10],
      [58, 76, 11],
    ].map(([cx, cy, r], idx) => (
      <g key={idx}>
        <circle cx={cx} cy={cy} r={r} fill="url(#coinFaceGrad)" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx={cx} cy={cy} r={r * 0.65} fill="none" stroke="#5A697B" strokeWidth="0.9" />
      </g>
    ))}
    {/* Sparkles */}
    <path d="M24 42 L26 48 L32 50 L26 52 L24 58 L22 52 L16 50 L22 48 Z" fill="#FFF3B0" />
    <path d="M94 36 L95.5 41 L100 42.5 L95.5 44 L94 49 L92.5 44 L88 42.5 L92.5 41 Z" fill="#FFF3B0" />
  </svg>
);

const MymYouthUnityArtwork: React.FC = () => (
  <svg
    viewBox="0 0 120 140"
    className="h-full w-full bg-gradient-to-b from-[#450B1A] via-[#26040C] to-[#130206]"
    aria-label="Marwari Yuva Manch Youth Power Emblem"
  >
    <defs>
      <radialGradient id="sunBurst" cx="50%" cy="46%" r="50%">
        <stop offset="0%" stopColor="#FFE98A" stopOpacity="0.85" />
        <stop offset="55%" stopColor="#D4AF37" stopOpacity="0.25" />
        <stop offset="100%" stopColor="#26040C" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="60" cy="64" r="54" fill="url(#sunBurst)" />
    {/* Rising Sun & Rays */}
    <circle cx="60" cy="66" r="22" fill="#F9DC74" stroke="#FFF4BE" strokeWidth="2" />
    {Array.from({ length: 12 }).map((_, i) => (
      <line
        key={i}
        x1="60"
        y1="26"
        x2="60"
        y2="37"
        stroke="#FFE899"
        strokeWidth="2.2"
        strokeLinecap="round"
        transform={`rotate(${i * 30} 60 66)`}
      />
    ))}
    {/* Unity Lotus Petals */}
    <path d="M30 98 Q60 76 90 98 Q60 116 30 98 Z" fill="#8C1229" stroke="#F7DE7B" strokeWidth="1.8" />
    <path d="M40 108 Q60 90 80 108 Q60 122 40 108 Z" fill="#D4AF37" fillOpacity="0.85" />
    <text x="60" y="70" textAnchor="middle" fill="#4A0816" fontSize="11" fontWeight="900" fontFamily="Cinzel, serif">
      MYM
    </text>
  </svg>
);

const SevaAchievementsArtwork: React.FC = () => (
  <svg
    viewBox="0 0 120 140"
    className="h-full w-full bg-gradient-to-b from-[#3A0915] via-[#21030A] to-[#110105]"
    aria-label="Marwari Yuva Manch Achievements and Seva"
  >
    {/* Golden Trophy of Social Service */}
    <path
      d="M38 34 H82 L78 66 C76 80, 68 88, 60 88 C52 88, 44 80, 42 66 Z"
      fill="#E5B93C"
      stroke="#FFF0B0"
      strokeWidth="2"
    />
    <path d="M38 40 C24 40, 24 62, 41 64" fill="none" stroke="#F9E076" strokeWidth="3" />
    <path d="M82 40 C96 40, 96 62, 79 64" fill="none" stroke="#F9E076" strokeWidth="3" />
    <rect x="55" y="88" width="10" height="16" fill="#D4AF37" />
    <rect x="42" y="104" width="36" height="10" rx="3" fill="#B58318" stroke="#FFE99B" strokeWidth="1.5" />
    {/* Glowing Star & Diya Spark */}
    <path d="M60 44 L63 52 L71 52 L65 57 L67 65 L60 60 L53 65 L55 57 L49 52 L57 52 Z" fill="#FFF7CC" />
    <circle cx="28" cy="112" r="4" fill="#FFD966" />
    <circle cx="92" cy="112" r="4" fill="#FFD966" />
  </svg>
);

const CommunityJoyArtwork: React.FC = () => (
  <svg
    viewBox="0 0 120 140"
    className="h-full w-full bg-gradient-to-b from-[#440C1D] via-[#27040E] to-[#130206]"
    aria-label="291 Silver Coins Community Celebration"
  >
    {/* Decorative Toran */}
    <path d="M8 24 Q60 44 112 24" stroke="#F9E076" strokeWidth="2.5" strokeDasharray="5 3" fill="none" />
    {/* Central Silver Coin Crest */}
    <circle cx="60" cy="68" r="30" fill="#DCE6F3" stroke="#FFFFFF" strokeWidth="2.5" />
    <circle cx="60" cy="68" r="23" fill="none" stroke="#66768A" strokeWidth="1.2" strokeDasharray="3 2" />
    <text x="60" y="65" textAnchor="middle" fill="#2A3544" fontSize="15" fontWeight="900" fontFamily="Cinzel, serif">
      291
    </text>
    <text x="60" y="79" textAnchor="middle" fill="#4A5768" fontSize="8" fontWeight="800" fontFamily="Poppins, sans-serif">
      SILVER
    </text>
    {/* Glowing Festive Diyas */}
    <path d="M24 112 Q34 122 44 112 Z" fill="#D4AF37" />
    <ellipse cx="34" cy="107" rx="3" ry="5" fill="#FFE787" />
    <path d="M76 112 Q86 122 96 112 Z" fill="#D4AF37" />
    <ellipse cx="86" cy="107" rx="3" ry="5" fill="#FFE787" />
  </svg>
);

export const HERITAGE_SLIDES: HeritageSlide[] = [
  {
    id: 'marwari-pride',
    titleHi: 'कारवाँ 2.0 • मारवाड़ी शान',
    titleEn: 'Karwaan 2.0 • Marwari Pride',
    marwariQuoteHi: [
      '“पगड़ी री शान, चाँदी री खान, मारवाड़ री रीत निराली।',
      'सेवा अर सहयोग सूँ आवै, हर घर में खुशियाँ अर खुशहाली॥”',
    ],
    translationEn:
      '“Pride of the pagri, treasure of silver, Marwar’s timeless grace — through service & support, joy lights up every place.”',
    imageSrc: '/images/karwaan-mascot.jpg',
    imageAlt:
      'Rajasthani man in dhoti-kurta and pagri holding camel and silver coin bag',
  },
  {
    id: 'silver-giving',
    titleHi: 'चाँदी रो दान • शुभ उपहार',
    titleEn: 'Gift of Pure Silver • Blessing',
    marwariQuoteHi: [
      '“दियो हाथ सूँ चाँदी रो सिक्को, बणै भाग रो उजियारो।',
      'बाँट्यां सूँ ही बढ़ै खज़ानो, यो ही मारवाड़ रो संदेस प्यारो॥”',
    ],
    translationEn:
      '“A silver coin gifted with an open heart becomes a light of fortune — sharing only multiplies true wealth.”',
    imageAlt: 'Pure silver coins being gifted from golden bowl',
    renderArtwork: () => <SilverGivingArtwork />,
  },
  {
    id: 'mym-youth-power',
    titleHi: 'मारवाड़ी युवा मंच • युवा शक्ति',
    titleEn: 'Marwari Yuva Manch • Youth Power',
    marwariQuoteHi: [
      '“युवा शक्ति अर राष्ट्र शक्ति, मंच रो यो ही धर्म महान।',
      'राँची सूँ देश भर में चमकै, मारवाड़ी सेवा रो अभिमान॥”',
    ],
    translationEn:
      '“Youth power is nation power — Marwari Yuva Manch’s noble spirit of seva shines proudly from Ranchi across the nation.”',
    imageAlt: 'Marwari Yuva Manch youth power golden emblem',
    renderArtwork: () => <MymYouthUnityArtwork />,
  },
  {
    id: 'seva-achievements',
    titleHi: 'सेवा अर उपलब्धियाँ • समाज कल्याण',
    titleEn: 'Seva & Achievements • Community Impact',
    marwariQuoteHi: [
      '“शिक्षा, सेवा अर स्वास्थ्य राह में, मंच सदा अगवाण रहै।',
      'हर ज़रूरतमंद री मदद वास्तै, कारवाँ रो दीवो जलतो रहै॥”',
    ],
    translationEn:
      '“Leading in education, healthcare, and social welfare — the lamp of Karwaan shines bright for everyone in need.”',
    imageAlt: 'Marwari Yuva Manch social service trophy and lamps',
    renderArtwork: () => <SevaAchievementsArtwork />,
  },
  {
    id: 'community-joy',
    titleHi: '291 चाँदी रा सिक्का • जन-जन रो साथ',
    titleEn: '291 Silver Coins • Together for Good',
    marwariQuoteHi: [
      '“एक-एक टोकन सूँ जुड़ै कारवाँ, सगळो समाज बणै परिवार।',
      'आपरो छोटो सो सहयोग ल्यावै, कितणा ही घरां में खुशियाँ अपार॥”',
    ],
    translationEn:
      '“Every token unites the Karwaan as one family — your contribution brings boundless smiles to countless homes.”',
    imageAlt: '291 Silver Coins festive community emblem',
    renderArtwork: () => <CommunityJoyArtwork />,
  },
];

export const HERITAGE_ROTATE_INTERVAL_MS = 7000;

export const KarwaanHeritageRotator: React.FC<{ lang: Language }> = ({
  lang,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERITAGE_SLIDES.length);
    }, HERITAGE_ROTATE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, []);

  const slide = HERITAGE_SLIDES[activeIndex];

  return (
    <div
      className="mt-4 rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-r from-[#2D0610]/95 via-[#1C0309]/95 to-[#2D0610]/95 p-3 shadow-inner"
      data-testid="marwari-quote-rotator"
    >
      <motion.div
        key={slide.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="flex items-center gap-3.5"
      >
        <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-t-3xl rounded-b-xl border border-[#F7DE7B]/75 shadow-[0_0_18px_rgba(212,175,55,0.28)] sm:h-28 sm:w-24">
          {slide.imageSrc ? (
            <img
              src={slide.imageSrc}
              alt={slide.imageAlt}
              className="h-full w-full scale-[1.06] object-cover object-top"
            />
          ) : (
            slide.renderArtwork?.()
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F030A]/55 via-transparent to-transparent" />
        </div>

        <div className="min-w-0 flex-1 text-left">
          <div className="gold-text-gradient font-display text-sm font-extrabold sm:text-base">
            {lang === 'hi' ? slide.titleHi : slide.titleEn}
          </div>
          <p className="font-hindi mt-1 text-xs font-semibold leading-relaxed text-[#FFEAB6] sm:text-sm">
            {slide.marwariQuoteHi[0]}
            <br />
            {slide.marwariQuoteHi[1]}
          </p>
          {lang === 'en' && (
            <p className="mt-1 text-[11px] italic leading-snug text-[#D8C19B]">
              {slide.translationEn}
            </p>
          )}
        </div>
      </motion.div>

      {/* Slide Indicator Dots */}
      <div className="mt-2.5 flex items-center justify-end gap-1.5">
        {HERITAGE_SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Show quote ${idx + 1}: ${s.titleEn}`}
            className={`h-1.5 rounded-full transition-all ${
              idx === activeIndex
                ? 'w-5 bg-[#F7DE7B]'
                : 'w-1.5 bg-[#D4AF37]/35 hover:bg-[#D4AF37]/65'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

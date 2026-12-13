import React from 'react';

export const SilverCoinIcon: React.FC<{
  size?: number;
  className?: string;
  label?: string;
}> = ({ size = 28, className = '', label }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    className={className}
    aria-hidden={!label}
  >
    <defs>
      <radialGradient id="silverCoinGrad" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="35%" stopColor="#E6EDF7" />
        <stop offset="70%" stopColor="#AAB7C9" />
        <stop offset="100%" stopColor="#6C7A8D" />
      </radialGradient>
      <linearGradient id="silverRimGrad" x1="0" y1="0" x2="64" y2="64">
        <stop offset="0%" stopColor="#F8FBFF" />
        <stop offset="50%" stopColor="#8E9BAE" />
        <stop offset="100%" stopColor="#EFF4FB" />
      </linearGradient>
    </defs>
    <circle
      cx="32"
      cy="32"
      r="29"
      fill="url(#silverCoinGrad)"
      stroke="url(#silverRimGrad)"
      strokeWidth="3"
    />
    <circle
      cx="32"
      cy="32"
      r="23"
      stroke="#FFFFFF"
      strokeOpacity="0.65"
      strokeWidth="1.5"
      strokeDasharray="3 2"
    />
    <circle
      cx="32"
      cy="32"
      r="19"
      stroke="#5C697A"
      strokeOpacity="0.4"
      strokeWidth="1"
    />
    <path
      d="M22 20 C27 16, 37 16, 42 20"
      stroke="#FFFFFF"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeOpacity="0.8"
    />
    <text
      x="32"
      y="35"
      textAnchor="middle"
      fill="#3A4554"
      fontSize="11"
      fontWeight="800"
      fontFamily="Cinzel, serif"
    >
      {label ?? '10g'}
    </text>
  </svg>
);

export const MandalaBackdrop: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 400 400"
    fill="none"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <g stroke="#D4AF37" strokeOpacity="0.22">
      <circle cx="200" cy="200" r="185" strokeWidth="1" strokeDasharray="6 6" />
      <circle cx="200" cy="200" r="155" strokeWidth="1.2" />
      <circle cx="200" cy="200" r="120" strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="200" cy="200" r="85" strokeWidth="1.2" />
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * 360) / 16;
        return (
          <g key={i} transform={`rotate(${angle} 200 200)`}>
            <path
              d="M200 18 Q214 55 200 88 Q186 55 200 18 Z"
              fill="#D4AF37"
              fillOpacity="0.06"
              strokeWidth="0.9"
            />
            <path
              d="M200 88 Q210 115 200 140 Q190 115 200 88 Z"
              strokeWidth="0.8"
            />
          </g>
        );
      })}
    </g>
  </svg>
);

export const ToranDivider: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div
    className={`w-full flex items-center justify-center gap-3 py-1 ${className}`}
    aria-hidden="true"
  >
    <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-[#D4AF37]" />
    <svg width="36" height="18" viewBox="0 0 36 18" fill="none">
      <path
        d="M18 1 L24 9 L18 17 L12 9 Z"
        fill="#D4AF37"
        fillOpacity="0.85"
      />
      <circle cx="5" cy="9" r="2.5" fill="#F9E076" />
      <circle cx="31" cy="9" r="2.5" fill="#F9E076" />
    </svg>
    <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#D4AF37]/60 to-[#D4AF37]" />
  </div>
);

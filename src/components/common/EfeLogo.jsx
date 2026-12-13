import React from 'react';

/**
 * EFE — انجلش في انجلش SVG Logo
 * Crisp white speech bubble outline containing bold geometric "EFE",
 * with the Arabic tagline "انجلش في انجلش" underneath in warm golden yellow (#FBBF24).
 */
export default function EfeLogo({ size = 'md', variant = 'badge', className = '' }) {
  const sizes = {
    xs: { width: 74, height: 40, pillPad: 'px-2 py-1' },
    sm: { width: 96, height: 52, pillPad: 'px-2.5 py-1.5' },
    md: { width: 122, height: 66, pillPad: 'px-3 py-1.5' },
    lg: { width: 152, height: 82, pillPad: 'px-4 py-2' },
  };
  const dim = sizes[size] || sizes.md;

  const svgGraphic = (
    <svg
      width={dim.width}
      height={dim.height}
      viewBox="0 0 180 98"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="EFE — انجلش في انجلش"
      className="select-none shrink-0"
    >
      {/* Crisp white speech bubble outline */}
      <path
        d="M22 6 H158 C166.8 6 174 13.2 174 22 V52 C174 60.8 166.8 68 158 68 H64 L40 82 L44 68 H22 C13.2 68 6 60.8 6 52 V22 C6 13.2 13.2 6 22 6 Z"
        stroke="#FFFFFF"
        strokeWidth="4.2"
        strokeLinejoin="round"
        fill="rgba(255,255,255,0.06)"
      />

      {/* Bold geometric "E F E" inside the speech bubble */}
      <g fill="#FFFFFF">
        {/* First E */}
        <path d="M36 22 H62 V29 H44.5 V34 H58.5 V40.5 H44.5 V45.5 H62 V52.5 H36 V22 Z" />
        {/* F */}
        <path d="M75 22 H102 V29 H83.5 V34.5 H98.5 V41.2 H83.5 V52.5 H75 V22 Z" />
        {/* Second E */}
        <path d="M114 22 H140 V29 H122.5 V34 H136.5 V40.5 H122.5 V45.5 H140 V52.5 H114 V22 Z" />
      </g>

      {/* Subtle golden accent dot on the right */}
      <circle cx="152" cy="28" r="4" fill="#FBBF24" />

      {/* Arabic tagline underneath in warm golden yellow */}
      <text
        x="95"
        y="92"
        textAnchor="middle"
        fill="#FBBF24"
        fontFamily="Cairo, sans-serif"
        fontWeight="800"
        fontSize="17"
        direction="rtl"
      >
        انجلش في انجلش
      </text>
    </svg>
  );

  if (variant === 'mini') {
    return (
      <div
        className={`inline-flex items-center justify-center h-9 px-2.5 rounded-xl bg-[#1D35B3] shadow-sm border border-white/15 shrink-0 ${className}`}
      >
        <svg
          width="44"
          height="22"
          viewBox="0 0 180 86"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="EFE"
          className="select-none shrink-0"
        >
          <path
            d="M22 6 H158 C166.8 6 174 13.2 174 22 V52 C174 60.8 166.8 68 158 68 H64 L40 82 L44 68 H22 C13.2 68 6 60.8 6 52 V22 C6 13.2 13.2 6 22 6 Z"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinejoin="round"
            fill="rgba(255,255,255,0.08)"
          />
          <g fill="#FFFFFF">
            <path d="M36 22 H62 V29 H44.5 V34 H58.5 V40.5 H44.5 V45.5 H62 V52.5 H36 V22 Z" />
            <path d="M75 22 H102 V29 H83.5 V34.5 H98.5 V41.2 H83.5 V52.5 H75 V22 Z" />
            <path d="M114 22 H140 V29 H122.5 V34 H136.5 V40.5 H122.5 V45.5 H140 V52.5 H114 V22 Z" />
          </g>
          <circle cx="152" cy="28" r="4.5" fill="#FBBF24" />
        </svg>
      </div>
    );
  }

  if (variant === 'onBlue') {
    return <div className={`inline-flex items-center ${className}`}>{svgGraphic}</div>;
  }

  return (
    <div
      className={`inline-flex items-center justify-center rounded-2xl bg-gradient-to-br from-brand-primary to-brand-navy shadow-soft border border-white/15 ${dim.pillPad} ${className}`}
    >
      {svgGraphic}
    </div>
  );
}

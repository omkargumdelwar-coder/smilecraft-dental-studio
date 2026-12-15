import React from 'react';
import { CLINIC_CONFIG } from '../../data/clinicData';

export function BrandLogo({ tone = 'light', compact = false }) {
  const textColor = tone === 'dark' ? 'text-forest-rich' : 'text-ivory';

  return (
    <span className={`inline-flex items-center gap-3 transition-colors duration-300 ${textColor}`}>
      <svg
        className="h-7 w-7 shrink-0"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M16 3C9.6 3 6 7.5 6 13.5C6 21 11.2 28.5 16 28.5C20.8 28.5 26 21 26 13.5C26 7.5 22.4 3 16 3Z"
          stroke="currentColor"
          strokeWidth="1.35"
        />
        <path
          d="M11.5 12.2C12.7 10.7 14.3 10.1 16 10.1C17.7 10.1 19.3 10.7 20.5 12.2"
          stroke="#C9A96E"
          strokeWidth="1.45"
          strokeLinecap="round"
        />
        <circle cx="16" cy="17.5" r="1.4" fill="#C9A96E" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-semibold tracking-[0.01em] ${
            compact ? 'text-[1.15rem]' : 'text-[1.22rem] sm:text-[1.38rem]'
          }`}
        >
          {CLINIC_CONFIG.brandName}
        </span>
        <span className="mt-[3px] text-[0.56rem] font-semibold uppercase tracking-[0.26em] opacity-80 sm:text-[0.62rem]">
          {CLINIC_CONFIG.brandSub}
        </span>
      </span>
    </span>
  );
}

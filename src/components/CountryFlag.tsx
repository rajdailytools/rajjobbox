import React from 'react';

export function CountryFlag({ code, className = 'w-8 h-6' }: { code: string; className?: string }) {
  const c = code.toUpperCase();
  const base = `inline-block rounded-md overflow-hidden border border-black/10 dark:border-white/15 shrink-0 ${className}`;

  switch (c) {
    case 'IN':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="8" fill="#FF9933" />
          <rect y="8" width="36" height="8" fill="#FFFFFF" />
          <rect y="16" width="36" height="8" fill="#138808" />
          <circle cx="18" cy="12" r="2.8" fill="none" stroke="#000080" strokeWidth="1" />
        </svg>
      );
    case 'US':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="24" fill="#B22234" />
          <rect y="3.5" width="36" height="3.5" fill="#FFFFFF" />
          <rect y="10.5" width="36" height="3.5" fill="#FFFFFF" />
          <rect y="17.5" width="36" height="3.5" fill="#FFFFFF" />
          <rect width="16" height="13" fill="#3C3B6E" />
          <circle cx="4.5" cy="4" r="1" fill="#FFF" />
          <circle cx="8" cy="6.5" r="1" fill="#FFF" />
          <circle cx="11.5" cy="4" r="1" fill="#FFF" />
          <circle cx="4.5" cy="9" r="1" fill="#FFF" />
          <circle cx="11.5" cy="9" r="1" fill="#FFF" />
        </svg>
      );
    case 'UK':
    case 'GB':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="24" fill="#012169" />
          <path d="M0,0 L36,24 M36,0 L0,24" stroke="#FFF" strokeWidth="4" />
          <path d="M0,0 L36,24 M36,0 L0,24" stroke="#C8102E" strokeWidth="2" />
          <path d="M18,0 V24 M0,12 H36" stroke="#FFF" strokeWidth="6" />
          <path d="M18,0 V24 M0,12 H36" stroke="#C8102E" strokeWidth="3.5" />
        </svg>
      );
    case 'CA':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="9" height="24" fill="#D80621" />
          <rect x="9" width="18" height="24" fill="#FFFFFF" />
          <rect x="27" width="9" height="24" fill="#D80621" />
          <path d="M18 5 L19.8 10 L23 9 L21.2 13 L24 14.5 L19 16 L18.5 19 H17.5 L17 16 L12 14.5 L14.8 13 L13 9 L16.2 10 Z" fill="#D80621" />
        </svg>
      );
    case 'AU':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="24" fill="#00008B" />
          <rect width="16" height="11" fill="#012169" />
          <path d="M8,0 V11 M0,5.5 H16" stroke="#FFF" strokeWidth="2.5" />
          <path d="M8,0 V11 M0,5.5 H16" stroke="#C8102E" strokeWidth="1.2" />
          <circle cx="8" cy="17" r="2" fill="#FFF" />
          <circle cx="25" cy="7" r="1.2" fill="#FFF" />
          <circle cx="29" cy="11" r="1.2" fill="#FFF" />
          <circle cx="26" cy="16" r="1.2" fill="#FFF" />
        </svg>
      );
    case 'DE':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="8" fill="#000000" />
          <rect y="8" width="36" height="8" fill="#DD0000" />
          <rect y="16" width="36" height="8" fill="#FFCE00" />
        </svg>
      );
    case 'FR':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="12" height="24" fill="#0055A4" />
          <rect x="12" width="12" height="24" fill="#FFFFFF" />
          <rect x="24" width="12" height="24" fill="#EF4135" />
        </svg>
      );
    case 'JP':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="24" fill="#FFFFFF" />
          <circle cx="18" cy="12" r="5.5" fill="#BC002D" />
        </svg>
      );
    case 'AE':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect x="9" width="27" height="8" fill="#00732F" />
          <rect x="9" y="8" width="27" height="8" fill="#FFFFFF" />
          <rect x="9" y="16" width="27" height="8" fill="#000000" />
          <rect width="9" height="24" fill="#FF0000" />
        </svg>
      );
    case 'SG':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="12" fill="#EF3340" />
          <rect y="12" width="36" height="12" fill="#FFFFFF" />
          <circle cx="8" cy="6" r="3.4" fill="#FFFFFF" />
          <circle cx="9.2" cy="6" r="2.8" fill="#EF3340" />
          <circle cx="11.5" cy="4.8" r="0.7" fill="#FFF" />
          <circle cx="12.5" cy="6.8" r="0.7" fill="#FFF" />
        </svg>
      );
    default:
      return (
        <span className={`${base} inline-flex items-center justify-center bg-[#243B75] text-white text-[10px] font-bold`}>
          {c}
        </span>
      );
  }
}

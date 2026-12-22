/**
 * Bespoke full-color SVG icon stickers for Karthick's exact 17 technical skills.
 * Rendered inside glossy die-cut sticker badges with subtle white contour & tint.
 */

export function SkillStickerIcon({ id, className = 'h-7 w-7' }) {
  switch (id) {
    case 'html5':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M12 8h40l-4 40-16 6-16-6L12 8Z" fill="#E34F26" />
          <path d="M32 12h15.5l-3.3 33L32 49.5V12Z" fill="#F16529" />
          <path
            d="M42.5 21H21.5l1 10.5H41l-1.3 11.2L32 45.2l-7.7-2.5-.5-5.7"
            stroke="#FFFFFF"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'css3':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M12 8h40l-4 40-16 6-16-6L12 8Z" fill="#1572B6" />
          <path d="M32 12h15.5l-3.3 33L32 49.5V12Z" fill="#33A9DC" />
          <path
            d="M21 21h22l-1.4 10.2H24M41.2 31.2l-1.3 11.5L32 45.2l-7.9-2.5-.5-5.5"
            stroke="#FFFFFF"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="8" width="48" height="48" rx="10" fill="#F7DF1E" />
          <text
            x="33"
            y="45"
            textAnchor="middle"
            fill="#111111"
            fontSize="24"
            fontWeight="800"
            fontFamily="Space Grotesk, sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case 'reactjs':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="5.2" fill="#61DAFB" />
          <ellipse cx="32" cy="32" rx="24" ry="9.5" stroke="#61DAFB" strokeWidth="3.1" />
          <ellipse cx="32" cy="32" rx="24" ry="9.5" stroke="#61DAFB" strokeWidth="3.1" transform="rotate(60 32 32)" />
          <ellipse cx="32" cy="32" rx="24" ry="9.5" stroke="#61DAFB" strokeWidth="3.1" transform="rotate(120 32 32)" />
        </svg>
      );

    case 'bootstrap':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="8" width="48" height="48" rx="12" fill="#7952B3" />
          <text
            x="32"
            y="44"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="32"
            fontWeight="800"
            fontFamily="Sora, sans-serif"
          >
            B
          </text>
        </svg>
      );

    case 'tailwindcss':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 18c-6.8 0-11 3.4-12.7 10.2 2.5-3.4 5.5-4.7 8.9-3.8 1.9.5 3.3 1.9 4.8 3.4 2.5 2.5 5.3 5.4 11.7 5.4 6.8 0 11-3.4 12.7-10.2-2.5 3.4-5.5 4.7-8.9 3.8-1.9-.5-3.3-1.9-4.8-3.4-2.5-2.5-5.3-5.4-11.7-5.4ZM19.3 33.2c-6.8 0-11 3.4-12.7 10.2 2.5-3.4 5.5-4.7 8.9-3.8 1.9.5 3.3 1.9 4.8 3.4 2.5 2.5 5.3 5.4 11.7 5.4 6.8 0 11-3.4 12.7-10.2-2.5 3.4-5.5 4.7-8.9 3.8-1.9-.5-3.3-1.9-4.8-3.4-2.5-2.5-5.3-5.4-11.7-5.4Z"
            fill="#38BDF8"
          />
        </svg>
      );

    case 'nodejs':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 6 54 18.7v26.6L32 58 10 45.3V18.7L32 6Z"
            fill="#3C873A"
            stroke="#83CD29"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <text
            x="32"
            y="38"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="16"
            fontWeight="800"
            fontFamily="Space Grotesk, sans-serif"
          >
            Node
          </text>
        </svg>
      );

    case 'python':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M31.7 9c-9.8 0-9.2 4.3-9.2 4.3v4.5h9.4v1.4H18.8S12 18.5 12 28.5c0 10 5.9 9.6 5.9 9.6h3.5v-4.6s-.2-5.9 5.8-5.9h10s5.6.1 5.6-5.4v-9.1S43.7 9 31.7 9Zm-5.5 3.2a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4Z"
            fill="#3776AB"
          />
          <path
            d="M32.3 55c9.8 0 9.2-4.3 9.2-4.3v-4.5h-9.4v-1.4h13.1S52 45.5 52 35.5c0-10-5.9-9.6-5.9-9.6h-3.5v4.6s.2 5.9-5.8 5.9h-10s-5.6-.1-5.6 5.4v9.1S20.3 55 32.3 55Zm5.5-3.2a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'php':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <ellipse cx="32" cy="32" rx="26" ry="15" fill="#777BB4" stroke="#B7BCEB" strokeWidth="2" />
          <text
            x="32"
            y="38"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="18"
            fontWeight="800"
            fontStyle="italic"
            fontFamily="Space Grotesk, sans-serif"
          >
            php
          </text>
        </svg>
      );

    case 'mongodb':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 6s15 15 15 30c0 11-6.7 17.5-15 19-8.3-1.5-15-8-15-19C17 21 32 6 32 6Z"
            fill="#47A248"
          />
          <path d="M32 6s15 15 15 30c0 11-6.7 17.5-15 19V6Z" fill="#5DBB5C" />
          <path d="M32 14v44" stroke="#E2F8E3" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );

    case 'firebase':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M15 47 22.5 10c.4-1.6 2.6-1.8 3.2-.2l7.4 14.8 9.8-10.2c1.1-1.1 2.9-.5 3.2 1L50 47 32 57 15 47Z" fill="#FFA000" />
          <path d="M15 47 33.1 24.6 46 15.4 50 47 32 57 15 47Z" fill="#FFCA28" />
          <path d="M15 47 32 57l18-10L32 37 15 47Z" fill="#F57C00" opacity="0.55" />
        </svg>
      );

    case 'sql':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <ellipse cx="32" cy="16" rx="18" ry="7" fill="#38BDF8" />
          <path d="M14 16v14c0 3.9 8.1 7 18 7s18-3.1 18-7V16" fill="#0284C7" />
          <path d="M14 30v14c0 3.9 8.1 7 18 7s18-3.1 18-7V30" fill="#0369A1" />
          <ellipse cx="32" cy="16" rx="18" ry="7" stroke="#BAE6FD" strokeWidth="2" />
          <path d="M14 30c0 3.9 8.1 7 18 7s18-3.1 18-7" stroke="#7DD3FC" strokeWidth="2" />
          <text
            x="32"
            y="45"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="800"
            fontFamily="JetBrains Mono, monospace"
          >
            SQL
          </text>
        </svg>
      );

    case 'react-native':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="17" y="6" width="30" height="52" rx="7" fill="#1E1B4B" stroke="#C4B5FD" strokeWidth="2.6" />
          <circle cx="32" cy="31" r="3" fill="#61DAFB" />
          <ellipse cx="32" cy="31" rx="11" ry="4.4" stroke="#61DAFB" strokeWidth="2.1" />
          <ellipse cx="32" cy="31" rx="11" ry="4.4" stroke="#61DAFB" strokeWidth="2.1" transform="rotate(60 32 31)" />
          <ellipse cx="32" cy="31" rx="11" ry="4.4" stroke="#61DAFB" strokeWidth="2.1" transform="rotate(120 32 31)" />
          <line x1="27" y1="50" x2="37" y2="50" stroke="#C4B5FD" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'antigravity':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="agGrad" x1="12" y1="10" x2="52" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="50%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#C4B5FD" />
            </linearGradient>
          </defs>
          <path d="M32 10 52 50h-9.5L32 28.5 21.5 50H12L32 10Z" fill="url(#agGrad)" />
          <circle cx="32" cy="46" r="4.5" fill="#FFFFFF" />
        </svg>
      );

    case 'vscode':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M46 8 24 29 14 21l-5 4 10 7-10 7 5 4 10-8 22 21 9-4V12l-9-4Z" fill="#007ACC" />
          <path d="M46 8v48l9-4V12l-9-4Z" fill="#1F9CF0" />
          <path d="M46 21 31 32l15 11V21Z" fill="#08090D" />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="14" y="14" width="36" height="36" rx="7" transform="rotate(45 32 32)" fill="#F05032" />
          <line x1="25" y1="22" x2="39" y2="36" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="32" y1="29" x2="32" y2="42" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="25" cy="22" r="4" fill="#FFFFFF" />
          <circle cx="39" cy="36" r="4" fill="#FFFFFF" />
          <circle cx="32" cy="42" r="4" fill="#FFFFFF" />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="24" fill="#FFFFFF" />
          <path
            d="M32 13c-10.5 0-19 8.5-19 19 0 8.4 5.4 15.5 13 18 .9.2 1.3-.4 1.3-.9v-3.2c-5.3 1.1-6.4-2.5-6.4-2.5-.9-2.2-2.1-2.8-2.1-2.8-1.7-1.2.1-1.1.1-1.1 1.9.1 2.9 1.9 2.9 1.9 1.7 2.9 4.4 2.1 5.5 1.6.2-1.2.7-2.1 1.2-2.5-4.2-.5-8.7-2.1-8.7-9.4 0-2.1.7-3.8 2-5.1-.2-.5-.9-2.4.2-5 0 0 1.6-.5 5.2 2a18 18 0 0 1 9.5 0c3.6-2.5 5.2-2 5.2-2 1.1 2.6.4 4.5.2 5 1.2 1.3 2 3 2 5.1 0 7.3-4.5 8.9-8.7 9.4.7.6 1.3 1.7 1.3 3.5v5.2c0 .5.4 1.1 1.3.9 7.6-2.5 13-9.6 13-18 0-10.5-8.5-19-19-19Z"
            fill="#11131A"
          />
        </svg>
      );

    default:
      return null;
  }
}

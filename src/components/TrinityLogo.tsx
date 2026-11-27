'use client';

import { useId } from 'react';

interface TrinityLogoProps {
  className?: string;
}

export default function TrinityLogo({ className = 'h-14 w-14' }: TrinityLogoProps) {
  const uid = useId().replace(/:/g, '');
  const shellGradId = `trinity-shell-${uid}`;
  const visorGradId = `trinity-visor-${uid}`;
  const eyeGlowId = `trinity-glow-${uid}`;

  return (
    <svg
      viewBox="0 0 120 96"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Trinity AI logo"
    >
      <defs>
        <linearGradient id={shellGradId} x1="20" y1="8" x2="100" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="72%" stopColor="#F5FBF8" />
          <stop offset="100%" stopColor="#DFEFE6" />
        </linearGradient>
        <radialGradient id={visorGradId} cx="54%" cy="62%" r="60%">
          <stop offset="0%" stopColor="#095234" />
          <stop offset="55%" stopColor="#05301F" />
          <stop offset="100%" stopColor="#021910" />
        </radialGradient>
        <filter id={eyeGlowId} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Left rounded ear piece */}
      <rect x="7" y="34" width="16" height="34" rx="8" fill="#E3F2EA" />
      <rect x="10" y="39" width="10" height="24" rx="5" fill="#F8FCFA" />

      {/* Right rounded ear piece */}
      <rect x="97" y="38" width="14" height="26" rx="7" fill="#E7F4ED" />

      {/* Outer glossy white robot head shell */}
      <rect
        x="15"
        y="9"
        width="88"
        height="78"
        rx="34"
        fill={`url(#${shellGradId})`}
      />

      {/* Inner dark emerald glass visor */}
      <rect
        x="26.5"
        y="21"
        width="65"
        height="54"
        rx="23"
        fill={`url(#${visorGradId})`}
      />

      {/* Subtle top-left visor glass highlight */}
      <path
        d="M34 31.5C36.8 26.2 42.5 23.5 50 23.5"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Left happy chevron eye */}
      <path
        d="M37 51L46.5 41.5L54.5 51"
        stroke="#49FCA6"
        strokeWidth="6.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={`url(#${eyeGlowId})`}
      />

      {/* Right happy chevron eye */}
      <path
        d="M64 51L72 41.5L81.5 51"
        stroke="#49FCA6"
        strokeWidth="6.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={`url(#${eyeGlowId})`}
      />
    </svg>
  );
}

'use client';

import React from 'react';

export function CommunityMascot({ type, compact = false }) {
  const cls = compact ? 'w-10 h-10' : 'w-full h-full max-h-[190px]';
  if (type === 'ribbon') {
    return (
      <svg viewBox="0 0 200 175" fill="none" className={cls} aria-hidden="true">
        <defs>
          <linearGradient id="ribB" x1="48" y1="68" x2="124" y2="118" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8CEBFF" />
            <stop offset="0.55" stopColor="#06B6D4" />
            <stop offset="1" stopColor="#1E52CC" />
          </linearGradient>
          <linearGradient id="ribP" x1="94" y1="22" x2="156" y2="76" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFB0E0" />
            <stop offset="0.6" stopColor="#F472B6" />
            <stop offset="1" stopColor="#B82994" />
          </linearGradient>
          <linearGradient id="hoodG" x1="48" y1="114" x2="152" y2="175" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#C6DFE8" />
          </linearGradient>
        </defs>
        <path d="M40 175C40 132 62 114 100 114C138 114 160 132 160 175Z" fill="url(#hoodG)" />
        <path
          d="M92 56C96 32 124 24 136 42C146 28 168 42 156 64C144 82 108 82 92 56Z"
          fill="url(#ribP)"
        />
        <path
          d="M66 96C50 82 64 56 88 64C112 72 98 106 120 112"
          stroke="url(#ribB)"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <circle cx="80" cy="40" r="10" fill="#FB7185" />
        <path
          d="M140 86L144 96L154 91L150 101L160 104L150 109L154 118L144 113L140 123L136 113L126 118L130 109L120 104L130 101L126 91L136 96Z"
          fill="#E0FF3D"
        />
        <circle cx="88" cy="84" r="4" fill="#0B0B0D" />
        <circle cx="110" cy="84" r="4" fill="#0B0B0D" />
        <path d="M92 94C95.5 99 102.5 99 106 94" stroke="#0B0B0D" strokeWidth="3.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'cloud') {
    return (
      <svg viewBox="0 0 180 150" fill="none" className={cls} aria-hidden="true">
        <defs>
          <radialGradient id="clG" cx="45%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#D6CCFF" />
            <stop offset="100%" stopColor="#7C3AED" />
          </radialGradient>
        </defs>
        <path d="M52 150C52 124 68 112 90 112C112 112 128 124 128 150Z" fill="#2A2454" />
        <circle cx="66" cy="86" r="24" fill="url(#clG)" />
        <circle cx="114" cy="86" r="24" fill="url(#clG)" />
        <circle cx="90" cy="70" r="29" fill="url(#clG)" />
        <circle cx="90" cy="96" r="26" fill="url(#clG)" />
        <circle cx="79" cy="82" r="8.5" stroke="#1E1940" strokeWidth="3" fill="#FFF" fillOpacity="0.45" />
        <circle cx="101" cy="82" r="8.5" stroke="#1E1940" strokeWidth="3" fill="#FFF" fillOpacity="0.45" />
        <line x1="87.5" y1="82" x2="92.5" y2="82" stroke="#1E1940" strokeWidth="3" />
        <circle cx="79" cy="82" r="2.8" fill="#1E1940" />
        <circle cx="101" cy="82" r="2.8" fill="#1E1940" />
        <path d="M84 94C86.5 97 93.5 97 96 94" stroke="#1E1940" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'window') {
    return (
      <svg viewBox="0 0 180 150" fill="none" className={cls} aria-hidden="true">
        <path d="M48 150C48 122 65 110 90 110C115 110 132 122 132 150Z" fill="#231F28" />
        <rect x="44" y="34" width="92" height="74" rx="18" fill="#FCE5E9" />
        <circle cx="62" cy="48" r="3.5" fill="#FB7185" />
        <circle cx="74" cy="48" r="3.5" fill="#FBBF24" />
        <circle cx="86" cy="48" r="3.5" fill="#34D399" />
        <circle cx="74" cy="76" r="11" stroke="#362229" strokeWidth="3" fill="#F472B6" fillOpacity="0.2" />
        <circle cx="106" cy="76" r="11" stroke="#362229" strokeWidth="3" fill="#F472B6" fillOpacity="0.2" />
        <line x1="85" y1="76" x2="95" y2="76" stroke="#362229" strokeWidth="3" />
        <circle cx="74" cy="76" r="3" fill="#362229" />
        <circle cx="106" cy="76" r="3" fill="#362229" />
        <path d="M84 91C86.5 94 93.5 94 96 91" stroke="#362229" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'glasses') {
    return (
      <svg viewBox="0 0 180 150" fill="none" className={cls} aria-hidden="true">
        <path d="M48 150C48 122 65 110 90 110C115 110 132 122 132 150Z" fill="#152418" />
        <rect x="48" y="38" width="84" height="68" rx="18" fill="#E6FBE7" />
        <circle cx="63" cy="50" r="3" fill="#FB7185" />
        <circle cx="73" cy="50" r="3" fill="#FBBF24" />
        <circle cx="83" cy="50" r="3" fill="#34D399" />
        <rect x="59" y="64" width="26" height="17" rx="8.5" fill="#111912" />
        <rect x="95" y="64" width="26" height="17" rx="8.5" fill="#111912" />
        <line x1="85" y1="71" x2="95" y2="71" stroke="#111912" strokeWidth="3.5" />
        <line x1="65" y1="69" x2="72" y2="69" stroke="#E0FF3D" strokeWidth="2" strokeLinecap="round" />
        <line x1="101" y1="69" x2="108" y2="69" stroke="#E0FF3D" strokeWidth="2" strokeLinecap="round" />
        <path d="M84 91C86.5 94 93.5 94 96 91" stroke="#111912" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 150" fill="none" className={cls} aria-hidden="true">
      <path d="M50 150C50 122 68 112 90 112C112 112 130 122 130 150Z" fill="#312E81" />
      {Array.from({ length: 10 }).map((_, i) => (
        <ellipse
          key={i}
          cx="90"
          cy="42"
          rx="10"
          ry="16"
          fill={i % 2 === 0 ? '#FBBF24' : '#F59E0B'}
          transform={`rotate(${i * 36} 90 74)`}
        />
      ))}
      <circle cx="90" cy="74" r="24" fill="#6F5333" />
      <circle cx="80" cy="72" r="8" stroke="#FFF" strokeWidth="2.4" fill="#0B0B0D" fillOpacity="0.25" />
      <circle cx="100" cy="72" r="8" stroke="#FFF" strokeWidth="2.4" fill="#0B0B0D" fillOpacity="0.25" />
      <circle cx="80" cy="72" r="2.5" fill="#FFF" />
      <circle cx="100" cy="72" r="2.5" fill="#FFF" />
      <path d="M84 84C86.5 87 93.5 87 96 84" stroke="#FFF" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

// ============================================================================
// MOTION HELPERS & THEME TOGGLE
// ============================================================================

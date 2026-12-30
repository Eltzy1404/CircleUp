'use client';

import React from 'react';

export function CircleUpLogo({ size = 24, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={`shrink-0 transition-transform duration-500 ease-out group-hover:rotate-90 ${className}`}
      aria-label="Logo CircleUp"
    >
      {[0, 60, 120].map((angle) => (
        <rect
          key={angle}
          x="13.2"
          y="3"
          width="5.6"
          height="26"
          rx="2.8"
          fill="currentColor"
          transform={`rotate(${angle} 16 16)`}
        />
      ))}
    </svg>
  );
}


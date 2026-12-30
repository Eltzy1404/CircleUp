'use client';

import React from 'react';
import { useState } from 'react';
import { CommunityMascot } from '@/components/ui/CommunityMascot';

export function BounceCardDeck({ cards, onCardClick }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const angles = [-11, -5.5, 0, 5.5, 11];
  const baseY = [40, 16, 0, 16, 40];
  const baseX = [-44, -22, 0, 22, 44];
  const zList = [10, 20, 30, 20, 10];

  return (
    <div className="relative w-full max-w-[1160px] mx-auto pt-4 md:pt-8">
      <div
        className="hidden md:flex items-end justify-center relative h-[320px] lg:h-[355px] px-4"
        onMouseLeave={() => setHoveredIdx(null)}
      >
        {cards.map((card, idx) => {
          const isHov = hoveredIdx === idx;
          let tx = baseX[idx];
          let ty = baseY[idx];
          let rot = angles[idx];
          let sc = idx === 2 ? 1.03 : 0.96;
          let zIndex = zList[idx];

          if (hoveredIdx !== null) {
            if (isHov) {
              rot = 0;
              ty = -18;
              sc = 1.06;
              zIndex = 40;
            } else {
              const dir = idx < hoveredIdx ? -1 : 1;
              tx = baseX[idx] + dir * (Math.abs(idx - hoveredIdx) === 1 ? 26 : 14);
              ty = baseY[idx] + 8;
              sc = 0.94;
            }
          }

          return (
            <div
              key={card.id}
              onMouseEnter={() => setHoveredIdx(idx)}
              onClick={() => onCardClick(card)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onCardClick(card);
                }
              }}
              className="absolute bottom-0 w-[224px] lg:w-[252px] h-[292px] lg:h-[322px] rounded-[28px] overflow-hidden cursor-pointer select-none shadow-[0_24px_55px_rgba(0,0,0,0.45)]"
              style={{
                background: card.gradient,
                left: `calc(50% + ${(idx - 2) * 162}px - 126px)`,
                zIndex,
                transform: `perspective(1000px) translateX(${tx}px) translateY(${ty}px) rotate(${rot}deg) scale(${sc})`,
                transition: 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/30" />
              <div className="relative z-10 p-5 flex flex-col gap-1">
                <h3 className="text-[19px] lg:text-[21px] font-bold tracking-tight text-white leading-tight">
                  {card.name}
                </h3>
                <p className="text-xs font-medium text-white/85">{card.subtitle}</p>
                <p className="font-mono text-[10px] text-white/75 pt-1">
                  {card.members.toLocaleString('id-ID')} anggota
                </p>
              </div>
              <div className="absolute inset-x-0 bottom-0 h-[66%] flex items-end justify-center px-3">
                <CommunityMascot type={card.mascot} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="md:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 pb-4 no-scrollbar">
        {cards.map((card) => (
          <div
            key={card.id}
            onClick={() => onCardClick(card)}
            className="snap-center shrink-0 w-[76vw] max-w-[280px] h-[278px] rounded-[26px] relative overflow-hidden shadow-[0_18px_36px_rgba(0,0,0,0.35)]"
            style={{ background: card.gradient }}
          >
            <div className="relative z-10 p-5 flex flex-col gap-1">
              <h3 className="text-lg font-bold text-white tracking-tight">{card.name}</h3>
              <p className="text-xs text-white/85">{card.subtitle}</p>
              <p className="font-mono text-[10px] text-white/75 pt-1">
                {card.members.toLocaleString('id-ID')} anggota
              </p>
            </div>
            <div className="absolute inset-x-0 bottom-0 h-[66%] flex items-end justify-center px-3">
              <CommunityMascot type={card.mascot} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


'use client';

import React from 'react';
import { Calendar, MessageSquare, LayoutDashboard, Compass, Rocket } from 'lucide-react';
import { useApp } from '@/context/CircleUpContext';

export function MobileBar() {
  const {
    activePage,
    setActivePage,
    projects,
    isSpaceView,
  } = useApp();
  return (
    <>
      {/* MOBILE BOTTOM BAR */}
      {!isSpaceView && (
        <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 h-16 cu-surface/95 backdrop-blur-xl border-t grid grid-cols-5 items-center px-1">
          {[
            { id: 'dashboard', label: 'Beranda', icon: LayoutDashboard },
            { id: 'discover', label: 'Jelajahi', icon: Compass },
            { id: 'space', label: 'Ruang', icon: MessageSquare },
            { id: 'events', label: 'Acara', icon: Calendar },
            { id: 'projects', label: 'Proyek', icon: Rocket },
          ].map((it) => {
            const Icon = it.icon;
            const active = activePage === it.id;
            return (
              <button
                key={it.id}
                type="button"
                onClick={() => setActivePage(it.id)}
                className={`flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                  active ? 'cu-accent-text font-bold' : 'cu-text-secondary'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-[10px] font-medium">{it.label}</span>
              </button>
            );
          })}
        </nav>
      )}

    </>
  );
}

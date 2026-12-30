'use client';

import React from 'react';
import { X, LogOut } from 'lucide-react';
import { getUserInitials } from '@/lib/utils';
import { CircleUpLogo } from '@/components/ui/CircleUpLogo';
import { useApp } from '@/context/CircleUpContext';

export function Drawer() {
  const {
    activePage,
    setActivePage,
    drawerOpen,
    setDrawerOpen,
    handleLogout,
    user,
    NAV_ITEMS,
  } = useApp();
  return (
    <>
      {/* SLIDE-OUT HAMBURGER DRAWER */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
        >
          <aside
            className="w-[290px] h-full cu-surface border-r flex flex-col animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b flex items-center justify-between">
              <div className="flex items-center gap-2.5 cu-text-primary">
                <CircleUpLogo size={24} />
                <span className="font-bold">CircleUp</span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Tutup drawer navigasi"
                className="cu-btn-ghost w-8 h-8 rounded-lg flex items-center justify-center cu-text-secondary cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 border-b flex items-center gap-3">
              <span className="cu-btn-accent w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                {getUserInitials(user.name)}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold cu-text-primary truncate">{user.name}</p>
                <p className="text-[11px] cu-text-secondary truncate">
                  {user.school || 'Anggota CircleUp'}
                </p>
              </div>
            </div>

            <nav className="flex-1 p-3 flex flex-col gap-1 overflow-y-auto">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActivePage(item.id);
                      setDrawerOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center gap-3 cursor-pointer transition-colors ${
                      active
                        ? 'cu-accent-badge font-bold'
                        : 'cu-text-secondary hover:cu-text-primary hover:cu-subtle'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate flex-1 text-left">{item.label}</span>
                    {item.pill && (
                      <span className="cu-btn-accent px-2 py-0.5 rounded-full font-mono text-[10px] font-bold">
                        {item.pill}
                      </span>
                    )}
                    {item.badge > 0 && (
                      <span className="cu-subtle px-2 py-0.5 rounded-full font-mono text-[10px] cu-text-primary">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="p-4 border-t">
              <button
                type="button"
                onClick={handleLogout}
                className="cu-btn-ghost w-full py-2.5 rounded-xl text-xs font-semibold hover:text-rose-500 flex items-center justify-center gap-2 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" /> Keluar
              </button>
            </div>
          </aside>
        </div>
      )}

    </>
  );
}

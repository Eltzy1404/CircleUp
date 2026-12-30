'use client';

import React from 'react';
import { Menu, ChevronDown, Bell } from 'lucide-react';
import { getUserInitials } from '@/lib/utils';
import { CircleUpLogo } from '@/components/ui/CircleUpLogo';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { useApp } from '@/context/CircleUpContext';

export function TopBar() {
  const {
    theme,
    toggleTheme,
    activePage,
    setActivePage,
    setDrawerOpen,
    notifOpen,
    setNotifOpen,
    profileMenuOpen,
    setProfileMenuOpen,
    updateAccount,
    handleLogout,
    user,
    notifications,
    unreadNotifs,
    NAV_ITEMS,
  } = useApp();
  return (
    <>
      {/* STICKY TOP BAR */}
      <header className="sticky top-0 z-40 h-16 cu-canvas/90 backdrop-blur-xl border-b">
        <div className="h-full px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Buka menu navigasi"
              className="cu-btn-ghost w-10 h-10 rounded-xl flex items-center justify-center cu-text-primary cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setActivePage('dashboard')}
              className="flex items-center gap-2 shrink-0 cu-text-primary cursor-pointer"
            >
              <CircleUpLogo size={22} />
              <span className="font-bold text-sm hidden sm:inline">CircleUp</span>
            </button>
            <span className="hidden md:inline cu-text-muted">/</span>
            <span className="text-xs sm:text-sm font-semibold cu-text-secondary truncate">
              {NAV_ITEMS.find((n) => n.id === activePage)?.label}
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((v) => !v);
                  setProfileMenuOpen(false);
                }}
                aria-label="Notifikasi"
                className="cu-btn-ghost relative w-10 h-10 rounded-full flex items-center justify-center cu-text-secondary hover:cu-text-primary cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                {unreadNotifs > 0 && (
                  <span className="cu-btn-accent absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full font-mono text-[10px] font-bold flex items-center justify-center">
                    {unreadNotifs}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl cu-card shadow-2xl p-4 z-50 flex flex-col gap-3 animate-fade-up">
                  <div className="flex items-center justify-between pb-2 border-b">
                    <p className="text-xs font-bold cu-text-primary">Notifikasi</p>
                    {unreadNotifs > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          updateAccount((p) => ({
                            ...p,
                            notifications: (p.notifications || []).map((n) => ({ ...n, unread: false })),
                          }))
                        }
                        className="text-[11px] font-semibold cu-accent-text cursor-pointer"
                      >
                        Tandai dibaca
                      </button>
                    )}
                  </div>
                  {notifications.length === 0 ? (
                    <p className="text-xs cu-text-muted py-4 text-center">Belum ada notifikasi baru.</p>
                  ) : (
                    <div className="flex flex-col gap-2 max-h-64 overflow-y-auto">
                      {notifications.map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => {
                            updateAccount((p) => ({
                              ...p,
                              notifications: (p.notifications || []).map((x) =>
                                x.id === n.id ? { ...x, unread: false } : x
                              ),
                            }));
                            setNotifOpen(false);
                            if (n.target) setActivePage(n.target);
                          }}
                          className={`w-full text-left p-3 rounded-xl text-xs cursor-pointer ${
                            n.unread ? 'cu-accent-badge' : 'cu-subtle hover:cu-elevated'
                          }`}
                        >
                          <p className="cu-text-primary">{n.text}</p>
                          <p className="font-mono text-[10px] cu-text-muted mt-1">{n.time}</p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* User Avatar Menu */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileMenuOpen((v) => !v);
                  setNotifOpen(false);
                }}
                className="cu-btn-ghost flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-full cursor-pointer"
              >
                <span className="cu-btn-accent w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold">
                  {getUserInitials(user.name)}
                </span>
                <ChevronDown className="w-3.5 h-3.5 cu-text-secondary" />
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl cu-card shadow-2xl p-2 z-50 flex flex-col gap-1 animate-fade-up">
                  <div className="px-3 py-2 border-b mb-1">
                    <p className="text-xs font-bold cu-text-primary truncate">{user.name}</p>
                    <p className="text-[11px] cu-text-muted truncate">{user.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      setActivePage('profile');
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs cu-text-primary hover:cu-subtle cursor-pointer"
                  >
                    Profil & Pengaturan
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                  >
                    Keluar
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

    </>
  );
}

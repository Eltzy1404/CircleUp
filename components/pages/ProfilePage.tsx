'use client';

import React from 'react';
import { Info } from 'lucide-react';
import { getUserInitials } from '@/lib/utils';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { useApp } from '@/context/CircleUpContext';

export function ProfilePage() {
  const {
    theme,
    toggleTheme,
    activePage,
    updateAccount,
    handleLogout,
    handleResetCurrentAccount,
    user,
    notes,
  } = useApp();
  return (
    <>
          {activePage === 'profile' && (
            <div className="max-w-2xl mx-auto w-full flex flex-col gap-6">
              <div className="p-6 sm:p-8 rounded-3xl cu-card flex flex-col gap-5 shadow-sm">
                <div className="flex items-center justify-between gap-4 pb-4 border-b">
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="cu-btn-accent w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold shrink-0">
                      {getUserInitials(user.name)}
                    </span>
                    <div className="min-w-0">
                      <h1 className="text-xl font-bold cu-text-primary truncate">{user.name}</h1>
                      <p className="text-xs cu-text-muted truncate">{user.email}</p>
                    </div>
                  </div>
                  <ThemeToggle theme={theme} onToggle={toggleTheme} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[11px] cu-text-secondary">Nama Tampilan</label>
                    <input
                      value={user.name}
                      onChange={(e) =>
                        updateAccount((p) => ({ ...p, profile: { ...p.profile, name: e.target.value } }))
                      }
                      className="cu-input px-4 py-2.5 rounded-xl text-sm"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[11px] cu-text-secondary">Asal Sekolah</label>
                    <input
                      value={user.school}
                      onChange={(e) =>
                        updateAccount((p) => ({
                          ...p,
                          profile: { ...p.profile, school: e.target.value },
                        }))
                      }
                      className="cu-input px-4 py-2.5 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[11px] cu-text-secondary">Bio Singkat</label>
                  <textarea
                    rows={2}
                    value={user.bio}
                    onChange={(e) =>
                      updateAccount((p) => ({ ...p, profile: { ...p.profile, bio: e.target.value } }))
                    }
                    className="cu-input px-4 py-2.5 rounded-xl text-sm resize-none"
                  />
                </div>

                <div className="flex flex-wrap gap-3 pt-3 border-t">
                  <button
                    type="button"
                    onClick={handleResetCurrentAccount}
                    className="px-5 py-2.5 rounded-full bg-rose-500/15 text-xs font-bold text-rose-500 cursor-pointer"
                  >
                    Reset Progres Akun Ini
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="cu-btn-ghost px-5 py-2.5 rounded-full text-xs font-bold cursor-pointer"
                  >
                    Keluar
                  </button>
                </div>
              </div>

              <div className="p-6 rounded-3xl cu-card flex flex-col gap-3 shadow-sm">
                <div className="flex items-center gap-2">
                  <Info className="w-4 h-4 cu-accent-text" />
                  <h2 className="font-bold text-sm cu-text-primary">
                    CircleUp MVP — Tim HiCore (IDN Boarding School)
                  </h2>
                </div>
                <p className="text-xs cu-text-secondary leading-relaxed">
                  Anggota Tim: <strong className="cu-text-primary">Elang Budi Yudhistira</strong>,{' '}
                  <strong className="cu-text-primary">Muhammad Zabran Assyafiq</strong>, dan{' '}
                  <strong className="cu-text-primary">M. Nafiel Bahirimalik Wandani</strong>.
                </p>
                <p className="text-xs cu-text-secondary leading-relaxed">
                  Seluruh progres (komunitas, RSVP, proyek, pesan channel, papan tugas, dan sticky notes) tersimpan secara lokal di browser (`localStorage`) per akun.
                </p>
              </div>
            </div>
          )}
    </>
  );
}

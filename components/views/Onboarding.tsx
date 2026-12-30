'use client';

import React from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { CircleUpLogo } from '@/components/ui/CircleUpLogo';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { ONBOARDING_INTERESTS, ONBOARDING_GOALS } from '@/data/onboarding';
import { useApp } from '@/context/CircleUpContext';
import { Toast } from '@/components/Toast';

export function Onboarding() {
  const {
    theme,
    toggleTheme,
    obStep,
    setObStep,
    obDraft,
    setObDraft,
    handleCompleteOnboarding,
    handleLogout,
  } = useApp();
    return (
      <div className="min-h-screen cu-canvas flex flex-col justify-center px-5 py-10">
        
        <div className="max-w-2xl w-full mx-auto flex flex-col gap-6 animate-fade-up">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 cu-text-primary">
              <CircleUpLogo size={24} />
              <span className="font-bold text-lg">CircleUp Onboarding</span>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle theme={theme} onToggle={toggleTheme} />
              <button
                type="button"
                onClick={handleLogout}
                className="cu-btn-ghost px-3.5 py-2 rounded-full text-xs font-semibold cu-text-secondary hover:cu-text-primary cursor-pointer"
              >
                Keluar
              </button>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3">
            {['1. Profil', '2. Minat', '3. Tujuan', '4. Selesai'].map((lbl, i) => (
              <div key={lbl} className="flex flex-col gap-1.5">
                <div
                  className={`h-2 rounded-full transition-colors ${
                    obStep >= i + 1 ? 'bg-[var(--accent)]' : 'bg-[var(--bg-elevated)]'
                  }`}
                />
                <p
                  className={`font-mono text-[10px] font-semibold truncate ${
                    obStep === i + 1 ? 'cu-accent-text' : 'cu-text-muted'
                  }`}
                >
                  {lbl}
                </p>
              </div>
            ))}
          </div>

          <div className="p-6 sm:p-8 rounded-3xl cu-card shadow-sm flex flex-col gap-6">
            {obStep === 1 && (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <h2 className="text-2xl font-bold cu-text-primary">Lengkapi Profilmu</h2>
                  <p className="text-sm cu-text-secondary">
                    Identitas ini digunakan saat bergabung ke komunitas, RSVP acara, dan berkolaborasi di proyek.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[11px] cu-text-secondary">Nama Lengkap</label>
                    <input
                      value={obDraft.name}
                      onChange={(e) => setObDraft((p) => ({ ...p, name: e.target.value }))}
                      placeholder="Contoh: Raka Pratama"
                      className="cu-input w-full px-4 py-2.5 rounded-xl text-sm"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[11px] cu-text-secondary">Asal Sekolah</label>
                    <input
                      value={obDraft.school}
                      onChange={(e) => setObDraft((p) => ({ ...p, school: e.target.value }))}
                      placeholder="Contoh: SMA Negeri 1 Bogor"
                      className="cu-input w-full px-4 py-2.5 rounded-xl text-sm"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[11px] cu-text-secondary">Kota / Kelas</label>
                    <input
                      value={obDraft.city}
                      onChange={(e) => setObDraft((p) => ({ ...p, city: e.target.value }))}
                      placeholder="Contoh: Bogor · Kelas 11"
                      className="cu-input w-full px-4 py-2.5 rounded-xl text-sm"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[11px] cu-text-secondary">Bio Singkat</label>
                    <input
                      value={obDraft.bio}
                      onChange={(e) => setObDraft((p) => ({ ...p, bio: e.target.value }))}
                      placeholder="Minat utama atau hal yang ingin dipelajari..."
                      className="cu-input w-full px-4 py-2.5 rounded-xl text-sm"
                    />
                  </div>
                </div>
              </div>
            )}

            {obStep === 2 && (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <h2 className="text-2xl font-bold cu-text-primary">Pilih Minat</h2>
                  <p className="text-sm cu-text-secondary">
                    Pilih bidang yang paling ingin kamu eksplorasi di CircleUp.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {ONBOARDING_INTERESTS.map((item) => {
                    const active = obDraft.interests.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() =>
                          setObDraft((p) => ({
                            ...p,
                            interests: active
                              ? p.interests.filter((x) => x !== item)
                              : [...p.interests, item],
                          }))
                        }
                        className={`px-4 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                          active ? 'cu-btn-accent font-bold' : 'cu-subtle cu-text-primary hover:cu-elevated'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {obStep === 3 && (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <h2 className="text-2xl font-bold cu-text-primary">Pilih Tujuan</h2>
                  <p className="text-sm cu-text-secondary">
                    Bantu sesuaikan pengalaman komunitas yang paling relevan untukmu.
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  {ONBOARDING_GOALS.map((g) => {
                    const active = obDraft.goals.includes(g.id);
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() =>
                          setObDraft((p) => ({
                            ...p,
                            goals: active ? p.goals.filter((x) => x !== g.id) : [...p.goals, g.id],
                          }))
                        }
                        className={`w-full p-4 rounded-2xl text-left flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                          active ? 'cu-accent-badge' : 'cu-subtle hover:cu-elevated'
                        }`}
                      >
                        <div className="flex flex-col gap-0.5">
                          <span className="font-bold text-sm cu-text-primary">{g.id}</span>
                          <span className="text-xs cu-text-secondary">{g.desc}</span>
                        </div>
                        {active && <CheckCircle2 className="w-5 h-5 cu-accent-text shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {obStep === 4 && (
              <div className="flex flex-col items-center text-center gap-5 py-2">
                <div className="w-16 h-16 rounded-full cu-accent-badge flex items-center justify-center">
                  <Sparkles className="w-8 h-8" />
                </div>
                <div className="flex flex-col gap-2 max-w-md">
                  <h2 className="text-2xl font-bold cu-text-primary">Siap Memulai di CircleUp!</h2>
                  <p className="text-sm cu-text-secondary leading-relaxed">
                    Karena ini akun baru, workspace pribadimu dimulai dari kondisi kosong (0 komunitas aktif, 0 RSVP, 0 grup tim). Kamu bisa mulai menjelajah komunitas, ikut Match Quiz, atau membuat proyek baru.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCompleteOnboarding}
                  className="cu-btn-accent w-full sm:w-auto px-8 py-3 rounded-full text-sm font-bold cursor-pointer shadow-sm"
                >
                  Masuk ke Dashboard →
                </button>
              </div>
            )}

            {obStep < 4 && (
              <div className="flex items-center justify-between pt-4 border-t">
                <button
                  type="button"
                  disabled={obStep === 1}
                  onClick={() => setObStep((s) => s - 1)}
                  className="px-4 py-2 text-xs font-semibold cu-text-secondary disabled:opacity-30 cursor-pointer"
                >
                  ← Kembali
                </button>
                <button
                  type="button"
                  onClick={() => setObStep((s) => s + 1)}
                  className="cu-btn-accent px-6 py-2.5 rounded-full text-xs font-bold cursor-pointer"
                >
                  Lanjut →
                </button>
              </div>
            )}
          </div>
        </div>
        <Toast />
      </div>
    );
}

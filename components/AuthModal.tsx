'use client';

import { signIn } from 'next-auth/react';
import React from 'react';
import { X, AlertCircle } from 'lucide-react';
import { CircleUpLogo } from '@/components/ui/CircleUpLogo';
import { GoogleIcon } from '@/components/ui/GoogleIcon';
import { useApp } from '@/context/CircleUpContext';

export function AuthModal() {
  const {
    authModalOpen,
    setAuthModalOpen,
  } = useApp();
  return <>{ authModalOpen && (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={() => setAuthModalOpen(false)}
    >
      <div
        className="w-full max-w-md p-6 sm:p-8 rounded-3xl cu-card shadow-2xl flex flex-col gap-5 animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 cu-text-primary">
            <CircleUpLogo size={24} />
            <span className="font-bold text-lg">CircleUp</span>
          </div>
          <button
            type="button"
            onClick={() => setAuthModalOpen(false)}
            aria-label="Tutup modal masuk"
            className="cu-btn-ghost w-9 h-9 rounded-full flex items-center justify-center cu-text-secondary hover:cu-text-primary cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-col gap-1.5">
          <h2 className="text-2xl font-bold cu-text-primary tracking-tight">Masuk ke CircleUp</h2>
          <p className="text-sm cu-text-secondary leading-relaxed">
            Gunakan akun Google untuk mulai menemukan komunitas dan berkolaborasi.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => signIn('google')}
            className="w-full p-4 rounded-2xl cu-btn-accent text-sm font-bold flex items-center justify-center gap-3 cursor-pointer"
          >
            <GoogleIcon size={18} /> Masuk dengan Google
          </button>
        </div>

        <div className="pt-3 border-t flex items-center gap-2 text-xs cu-text-muted">
          <AlertCircle className="w-4 h-4 cu-accent-text shrink-0" />
          <span>Data aplikasimu tersimpan di browser ini.</span>
        </div>
      </div>
    </div>
  )}</>;
}
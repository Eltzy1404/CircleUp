'use client';

import React from 'react';
import { Check } from 'lucide-react';
import { useApp } from '@/context/CircleUpContext';

export function Toast() {
  const {
    toast,
  } = useApp();
  return <>{ toast && (
    <div className="fixed bottom-20 md:bottom-6 right-5 z-[100] px-4 py-3 rounded-xl cu-card shadow-2xl text-xs font-medium cu-text-primary flex items-center gap-2.5 animate-fade-up">
      <Check className="w-4 h-4 cu-accent-text shrink-0" />
      <span>{toast.msg}</span>
    </div>
  )}</>;
}

'use client';

import React, { createContext, useContext } from 'react';
import { useCircleUp } from '@/hooks/useCircleUp';

const Ctx = createContext<any>(null);

export function CircleUpProvider({ children }: { children: React.ReactNode }) {
  const value = useCircleUp();
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useApp = () => useContext(Ctx);

'use client';

import React from 'react';
import { useApp } from '@/context/CircleUpContext';
import { LandingPage } from '@/components/views/LandingPage';
import { Onboarding } from '@/components/views/Onboarding';
import { Workspace } from '@/components/views/Workspace';

export function CircleUpScreen() {
  const {
    account,
  } = useApp();
  if (!account) return <LandingPage />;
  if (!account.onboardingCompleted) return <Onboarding />;
  return <Workspace />;
}

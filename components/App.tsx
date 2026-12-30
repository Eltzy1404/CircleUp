'use client';

import React, { useEffect } from 'react';
import { SessionProvider, useSession } from 'next-auth/react';
import { CircleUpProvider, useApp } from '@/context/CircleUpContext';
import { CircleUpScreen } from '@/components/CircleUpScreen';

function GoogleSync() {
  const { data } = useSession();
  const { handleGoogleUser } = useApp();
  const email = data?.user?.email;

  useEffect(() => {
    if (email) handleGoogleUser(data.user);
  }, [email]);

  return null;
}

export default function App() {
  return (
    <SessionProvider>
      <CircleUpProvider>
        <GoogleSync />
        <CircleUpScreen />
      </CircleUpProvider>
    </SessionProvider>
  );
}

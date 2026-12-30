'use client';

import dynamic from 'next/dynamic';

// Data ada di localStorage, jadi aplikasi hanya dirender di browser.
const App = dynamic(() => import('@/components/App'), { ssr: false });

export default function Page() {
  return <App />;
}

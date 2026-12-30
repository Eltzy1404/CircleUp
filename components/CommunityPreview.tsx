import React from 'react';
import { infoMessages } from '@/data/info';

export function CommunityPreview({ comm }: { comm: any }) {
  const info = [
    ...infoMessages(comm, { id: 'pengumuman' }).slice(0, 2),
    ...infoMessages(comm, { id: 'jadwal' }).slice(0, 1),
  ];
  return (
    <div className="flex flex-col gap-2 text-xs cu-text-secondary">
      <p className="font-bold cu-text-primary">Isi komunitas</p>
      <p>{(comm.channels || []).join('  ·  ')}</p>
      {info.map((m, i) => (
        <p key={i} className="p-3 rounded-xl cu-subtle leading-relaxed">{m.text}</p>
      ))}
    </div>
  );
}

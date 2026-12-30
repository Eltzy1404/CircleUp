'use client';

import React from 'react';
import { CommunityMascot } from '@/components/ui/CommunityMascot';
import { COMMUNITIES } from '@/data/communities';
import { useApp } from '@/context/CircleUpContext';

export function MyCommunitiesPage() {
  const {
    activePage,
    setActivePage,
    setSpaceCommId,
    ensureCommunityChannels,
    approveMembershipDemo,
    rejectMembershipDemo,
    memberships,
    approvedCommIds,
    pendingCommIds,
  } = useApp();
  return (
    <>
          {activePage === 'my-communities' && (
            <div className="flex flex-col gap-6">
              <h1 className="text-2xl sm:text-3xl font-bold cu-text-primary">Komunitas Saya</h1>

              {approvedCommIds.length === 0 ? (
                <div className="p-8 rounded-3xl cu-card flex flex-col items-start gap-4 shadow-sm">
                  <h2 className="text-lg font-bold cu-text-primary">Belum ada komunitas yang diikuti</h2>
                  <p className="text-sm cu-text-secondary max-w-lg leading-relaxed">
                    Jelajahi katalog komunitas untuk langsung bergabung atau ikuti Match Quiz untuk mendapat rekomendasi komunitas yang paling pas.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setActivePage('discover')}
                      className="cu-btn-accent px-5 py-2.5 rounded-full text-xs font-bold cursor-pointer"
                    >
                      Jelajahi Komunitas
                    </button>
                    <button
                      type="button"
                      onClick={() => setActivePage('quiz')}
                      className="cu-btn-ghost px-5 py-2.5 rounded-full text-xs font-semibold cursor-pointer"
                    >
                      Mulai Match Quiz
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {COMMUNITIES.filter((c) => approvedCommIds.includes(c.id)).map((c) => (
                    <div key={c.id} className="p-6 rounded-3xl cu-card flex flex-col gap-4 shadow-sm">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-12 h-12 rounded-xl overflow-hidden shrink-0"
                          style={{ background: c.gradient }}
                        >
                          <CommunityMascot type={c.mascot} compact />
                        </div>
                        <div>
                          <h3 className="font-bold cu-text-primary">{c.name}</h3>
                          <p className="text-xs cu-text-secondary">{c.schedule}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          ensureCommunityChannels(c.id);
                          setSpaceCommId(c.id);
                          setActivePage('space');
                        }}
                        className="cu-btn-accent w-full py-2.5 rounded-full text-xs font-bold cursor-pointer"
                      >
                        Buka Ruang Komunitas →
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {pendingCommIds.length > 0 && (
                <div className="flex flex-col gap-3 pt-4">
                  <h2 className="text-lg font-bold cu-text-primary">Menunggu Review</h2>
                  {pendingCommIds.map((cid) => {
                    const comm = COMMUNITIES.find((x) => x.id === cid);
                    if (!comm) return null;
                    return (
                      <div
                        key={cid}
                        className="p-5 rounded-2xl cu-card flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
                      >
                        <div>
                          <h3 className="font-bold cu-text-primary">{comm.name}</h3>
                          <p className="text-xs cu-text-secondary">{memberships[cid]?.reason}</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => approveMembershipDemo(cid)}
                            className="cu-btn-accent px-4 py-2 rounded-full text-xs font-bold cursor-pointer"
                          >
                            Simulasikan Disetujui
                          </button>
                          <button
                            type="button"
                            onClick={() => rejectMembershipDemo(cid)}
                            className="px-4 py-2 rounded-full bg-rose-500/15 text-rose-500 text-xs font-bold cursor-pointer"
                          >
                            Tolak (Demo)
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
    </>
  );
}

'use client';

import React from 'react';
import { Search } from 'lucide-react';
import { CommunityMascot } from '@/components/ui/CommunityMascot';
import { COMMUNITIES } from '@/data/communities';
import { useApp } from '@/context/CircleUpContext';

export function DiscoverPage() {
  const {
    activePage,
    discoverQuery,
    setDiscoverQuery,
    discoverCat,
    setDiscoverCat,
    setDetailComm,
    memberships,
  } = useApp();
  return (
    <>
          {activePage === 'discover' && (
            <div className="flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold cu-text-primary">Jelajahi Komunitas</h1>
                  <p className="text-sm cu-text-secondary mt-1">
                    Cari komunitas berdasarkan nama, topik, atau kategori minat.
                  </p>
                </div>
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 cu-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    value={discoverQuery}
                    onChange={(e) => setDiscoverQuery(e.target.value)}
                    placeholder="Cari komunitas..."
                    className="cu-input w-full pl-10 pr-4 py-2.5 rounded-full text-xs"
                  />
                </div>
              </div>

              <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
                {[
                  'Semua',
                  'UI/UX & Desain',
                  'Teknologi & Web',
                  'Media Kreatif',
                  'Bahasa & Budaya',
                  'Sosial & Lingkungan',
                  'Data & AI',
                ].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setDiscoverCat(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold shrink-0 cursor-pointer ${
                      discoverCat === cat ? 'cu-btn-accent font-bold' : 'cu-card cu-text-secondary hover:cu-text-primary'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {COMMUNITIES.filter(
                  (c) =>
                    (discoverCat === 'Semua' || c.category === discoverCat) &&
                    (c.name.toLowerCase().includes(discoverQuery.toLowerCase()) ||
                      c.description.toLowerCase().includes(discoverQuery.toLowerCase()) ||
                      c.tags.some((t) => t.toLowerCase().includes(discoverQuery.toLowerCase())))
                ).map((c) => {
                  const st = memberships[c.id]?.status || 'none';
                  return (
                    <div
                      key={c.id}
                      className="p-6 rounded-3xl cu-card flex flex-col gap-4 shadow-sm"
                    >
                      <div className="flex justify-between items-start gap-2">
                        <div
                          className="w-12 h-12 rounded-xl overflow-hidden shrink-0"
                          style={{ background: c.gradient }}
                        >
                          <CommunityMascot type={c.mascot} compact />
                        </div>
                        <span className="font-mono text-[10px] px-3 py-1 rounded-full cu-subtle cu-text-secondary">
                          {st === 'approved'
                            ? 'Bergabung'
                            : st === 'pending'
                            ? 'Menunggu'
                            : 'Terbuka'}
                        </span>
                      </div>
                      <div className="flex flex-col gap-1 flex-1">
                        <h3 className="font-bold text-lg cu-text-primary">{c.name}</h3>
                        <p className="text-xs cu-text-muted">{c.category} · {c.schedule}</p>
                        <p className="text-sm cu-text-secondary leading-relaxed pt-1.5">
                          {c.description}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setDetailComm(c)}
                        className="cu-btn-accent w-full py-2.5 rounded-full text-xs font-bold cursor-pointer"
                      >
                        {st === 'approved' ? 'Buka Ruang Komunitas' : 'Lihat Detail & Gabung'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
    </>
  );
}

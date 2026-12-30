'use client';

import React from 'react';
import { CommunityMascot } from '@/components/ui/CommunityMascot';
import { COMMUNITIES } from '@/data/communities';
import { PUBLIC_EVENTS } from '@/data/events';
import { useApp } from '@/context/CircleUpContext';

export function DashboardPage() {
  const {
    account,
    activePage,
    setActivePage,
    setDetailComm,
    setDetailEvent,
    setProjectTab,
    setSpaceCommId,
    setChannelId,
    setRoomTab,
    toggleRsvp,
    unlockTeamGroupChat,
    user,
    rsvps,
    projects,
    quizResult,
    approvedCommIds,
    myProjects,
    pendingOwnerApps,
    rsvpCount,
  } = useApp();
  return (
    <>
          {activePage === 'dashboard' && (
            <>
              <div className="p-6 sm:p-8 lg:p-10 rounded-3xl cu-card flex flex-col gap-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {(user.interests || []).slice(0, 4).map((it) => (
                      <span
                        key={it}
                        className="cu-accent-badge px-3 py-1 rounded-full font-mono text-xs font-semibold"
                      >
                        {it}
                      </span>
                    ))}
                  </div>
                  <span className="cu-subtle px-3 py-1 rounded-full font-mono text-[10px] cu-text-secondary">
                    {account.isReturningDemo ? 'Akun Lama · Elang' : 'Akun Baru'}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight cu-text-primary">
                    Halo, {user.name.split(' ')[0]} 👋
                  </h1>
                  <p className="text-base cu-text-secondary leading-relaxed max-w-2xl">
                    {approvedCommIds.length === 0
                      ? 'Workspace barumu mulai dari 0. Jelajahi komunitas, kerjakan Match Quiz, RSVP seminar & meet up, atau buat proyek pertamamu.'
                      : 'Ringkasan aktivitas komunitas, ruang diskusi, RSVP acara, dan proyek kolaborasimu di CircleUp.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setActivePage('quiz')}
                    className="cu-btn-ghost px-5 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
                  >
                    Mulai Match Quiz
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePage('space')}
                    className="cu-btn-accent px-5 py-2.5 rounded-full text-sm font-bold cursor-pointer"
                  >
                    Buka Ruang Diskusi
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePage('events')}
                    className="cu-btn-ghost px-5 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
                  >
                    Cari Acara & RSVP
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProjectTab('buat');
                      setActivePage('projects');
                    }}
                    className="cu-btn-ghost px-5 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
                  >
                    Buat Proyek
                  </button>
                </div>
              </div>

              {/* 4 Stat Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {[
                  { label: 'Komunitas Aktif', value: approvedCommIds.length, accent: true },
                  { label: 'Grup Chat Tim', value: myProjects.length, accent: false },
                  { label: 'Pendaftar Proyekku', value: pendingOwnerApps, accent: true },
                  { label: 'RSVP Mendatang', value: rsvpCount, accent: false },
                ].map((k) => (
                  <div
                    key={k.label}
                    className="p-6 rounded-2xl cu-card flex flex-col justify-between gap-4 min-h-[120px] shadow-sm"
                  >
                    <p className="text-sm cu-text-secondary">{k.label}</p>
                    <p
                      className={`font-mono text-3xl sm:text-4xl font-bold ${
                        k.accent ? 'cu-accent-text' : 'cu-text-primary'
                      }`}
                    >
                      {k.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* 3-Column Bottom Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Panel 1: Rekomendasi Komunitas */}
                <div className="p-6 rounded-2xl cu-card flex flex-col gap-5 shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-bold text-base cu-text-primary">Rekomendasi Komunitas</h2>
                    <button
                      type="button"
                      onClick={() => setActivePage('discover')}
                      className="text-xs font-bold cu-accent-text cursor-pointer"
                    >
                      Semua
                    </button>
                  </div>
                  <div className="flex flex-col gap-3">
                    {(quizResult || COMMUNITIES).slice(0, 3).map((c) => (
                      <div
                        key={c.id}
                        className="p-4 rounded-xl cu-subtle flex items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className="w-10 h-10 rounded-xl overflow-hidden shrink-0"
                            style={{ background: c.gradient }}
                          >
                            <CommunityMascot type={c.mascot} compact />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold cu-text-primary truncate">{c.name}</p>
                            <p className="text-xs cu-text-secondary truncate">
                              {c.matchPct ? `${c.matchPct}% Cocok` : c.category}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setDetailComm(c)}
                          className="text-xs font-bold cu-accent-text shrink-0 cursor-pointer"
                        >
                          Detail
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Panel 2: Seminar & Meet Up Terdekat */}
                <div className="p-6 rounded-2xl cu-card flex flex-col gap-5 shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-bold text-base cu-text-primary">Seminar & Meet Up Terdekat</h2>
                    <button
                      type="button"
                      onClick={() => setActivePage('events')}
                      className="text-xs font-bold cu-accent-text cursor-pointer"
                    >
                      Semua
                    </button>
                  </div>
                  <div className="flex flex-col gap-3.5">
                    {PUBLIC_EVENTS.slice(0, 2).map((ev) => (
                      <div
                        key={ev.id}
                        className="p-4 sm:p-5 rounded-xl cu-subtle flex flex-col gap-3"
                      >
                        <p className="font-mono text-[11px] font-semibold cu-accent-text">
                          {ev.dateLabel} · {ev.category}
                        </p>
                        <h3 className="font-bold text-sm cu-text-primary leading-snug">{ev.title}</h3>
                        <div className="flex flex-wrap gap-2.5 pt-1">
                          <button
                            type="button"
                            onClick={() => toggleRsvp(ev.id)}
                            className={`px-4 py-2 rounded-full text-xs font-bold cursor-pointer ${
                              rsvps[ev.id] ? 'cu-accent-badge' : 'cu-btn-accent'
                            }`}
                          >
                            {rsvps[ev.id] ? 'Terdaftar ✓' : 'RSVP'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setDetailEvent(ev)}
                            className="cu-btn-ghost px-4 py-2 rounded-full text-xs font-semibold cursor-pointer"
                          >
                            Detail
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Panel 3: Pintasan Ruang Tim Aktif (Empty State for New User) */}
                <div className="p-6 rounded-2xl cu-card flex flex-col gap-5 shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-bold text-base cu-text-primary">Pintasan Ruang Tim Aktif</h2>
                    <button
                      type="button"
                      onClick={() => {
                        setProjectTab('saya');
                        setActivePage('projects');
                      }}
                      className="text-xs font-bold cu-accent-text cursor-pointer"
                    >
                      Kelola
                    </button>
                  </div>

                  {myProjects.length === 0 ? (
                    <div className="p-5 rounded-xl cu-subtle flex flex-col items-start gap-3">
                      <p className="text-sm font-semibold cu-text-primary">
                        Belum ada grup chat tim aktif
                      </p>
                      <p className="text-xs cu-text-secondary leading-relaxed">
                        Gabung ke proyek terbuka atau buat proyek baru untuk membuka grup chat tim privat.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setProjectTab('buat');
                          setActivePage('projects');
                        }}
                        className="cu-btn-accent px-4 py-2 rounded-full text-xs font-bold cursor-pointer"
                      >
                        Buat Proyek Pertama
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      {myProjects.map((p) => (
                        <div
                          key={p.id}
                          className="p-4 rounded-xl cu-subtle flex items-center justify-between gap-4"
                        >
                          <div className="min-w-0">
                            <p className="font-bold text-sm cu-text-primary truncate">{p.title}</p>
                            <p className="font-mono text-[11px] cu-text-muted truncate">
                              #{p.teamChannelName}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              unlockTeamGroupChat(p, user.name);
                              setSpaceCommId(p.communityId);
                              setChannelId(p.teamChannelId);
                              setRoomTab('diskusi');
                              setActivePage('space');
                            }}
                            className="cu-btn-accent px-4 py-2 rounded-full text-xs font-bold shrink-0 cursor-pointer"
                          >
                            Chat
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
    </>
  );
}

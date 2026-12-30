'use client';

import React from 'react';
import { Search, Clock, MapPin } from 'lucide-react';
import { PUBLIC_EVENTS } from '@/data/events';
import { useApp } from '@/context/CircleUpContext';

export function EventsPage() {
  const {
    activePage,
    eventFilter,
    setEventFilter,
    eventQuery,
    setEventQuery,
    setDetailEvent,
    toggleRsvp,
    rsvps,
  } = useApp();
  return (
    <>
          {activePage === 'events' && (
            <div className="flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold cu-text-primary">
                    Seminar, Meet Up & RSVP
                  </h1>
                  <p className="text-sm cu-text-secondary mt-1">
                    Setiap acara memuat judul, deskripsi, materi bahasan, lokasi & waktu, serta RSVP.
                  </p>
                </div>
                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 cu-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    value={eventQuery}
                    onChange={(e) => setEventQuery(e.target.value)}
                    placeholder="Cari acara..."
                    className="cu-input w-full pl-10 pr-4 py-2.5 rounded-full text-xs"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {['Semua', 'Seminar', 'Meet Up', 'Workshop', 'Sudah RSVP'].map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setEventFilter(f)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold cursor-pointer ${
                      eventFilter === f ? 'cu-btn-accent font-bold' : 'cu-card cu-text-secondary hover:cu-text-primary'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {PUBLIC_EVENTS.filter(
                  (ev) =>
                    (eventFilter === 'Semua' ||
                      (eventFilter === 'Sudah RSVP' ? Boolean(rsvps[ev.id]) : ev.category === eventFilter)) &&
                    ev.title.toLowerCase().includes(eventQuery.toLowerCase())
                ).map((ev) => {
                  const reg = Boolean(rsvps[ev.id]);
                  return (
                    <div
                      key={ev.id}
                      className="p-6 rounded-3xl cu-card flex flex-col justify-between gap-5 shadow-sm"
                    >
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="cu-accent-badge px-3 py-1 rounded-full font-mono text-[10px] font-bold">
                            {ev.category} · {ev.mode}
                          </span>
                          <span className="font-mono text-xs cu-text-muted">{ev.dateLabel}</span>
                        </div>
                        <div>
                          <p className="font-mono text-[10px] uppercase cu-text-muted">Judul Acara</p>
                          <h3 className="text-xl font-bold cu-text-primary">{ev.title}</h3>
                        </div>
                        <div>
                          <p className="font-mono text-[10px] uppercase cu-text-muted">Deskripsi Acara</p>
                          <p className="text-sm cu-text-secondary leading-relaxed">{ev.description}</p>
                        </div>
                        <div className="p-4 rounded-2xl cu-subtle">
                          <p className="font-mono text-[10px] font-bold cu-accent-text uppercase mb-1.5">
                            Apa Saja yang Dibahas
                          </p>
                          <ul className="flex flex-col gap-1 text-xs cu-text-primary">
                            {ev.topics.map((t, i) => (
                              <li key={i}>• {t}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="text-xs flex flex-col gap-1 cu-text-primary">
                          <p className="font-mono text-[10px] uppercase cu-text-muted">Lokasi & Waktu</p>
                          <div className="flex items-start gap-2">
                            <MapPin className="w-4 h-4 cu-accent-text shrink-0 mt-0.5" />
                            <span>{ev.location}</span>
                          </div>
                          <div className="flex items-center gap-2 font-mono cu-text-secondary">
                            <Clock className="w-3.5 h-3.5 cu-accent-text" />
                            <span>
                              {ev.dateLabel} · {ev.timeLabel}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="pt-3 border-t flex gap-3">
                        <button
                          type="button"
                          onClick={() => toggleRsvp(ev.id)}
                          className={`flex-1 py-2.5 rounded-full text-xs font-bold cursor-pointer ${
                            reg ? 'cu-accent-badge' : 'cu-btn-accent'
                          }`}
                        >
                          {reg ? 'Batalkan RSVP' : 'Konfirmasi Hadir (RSVP)'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setDetailEvent(ev)}
                          className="cu-btn-ghost px-5 py-2.5 rounded-full text-xs font-semibold cursor-pointer"
                        >
                          Detail
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
    </>
  );
}

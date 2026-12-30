'use client';

import { CommunityPreview } from '@/components/CommunityPreview';
import React from 'react';
import { ArrowRight, X, Menu, Calendar, MessageSquare, Sparkles, Rocket, Lock, Layers } from 'lucide-react';
import { CircleUpLogo } from '@/components/ui/CircleUpLogo';
import { GoogleIcon } from '@/components/ui/GoogleIcon';
import { CommunityMascot } from '@/components/ui/CommunityMascot';
import { BlurReveal } from '@/components/ui/BlurReveal';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { BounceCardDeck } from '@/components/ui/BounceCardDeck';
import { COMMUNITIES } from '@/data/communities';
import { useApp } from '@/context/CircleUpContext';
import { AuthModal } from '@/components/AuthModal';
import { Toast } from '@/components/Toast';

export function LandingPage() {
  const {
    theme,
    toggleTheme,
    setAuthModalOpen,
    scrolled,
    guestMenuOpen,
    setGuestMenuOpen,
    guestCat,
    setGuestCat,
    guestPreviewComm,
    setGuestPreviewComm,
    notes,
  } = useApp();
    const heroCards = [COMMUNITIES[0], COMMUNITIES[3], COMMUNITIES[2], COMMUNITIES[1], COMMUNITIES[4]];
    const filteredGuestComms = COMMUNITIES.filter(
      (c) => guestCat === 'Semua' || c.category === guestCat
    ).slice(0, 6);

    return (
      <div className="min-h-screen cu-canvas overflow-x-hidden">
        

        {/* Floating Pill Navbar */}
        <header
          className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
            scrolled ? 'py-3 cu-canvas/90 backdrop-blur-xl border-b' : 'py-5'
          }`}
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2.5 group cu-text-primary cursor-pointer"
            >
              <CircleUpLogo size={26} />
              <span className="font-bold tracking-tight">CircleUp</span>
            </button>

            <nav className="hidden md:flex items-center gap-1 cu-surface/90 rounded-full px-2 py-1.5 backdrop-blur-md shadow-sm">
              {[
                { id: 'tentang', label: 'Tentang' },
                { id: 'fitur', label: 'Fitur' },
                { id: 'komunitas', label: 'Komunitas' },
                { id: 'alur', label: 'Alur' },
              ].map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-4 py-1.5 rounded-full text-xs font-medium cu-text-secondary hover:cu-text-primary hover:cu-subtle transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <ThemeToggle theme={theme} onToggle={toggleTheme} />
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="text-xs font-semibold cu-text-secondary hover:cu-text-primary px-3 py-2 cursor-pointer"
              >
                Masuk
              </button>
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="cu-btn-accent px-5 py-2.5 rounded-full text-xs font-bold cursor-pointer shadow-sm"
              >
                Mulai
              </button>
            </div>

            <div className="flex md:hidden items-center gap-2">
              <ThemeToggle theme={theme} onToggle={toggleTheme} />
              <button
                type="button"
                onClick={() => setGuestMenuOpen((v) => !v)}
                aria-label="Buka menu navigasi"
                className="cu-btn-ghost w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
              >
                {guestMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {guestMenuOpen && (
            <div className="md:hidden mx-5 mt-3 p-4 rounded-2xl cu-card shadow-xl flex flex-col gap-2 animate-fade-up">
              {['tentang', 'fitur', 'komunitas', 'alur'].map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setGuestMenuOpen(false);
                    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full text-left px-4 py-2.5 rounded-xl text-sm capitalize cu-text-secondary hover:cu-subtle"
                >
                  {id}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setGuestMenuOpen(false);
                  setAuthModalOpen(true);
                }}
                className="cu-btn-accent w-full py-2.5 rounded-full text-xs font-bold mt-1 cursor-pointer"
              >
                Mulai Sekarang
              </button>
            </div>
          )}
        </header>

        <main>
          {/* HERO SECTION WITH CTAs BELOW DESCRIPTION + 5 COMMUNITY CARDS */}
          <section className="relative pt-32 md:pt-36 overflow-hidden">
            <div className="relative z-20 max-w-4xl mx-auto px-5 sm:px-8 text-center flex flex-col items-center gap-6">
              <BlurReveal delay={40}>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full cu-accent-badge">
                  <span className="w-2 h-2 rounded-full bg-current" />
                  <span className="font-mono text-[11px] font-semibold">
                    IDN International Festival 2026 • Tim HiCore • Discover. Connect. Collaborate.
                  </span>
                </div>
              </BlurReveal>

              <h1 className="text-[clamp(2.35rem,5.8vw,4.5rem)] font-extrabold tracking-[-0.03em] leading-[1.06] cu-text-primary">
                <span className="block">
                  <BlurReveal delay={100}>Temukan Komunitasmu,</BlurReveal>
                </span>
                <span className="block mt-1">
                  <BlurReveal delay={180}>
                    <span className="font-script text-[1.28em] font-normal pr-1 cu-accent-text leading-none">
                      B
                    </span>
                  </BlurReveal>
                  <BlurReveal delay={240}>angun Karya Bersama</BlurReveal>
                </span>
              </h1>

              <BlurReveal delay={300}>
                <p className="max-w-xl text-base cu-text-secondary leading-relaxed">
                  Platform discovery & kolaborasi komunitas anak muda untuk menemukan lingkaran minat yang tepat, berdiskusi akrab ala Discord × WhatsApp, RSVP seminar & meet up, serta membangun proyek tim.
                </p>
              </BlurReveal>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(true)}
                  className="cu-btn-accent px-7 py-3 rounded-full text-sm font-bold inline-flex items-center gap-2 shadow-lg cursor-pointer"
                >
                  <span>Mulai Sekarang</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => document.getElementById('komunitas')?.scrollIntoView({ behavior: 'smooth' })}
                  className="cu-btn-ghost px-6 py-3 rounded-full text-sm font-semibold cursor-pointer"
                >
                  Jelajahi Komunitas
                </button>
              </div>
            </div>

            <div className="relative z-10 mt-8 md:mt-10">
              <BounceCardDeck cards={heroCards} onCardClick={(c) => setGuestPreviewComm(c)} />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--bg-canvas)] to-transparent z-30"
            />
          </section>

          {/* DISCOVER — CONNECT — COLLABORATE PILLARS */}
          <section id="tentang" className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 scroll-mt-24">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  num: '01',
                  title: 'Discover',
                  desc: 'Temukan komunitas yang selaras dengan minat, tujuan, dan jadwal belajarmu melalui katalog terkurasi dan Match Quiz.',
                },
                {
                  num: '02',
                  title: 'Connect',
                  desc: 'Berdiskusi akrab dalam ruang komunitas bergaya Discord × WhatsApp serta ikuti jadwal seminar dan meet up.',
                },
                {
                  num: '03',
                  title: 'Collaborate',
                  desc: 'Ajukan diri ke proyek terbuka atau buat proyek sendiri, lalu kelola tim bersama grup chat privat otomatis.',
                },
              ].map((p) => (
                <div
                  key={p.num}
                  className="p-6 sm:p-8 rounded-3xl cu-card flex flex-col justify-between gap-5 min-h-[190px] shadow-sm"
                >
                  <span className="font-mono text-xs font-bold cu-accent-text">{p.num}</span>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-2xl font-bold cu-text-primary">{p.title}</h3>
                    <p className="text-sm cu-text-secondary leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* FEATURE BENTO */}
          <section id="fitur" className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-10 scroll-mt-24 flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <p className="font-mono text-xs font-bold cu-accent-text uppercase tracking-widest">Fitur Utama MVP</p>
              <h2 className="text-3xl font-bold cu-text-primary tracking-tight">
                Semua kebutuhan komunitas dalam satu tempat
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
              <div className="p-6 sm:p-8 rounded-3xl cu-card md:col-span-4 flex flex-col gap-3 shadow-sm">
                <MessageSquare className="w-6 h-6 cu-accent-text" />
                <h3 className="text-xl font-bold cu-text-primary">Ruang Komunitas (Discord × WhatsApp)</h3>
                <p className="text-sm cu-text-secondary leading-relaxed">
                  Server rail & daftar channel terstruktur dipadukan dengan bubble chat kiri untuk lawan bicara dan kanan untuk pesanmu — lengkap dengan reply, reaksi emoji, sematan pesan, dan channel grup chat tim privat.
                </p>
              </div>
              <div className="p-6 rounded-3xl cu-card md:col-span-2 flex flex-col gap-2.5 shadow-sm">
                <Sparkles className="w-5 h-5 cu-accent-text" />
                <h3 className="text-base font-bold cu-text-primary">Match Quiz Personal</h3>
                <p className="text-sm cu-text-secondary">4 langkah pertanyaan dengan kalkulasi kecocokan komunitas.</p>
              </div>
              <div className="p-6 rounded-3xl cu-card md:col-span-2 flex flex-col gap-2.5 shadow-sm">
                <Rocket className="w-5 h-5 cu-accent-text" />
                <h3 className="text-base font-bold cu-text-primary">Kolaborasi & Grup Tim</h3>
                <p className="text-sm cu-text-secondary">Buat proyek, review pendaftar, dan buka grup chat tim otomatis.</p>
              </div>
              <div className="p-6 rounded-3xl cu-card md:col-span-2 flex flex-col gap-2.5 shadow-sm">
                <Calendar className="w-5 h-5 cu-accent-text" />
                <h3 className="text-base font-bold cu-text-primary">Seminar, Meet Up & RSVP</h3>
                <p className="text-sm cu-text-secondary">Agenda lengkap dengan materi bahasan, lokasi, dan tiket RSVP.</p>
              </div>
              <div className="p-6 rounded-3xl cu-card md:col-span-2 flex flex-col gap-2.5 shadow-sm">
                <Layers className="w-5 h-5 cu-accent-text" />
                <h3 className="text-base font-bold cu-text-primary">Ruang Kerja Visual</h3>
                <p className="text-sm cu-text-secondary">Kanvas dot-grid dengan sticky notes interaktif yang bisa digeser.</p>
              </div>
            </div>
          </section>

          {/* COMMUNITY PREVIEW */}
          <section id="komunitas" className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 scroll-mt-24 flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <p className="font-mono text-xs font-bold cu-accent-text uppercase tracking-widest">Pratinjau Komunitas</p>
                <h2 className="text-3xl font-bold cu-text-primary tracking-tight">Jelajahi komunitas pelajar aktif</h2>
              </div>
              <span className="cu-surface inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-[11px] cu-text-secondary shadow-sm">
                <Lock className="w-3.5 h-3.5 cu-accent-text" /> Masuk untuk bergabung & berdiskusi
              </span>
            </div>

            <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-2">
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
                  onClick={() => setGuestCat(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold shrink-0 transition-colors cursor-pointer ${
                    guestCat === cat ? 'cu-btn-accent font-bold' : 'cu-card cu-text-secondary hover:cu-text-primary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGuestComms.map((c) => (
                <div
                  key={c.id}
                  onClick={() => setGuestPreviewComm(c)}
                  className="p-6 rounded-3xl cu-card hover:cu-elevated transition-colors cursor-pointer flex flex-col gap-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className="w-12 h-12 rounded-xl overflow-hidden flex items-center justify-center shrink-0"
                      style={{ background: c.gradient }}
                    >
                      <CommunityMascot type={c.mascot} compact />
                    </div>
                    <span className="font-mono text-[10px] cu-text-secondary px-3 py-1 rounded-full cu-subtle">
                      {c.members.toLocaleString('id-ID')} anggota
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 flex-1">
                    <h3 className="font-bold cu-text-primary text-lg">{c.name}</h3>
                    <p className="text-xs cu-text-secondary">
                      {c.category} · {c.subtitle}
                    </p>
                    <p className="text-sm cu-text-secondary leading-relaxed pt-2">{c.description}</p>
                  </div>
                  <span className="text-xs font-bold cu-accent-text">Lihat Pratinjau →</span>
                </div>
              ))}
            </div>
          </section>

          {/* 4-STEP WORKFLOW */}
          <section id="alur" className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pb-20 scroll-mt-24 flex flex-col gap-8">
            <div className="flex flex-col gap-1.5">
              <p className="font-mono text-xs font-bold cu-accent-text uppercase tracking-widest">Alur Penggunaan</p>
              <h2 className="text-3xl font-bold cu-text-primary tracking-tight">
                Mulai berkarya dalam 4 langkah singkat
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  n: '01',
                  t: 'Masuk & Onboarding',
                  d: 'Pilih akun pengguna baru (onboarding 4 langkah) atau pengguna lama dengan progres tersimpan.',
                },
                {
                  n: '02',
                  t: 'Discover & Match Quiz',
                  d: 'Cari komunitas berdasarkan kategori atau dapatkan rekomendasi berbasis minat dan gaya kerja.',
                },
                {
                  n: '03',
                  t: 'Ruang Komunitas & RSVP',
                  d: 'Berdiskusi di channel ala Discord × WhatsApp serta konfirmasi kehadiran seminar & meet up.',
                },
                {
                  n: '04',
                  t: 'Kolaborasi Proyek & Visual',
                  d: 'Buat proyek, terima anggota ke grup chat tim privat, dan susun ide di Ruang Kerja Visual.',
                },
              ].map((s) => (
                <div key={s.n} className="p-6 rounded-2xl cu-card flex flex-col gap-2.5 shadow-sm">
                  <span className="font-mono text-xs font-bold cu-accent-text">{s.n}</span>
                  <h3 className="font-bold cu-text-primary text-base">{s.t}</h3>
                  <p className="text-xs cu-text-secondary leading-relaxed">{s.d}</p>
                </div>
              ))}
            </div>
          </section>
        </main>

        {/* FOOTER WITH TIM HICORE CREDITS */}
        <footer className="border-t py-10 px-5 sm:px-8 lg:px-10 cu-surface">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 cu-text-primary">
              <CircleUpLogo size={22} />
              <span className="font-bold">CircleUp</span>
              <span className="font-mono text-xs cu-text-secondary">· Discover. Connect. Collaborate.</span>
            </div>
            <div className="text-left md:text-right flex flex-col gap-1">
              <p className="text-xs cu-text-secondary">
                <span className="cu-text-primary font-semibold">Tim HiCore</span> (Elang Budi Yudhistira, Muhammad Zabran Assyafiq, M. Nafiel Bahirimalik Wandani) — IDN Boarding School
              </p>
              <p className="font-mono text-[10px] cu-text-muted">
                CircleUp • MVP IDN International Festival 2026 • Tim HiCore
              </p>
            </div>
          </div>
        </footer>

        {/* Guest Community Preview Modal */}
        {guestPreviewComm && (
          <div
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setGuestPreviewComm(null)}
          >
            <div
              className="w-full max-w-md rounded-3xl cu-card max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-up"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="h-32 p-6 flex items-end justify-between relative" style={{ background: guestPreviewComm.gradient }}>
                <button
                  type="button"
                  onClick={() => setGuestPreviewComm(null)}
                  aria-label="Tutup pratinjau komunitas"
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <h3 className="text-xl font-bold text-white">{guestPreviewComm.name}</h3>
                <div className="w-14 h-14 -mb-2">
                  <CommunityMascot type={guestPreviewComm.mascot} compact />
                </div>
              </div>
              <div className="p-6 flex flex-col gap-4">
                <p className="text-sm cu-text-secondary leading-relaxed">{guestPreviewComm.description}</p>
                <CommunityPreview comm={guestPreviewComm} />
                <div className="flex flex-wrap gap-2">
                  {guestPreviewComm.tags.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full cu-subtle font-mono text-[10px] cu-text-primary">
                      {t}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setGuestPreviewComm(null);
                    setAuthModalOpen(true);
                  }}
                  className="cu-btn-accent w-full px-5 py-3 rounded-full text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <GoogleIcon size={16} /> Masuk untuk Bergabung & Berdiskusi
                </button>
              </div>
            </div>
          </div>
        )}

        <AuthModal />
        <Toast />
      </div>
    );
}

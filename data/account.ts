import { Info } from 'lucide-react';
import { PUBLIC_PROJECTS } from '@/data/projects';

export function buildNewUserAccountState(uid = 'circleup-new-user', name = 'Pelajar Baru', email = 'pelajar.baru@student.id') {
  return {
    uid,
    isReturningDemo: false,
    onboardingCompleted: false,
    profile: {
      name,
      email,
      school: '',
      city: '',
      bio: '',
      interests: [],
      goals: [],
    },
    memberships: {},
    rsvps: {},
    projects: [...PUBLIC_PROJECTS],
    projectApps: [],
    channelsByComm: {},
    messagesByChannel: {},
    tasks: [],
    notes: [],
    quizResult: null,
    notifications: [],
  };
}

export function buildReturningElangAccountState() {
  const uid = 'circleup-returning-elang';
  const elangName = 'Elang Budi Yudhistira';
  return {
    uid,
    isReturningDemo: true,
    onboardingCompleted: true,
    profile: {
      name: elangName,
      email: 'elang.budi@student.idn.sch.id',
      school: 'IDN Boarding School Jonggol',
      city: 'Bogor, Jawa Barat · Kelas 11 RPL',
      bio: 'Pelajar yang tertarik pada UI/UX, pengembangan web modern, dan kolaborasi proyek komunitas lintas sekolah.',
      interests: ['Teknologi & Web', 'UI/UX & Desain', 'Kepemimpinan'],
      goals: ['Kolaborasi proyek portofolio', 'Ikut seminar & meet up'],
    },
    memberships: {
      'ui-ux-idn': { status: 'approved', reason: 'Ingin belajar UI/UX & ikut proyek desain.' },
      'webdev-muda': { status: 'approved', reason: 'Ingin memperdalam Next.js dan Tailwind CSS.' },
      'kreator-lab': { status: 'pending', reason: 'Tertarik belajar storytelling untuk video pitching.' },
    },
    rsvps: { 'ev-meetup-jabodetabek': true },
    projects: [
      {
        id: 'prj-literasi-digital',
        title: 'Platform Literasi Digital Pelajar',
        communityId: 'ui-ux-idn',
        communityName: 'UI/UX IDN',
        ownerName: elangName,
        status: 'Aktif',
        workMode: 'Hybrid',
        deadline: '28 Feb 2027',
        maxMembers: 5,
        members: [elangName, 'Nadia Putri'],
        summary:
          'Portal artikel singkat dan kuis etika digital untuk membantu siswa SMP/SMA mengenali hoaks dan menjaga privasi online.',
        roles: ['Frontend Developer', 'UI Designer', 'Content Writer'],
        teamChannelId: 'tim-literasi-digital',
        teamChannelName: 'tim-literasi-digital',
      },
      ...PUBLIC_PROJECTS,
    ],
    projectApps: [
      {
        id: 'papp-raka',
        projectId: 'prj-literasi-digital',
        projectTitle: 'Platform Literasi Digital Pelajar',
        applicantName: 'Raka Pratama',
        school: 'SMKN 2 Bekasi',
        role: 'Frontend Developer',
        pitch: 'Terbiasa dengan React & Tailwind CSS dan siap membantu membangun halaman kuis interaktif.',
        status: 'pending',
      },
      {
        id: 'papp-salsa',
        projectId: 'prj-literasi-digital',
        projectTitle: 'Platform Literasi Digital Pelajar',
        applicantName: 'Salsa Aulia',
        school: 'SMAN 1 Bogor',
        role: 'UI Designer',
        pitch: 'Ingin berkontribusi merancang ilustrasi edukatif dan memastikan tampilan mobile nyaman dibaca.',
        status: 'pending',
      },
    ],
    channelsByComm: {
      'ui-ux-idn': [
        { id: 'ux-pengumuman', category: 'INFORMASI', name: 'pengumuman', topic: 'Informasi resmi & pembaruan UI/UX IDN' },
        { id: 'ux-jadwal', category: 'INFORMASI', name: 'jadwal-seminar-meetup', topic: 'Jadwal seminar, meet up & RSVP terintegrasi' },
        { id: 'ux-umum', category: 'DISKUSI', name: 'umum', topic: 'Ruang ngobrol & kenalan lintas sekolah' },
        { id: 'ux-showcase', category: 'DISKUSI', name: 'showcase-karya', topic: 'Pamerkan progres desain & minta masukan' },
        { id: 'ux-proyek', category: 'KOLABORASI', name: 'daftar-proyek', topic: 'Daftar proyek terbuka — otomatis buat Grup Chat Tim!' },
        {
          id: 'tim-literasi-digital',
          category: 'TIM PROYEK SAYA',
          name: 'tim-literasi-digital',
          topic: 'Grup chat privat tim Platform Literasi Digital Pelajar',
          isTeam: true,
          projectId: 'prj-literasi-digital',
        },
      ],
      'webdev-muda': [
        { id: 'wd-pengumuman', category: 'INFORMASI', name: 'pengumuman', topic: 'Info live coding & tantangan mingguan' },
        { id: 'wd-jadwal', category: 'INFORMASI', name: 'jadwal-seminar-meetup', topic: 'Jadwal workshop & meet up developer' },
        { id: 'wd-umum', category: 'DISKUSI', name: 'umum', topic: 'Diskusi Next.js, React, & Tailwind CSS' },
        { id: 'wd-showcase', category: 'DISKUSI', name: 'showcase-karya', topic: 'Bagikan live URL & repo proyekmu' },
        { id: 'wd-proyek', category: 'KOLABORASI', name: 'daftar-proyek', topic: 'Daftar proyek terbuka WebDev Muda' },
      ],
    },
    messagesByChannel: {
      'ux-umum': [
        {
          id: 'm1',
          sender: 'Nadia Putri',
          role: 'Mentor',
          color: '#FB7185',
          isMine: false,
          text: 'Halo semuanya! Cek #jadwal-seminar-meetup ya, ada Meet Up Jabodetabek & Seminar Riset Produk yang sudah bisa di-RSVP.',
          time: '09:10',
          pinned: true,
          reactions: [{ emoji: '🔥', count: 4, reacted: false }],
        },
        {
          id: 'm2',
          sender: 'M. Nafiel Bahirimalik Wandani',
          role: 'Anggota',
          color: '#34D399',
          isMine: false,
          text: 'Jangan lupa mampir ke #daftar-proyek — begitu diterima di tim, grup chat privat langsung kebuka di TIM PROYEK SAYA!',
          time: '09:14',
          reactions: [{ emoji: '👍', count: 3, reacted: true }],
        },
        {
          id: 'm3',
          sender: elangName,
          role: 'Anggota',
          color: '#E0FF3D',
          isMine: true,
          text: 'Siap! Aku sudah RSVP Meet Up Sabtu nanti dan lagi review pendaftar di proyek Literasi Digital.',
          time: '09:20',
          read: true,
          reactions: [{ emoji: '🚀', count: 2, reacted: false }],
        },
      ],
      'tim-literasi-digital': [
        {
          id: 'mtm1',
          sender: 'Nadia Putri',
          role: 'UI Designer',
          color: '#FB7185',
          isMine: false,
          pinned: true,
          text: 'Selamat datang di grup chat privat #tim-literasi-digital! Cek tab Papan Tugas & Ruang Kerja untuk catatan sprint kita.',
          time: '09:05',
          reactions: [{ emoji: '💡', count: 2, reacted: false }],
        },
      ],
      'wd-umum': [
        {
          id: 'mwd1',
          sender: 'Muhammad Zabran Assyafiq',
          role: 'Mentor',
          color: '#34D399',
          isMine: false,
          text: 'Tips Clean Code: jaga aturan dasar di @layer base agar padding, margin, dan gap Tailwind tidak pernah tertimpa.',
          time: '09:00',
        },
      ],
    },
    tasks: [
      { id: 't1', title: 'Selesaikan halaman Seminar & Meet Up + RSVP', scope: 'ui-ux-idn', priority: 'Tinggi', status: 'Selesai' },
      { id: 't2', title: 'Review pendaftar Frontend & UI di Proyek Saya', scope: 'tim-literasi-digital', priority: 'Tinggi', status: 'Dikerjakan' },
      { id: 't3', title: 'Susun sticky notes hasil riset pengguna', scope: 'ui-ux-idn', priority: 'Sedang', status: 'Rencana' },
    ],
    notes: [
      {
        id: 'n1',
        scope: 'UI/UX IDN',
        title: 'Ide Chat',
        color: '#1D220D',
        border: '#E0FF3D',
        text: 'Grup chat privat otomatis muncul di TIM PROYEK SAYA saat anggota diterima.',
        x: 24,
        y: 24,
      },
      {
        id: 'n2',
        scope: 'UI/UX IDN',
        title: 'Riset UX',
        color: '#122136',
        border: '#38BDF8',
        text: 'Bubble lawan bicara kiri & kita kanan (ala WA) lebih akrab dibaca di layar HP.',
        x: 260,
        y: 48,
      },
    ],
    quizResult: null,
    notifications: [
      {
        id: 'nt1',
        text: 'Raka Pratama mendaftar sebagai Frontend Developer di Platform Literasi Digital Pelajar.',
        time: '5 mnt lalu',
        unread: true,
        target: 'projects',
      },
      {
        id: 'nt2',
        text: 'Salsa Aulia mendaftar sebagai UI Designer di Platform Literasi Digital Pelajar.',
        time: '9 mnt lalu',
        unread: true,
        target: 'projects',
      },
      {
        id: 'nt3',
        text: 'Pengajuanmu ke Kreator Lab sedang menunggu review.',
        time: '1 jam lalu',
        unread: false,
        target: 'my-communities',
      },
    ],
  };
}

export const MEMBERS_ROSTER = [
  { id: 'r1', name: 'Nadia Putri', group: 'Online', role: 'Mentor', color: '#FB7185' },
  { id: 'r2', name: 'Muhammad Zabran Assyafiq', group: 'Online', role: 'Anggota', color: '#38BDF8' },
  { id: 'r3', name: 'M. Nafiel Bahirimalik Wandani', group: 'Online', role: 'Anggota', color: '#34D399' },
  { id: 'r4', name: 'Alya Rahma', group: 'Online', role: 'Anggota', color: '#FBBF24' },
  { id: 'r5', name: 'Farah Aulia', group: 'Offline', role: 'Anggota', color: '#A78BFA' },
];

export const NOTE_PALETTE = [
  { label: 'Lime', color: '#1D220D', border: '#E0FF3D' },
  { label: 'Cyan', color: '#122136', border: '#38BDF8' },
  { label: 'Violet', color: '#241838', border: '#A78BFA' },
  { label: 'Coral', color: '#2E161C', border: '#FB7185' },
  { label: 'Slate', color: '#1B1B22', border: '#64748B' },
];


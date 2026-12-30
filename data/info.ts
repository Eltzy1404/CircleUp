export function infoMessages(comm: any, channel: any) {
  const name = comm?.name || 'komunitas';
  const texts = channel.id.includes('jadwal')
    ? [
        `📅 Meet up bulanan ${name}: Sabtu, 16 Januari 2027, 10.00 WIB (online).`,
        '🎤 Seminar "Membangun Portofolio": Sabtu, 30 Januari 2027, 13.00 WIB. RSVP di halaman Seminar & Meet Up.',
      ]
    : [
        `📢 Selamat datang di ${name}! Kanal ini khusus informasi resmi dari admin.`,
        '📌 Aturan: saling menghargai, tanpa spam, dan diskusi dilakukan di #umum.',
        '🚀 Rekrutmen tim proyek batch Januari dibuka. Cek #daftar-proyek.',
      ];
  return texts.map((text, i) => ({
    id: `info-${channel.id}-${i}`,
    sender: `Admin ${name}`,
    role: 'Admin',
    color: '#FB7185',
    isMine: false,
    text,
    time: '09.00',
    reactions: [],
  }));
}

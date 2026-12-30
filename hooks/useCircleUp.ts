'use client';

import { signOut } from 'next-auth/react';
import { infoMessages } from '@/data/info';
import { Users, Calendar, MessageSquare, Sparkles, LayoutDashboard, Compass, Rocket, UserCog, Info, FolderHeart, LayoutGrid } from 'lucide-react';
import { useState, useEffect, useRef, useCallback } from 'react';
import { loadThemePreference, saveThemePreference, loadAccountFromStorage, saveAccountToStorage } from '@/lib/storage';
import { formatCurrentTime } from '@/lib/utils';
import { COMMUNITIES } from '@/data/communities';
import { PUBLIC_EVENTS } from '@/data/events';
import { PUBLIC_PROJECTS } from '@/data/projects';
import { buildNewUserAccountState, buildReturningElangAccountState } from '@/data/account';
import { SIMULATED_REPLIES } from '@/data/chat';

export function useCircleUp() {
  // Theme state (Dark default #0b0b0d, Light #f7f7f5 with #3f5200 accent text)
  const [theme, setTheme] = useState(loadThemePreference);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.classList.toggle('dark', theme === 'dark');
    saveThemePreference(theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  // Auth & Account state (null = Guest Landing Page)
  const [account, setAccount] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // Onboarding state (for New Users)
  const [obStep, setObStep] = useState(1);
  const [obDraft, setObDraft] = useState({
    name: '',
    school: '',
    city: '',
    bio: '',
    interests: [],
    goals: [],
  });

  // Guest Landing Page state
  const [scrolled, setScrolled] = useState(false);
  const [guestMenuOpen, setGuestMenuOpen] = useState(false);
  const [guestCat, setGuestCat] = useState('Semua');
  const [guestPreviewComm, setGuestPreviewComm] = useState(null);

  // Workspace Shell state
  const [activePage, setActivePage] = useState('dashboard');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  // Discovery, Match Quiz, Events & Projects state
  const [discoverQuery, setDiscoverQuery] = useState('');
  const [discoverCat, setDiscoverCat] = useState('Semua');
  const [detailComm, setDetailComm] = useState(null);
  const [applyCommModal, setApplyCommModal] = useState(null);
  const [applyCommForm, setApplyCommForm] = useState({
    reason: '',
    skill: '',
    commitment: '3–5 jam/minggu',
  });

  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<any>({});

  const [eventFilter, setEventFilter] = useState('Semua');
  const [eventQuery, setEventQuery] = useState('');
  const [detailEvent, setDetailEvent] = useState(null);
  const [rsvpPassEvent, setRsvpPassEvent] = useState(null);

  const [projectTab, setProjectTab] = useState('jelajahi');
  const [projectQuery, setProjectQuery] = useState('');
  const [projectSkill, setProjectSkill] = useState('Semua');
  const [detailProject, setDetailProject] = useState(null);
  const [applyRole, setApplyRole] = useState('');
  const [applyPitch, setApplyPitch] = useState('');
  const [newProj, setNewProj] = useState({
    title: '',
    communityId: 'ui-ux-idn',
    summary: '',
    roles: ['Frontend Developer', 'UI Designer'],
    roleDraft: '',
    deadline: '30 Apr 2027',
    workMode: 'Online',
    maxMembers: 5,
  });

  // Ruang Komunitas (Discord x WhatsApp) state
  const [spaceCommId, setSpaceCommId] = useState('');
  const [channelId, setChannelId] = useState('');
  const [roomTab, setRoomTab] = useState('diskusi');
  const [mobilePanel, setMobilePanel] = useState('chat');
  const [collapsedCats, setCollapsedCats] = useState<any>({});
  const [memberOpen, setMemberOpen] = useState(true);
  const [chatInput, setChatInput] = useState('');
  const [replyingTo, setReplyingTo] = useState(null);
  const [chatSearch, setChatSearch] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [emojiOpen, setEmojiOpen] = useState(false);
  const [attachOpen, setAttachOpen] = useState(false);
  const [typingUser, setTypingUser] = useState(null);
  const [creatingCat, setCreatingCat] = useState(null);
  const [newChName, setNewChName] = useState('');
  const [taskInput, setTaskInput] = useState('');
  const [taskPriority, setTaskPriority] = useState('Sedang');

  // Ruang Kerja Visual (Sticky Notes) state
  const [wbScope, setWbScope] = useState('Catatan Pribadi');
  const [wbColorIdx, setWbColorIdx] = useState(0);
  const [draggingNote, setDraggingNote] = useState(null);
  const boardRef = useRef(null);
  const chatEndRef = useRef(null);

  // Toast notification state
  const [toast, setToast] = useState(null);
  const showToast = useCallback((msg) => {
    setToast({ id: Date.now(), msg });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  // Helper to mutate account and immediately persist to localStorage
  const updateAccount = useCallback((updater) => {
    setAccount((prev) => {
      if (!prev) return prev;
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveAccountToStorage(next.uid, next);
      return next;
    });
  }, []);

  const pushNotif = useCallback(
    (text, target = 'dashboard') => {
      updateAccount((prev) => ({
        ...prev,
        notifications: [
          { id: `nt-${Date.now()}`, text, time: 'Baru saja', unread: true, target },
          ...(prev.notifications || []),
        ].slice(0, 15),
      }));
    },
    [updateAccount]
  );

  // Scroll & Escape key listeners
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setAuthModalOpen(false);
        setDetailEvent(null);
        setDetailComm(null);
        setDetailProject(null);
        setApplyCommModal(null);
        setRsvpPassEvent(null);
        setGuestPreviewComm(null);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  // Keep selected community & channel valid when account changes
  useEffect(() => {
    if (!account) return;
    const approvedIds = Object.entries<any>(account.memberships || ({} as any))
      .filter(([, m]) => m.status === 'approved')
      .map(([id]) => id);
    if (approvedIds.length > 0 && !approvedIds.includes(spaceCommId)) {
      const firstId = approvedIds[0];
      setSpaceCommId(firstId);
      const chs = account.channelsByComm?.[firstId] || [];
      if (chs.length) setChannelId(chs[0].id);
    } else if (approvedIds.length === 0) {
      setSpaceCommId('');
      setChannelId('');
    }
  }, [account, spaceCommId]);

  // Auto-scroll chat feed when messages change
  useEffect(() => {
    if (activePage === 'space' && roomTab === 'diskusi') {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [account?.messagesByChannel, channelId, typingUser, activePage, roomTab]);

  // ==========================================================================
  // AUTH ACTIONS: RETURNING USER (ELANG) vs NEW USER (4-STEP ONBOARDING)
  // ==========================================================================
  const handleSelectReturningElang = () => {
    const uid = 'circleup-returning-elang';
    const saved = loadAccountFromStorage(uid);
    const data = saved && saved.onboardingCompleted ? saved : buildReturningElangAccountState();
    saveAccountToStorage(uid, data);
    setAccount(data);
    setAuthModalOpen(false);
    setActivePage('dashboard');
    setDrawerOpen(false);
    showToast(`Selamat datang kembali, ${data.profile.name.split(' ')[0]}! Progres tersimpan dipulihkan.`);
  };

  const handleSelectNewUser = () => {
    const uid = 'circleup-new-user';
    const saved = loadAccountFromStorage(uid);
    if (saved && saved.onboardingCompleted) {
      setAccount(saved);
      setAuthModalOpen(false);
      setActivePage('dashboard');
      showToast(`Selamat datang kembali, ${saved.profile.name || 'Pelajar'}!`);
      return;
    }
    const fresh = saved || buildNewUserAccountState(uid, 'Pelajar Baru', 'pelajar.baru@student.id');
    saveAccountToStorage(uid, fresh);
    setAccount(fresh);
    setObStep(1);
    setObDraft({
      name: fresh.profile.name || '',
      school: fresh.profile.school || '',
      city: fresh.profile.city || '',
      bio: fresh.profile.bio || '',
      interests: fresh.profile.interests || [],
      goals: fresh.profile.goals || [],
    });
    setAuthModalOpen(false);
    setActivePage('dashboard');
    showToast('Akun baru dimulai! Lengkapi 4 langkah Onboarding.');
  };

  const handleCompleteOnboarding = () => {
    updateAccount((prev) => ({
      ...prev,
      onboardingCompleted: true,
      profile: {
        ...prev.profile,
        name: obDraft.name.trim() || 'Pelajar CircleUp',
        school: obDraft.school.trim(),
        city: obDraft.city.trim(),
        bio: obDraft.bio.trim(),
        interests: obDraft.interests.length ? obDraft.interests : ['Teknologi & Web'],
        goals: obDraft.goals.length ? obDraft.goals : ['Temukan komunitas yang cocok'],
      },
    }));
    setActivePage('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast('Onboarding selesai! Workspace barumu mulai dari 0.');
  };

  const handleGoogleUser = (g) => {
    const uid = `google-${g.email}`;
    const acc =
      loadAccountFromStorage(uid) ||
      buildNewUserAccountState(uid, g.name || 'Pelajar', g.email);
    saveAccountToStorage(uid, acc);
    setAccount(acc);
    setObStep(1);
    setObDraft({
      name: acc.profile.name || '',
      school: acc.profile.school || '',
      city: acc.profile.city || '',
      bio: acc.profile.bio || '',
      interests: acc.profile.interests || [],
      goals: acc.profile.goals || [],
    });
    setAuthModalOpen(false);
    setActivePage('dashboard');
  };

  const handleLogout = () => {
    signOut({ redirect: false });
    setAccount(null);
    setDrawerOpen(false);
    setProfileMenuOpen(false);
    setNotifOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetCurrentAccount = () => {
    if (!account) return;
    if (account.isReturningDemo) {
      const freshDemo = buildReturningElangAccountState();
      saveAccountToStorage(account.uid, freshDemo);
      setAccount(freshDemo);
      setQuizStep(0);
      setQuizAnswers({});
      showToast('Data demo Elang di-reset ke kondisi awal.');
    } else {
      const freshNew = {
        ...buildNewUserAccountState(account.uid, account.profile.name, account.profile.email),
        onboardingCompleted: true,
      };
      saveAccountToStorage(account.uid, freshNew);
      setAccount(freshNew);
      setQuizStep(0);
      setQuizAnswers({});
      showToast('Progres akun baru di-reset menjadi 0.');
    }
  };

  // ==========================================================================
  // COMMUNITY, RSVP, PROJECT, TEAM CHANNEL, CHAT & STICKY NOTE ACTIONS
  // ==========================================================================
  const ensureCommunityChannels = useCallback(
    (commId) => {
      updateAccount((prev) => {
        if (prev.channelsByComm?.[commId]) return prev;
        const comm = COMMUNITIES.find((c) => c.id === commId);
        const defaultUmumId = `${commId}-umum`;
        return {
          ...prev,
          channelsByComm: {
            ...(prev.channelsByComm || {}),
            [commId]: [
              {
                id: `${commId}-pengumuman`,
                category: 'INFORMASI',
                name: 'pengumuman',
                topic: `Informasi resmi ${comm?.name || 'komunitas'}`,
              },
              {
                id: `${commId}-jadwal`,
                category: 'INFORMASI',
                name: 'jadwal-seminar-meetup',
                topic: 'Jadwal seminar, meet up & RSVP terintegrasi',
              },
              {
                id: defaultUmumId,
                category: 'DISKUSI',
                name: 'umum',
                topic: 'Ruang ngobrol & kenalan anggota',
              },
              {
                id: `${commId}-showcase`,
                category: 'DISKUSI',
                name: 'showcase-karya',
                topic: 'Bagikan progres & minta masukan',
              },
              {
                id: `${commId}-proyek`,
                category: 'KOLABORASI',
                name: 'daftar-proyek',
                topic: 'Daftar proyek terbuka komunitas',
              },
            ],
          },
          messagesByChannel: {
            ...(prev.messagesByChannel || {}),
            [defaultUmumId]: [
              {
                id: `welcome-${commId}`,
                sender: 'Nadia Putri',
                role: 'Mentor',
                color: '#FB7185',
                isMine: false,
                pinned: true,
                text: `Selamat datang di ${comm?.name || 'komunitas ini'}! Silakan kenalan atau cek #jadwal-seminar-meetup.`,
                time: formatCurrentTime(),
                reactions: [],
              },
            ],
          },
        };
      });
    },
    [updateAccount]
  );

  const approveMembershipDemo = (commId) => {
    const comm = COMMUNITIES.find((c) => c.id === commId);
    if (!comm) return;
    ensureCommunityChannels(commId);
    updateAccount((prev) => ({
      ...prev,
      memberships: {
        ...prev.memberships,
        [commId]: {
          ...(prev.memberships[commId] || {}),
          status: 'approved',
          role: 'Anggota',
        },
      },
    }));
    pushNotif(`Keanggotaanmu di ${comm.name} telah disetujui!`, 'space');
    showToast(`${comm.name} disetujui & masuk ke Ruang Komunitas!`);
  };

  const rejectMembershipDemo = (commId) => {
    updateAccount((prev) => ({
      ...prev,
      memberships: {
        ...prev.memberships,
        [commId]: {
          ...(prev.memberships[commId] || {}),
          status: 'rejected',
        },
      },
    }));
    showToast('Pengajuan keanggotaan disimulasikan ditolak.');
  };

  const toggleRsvp = (eventId) => {
    const ev = PUBLIC_EVENTS.find((e) => e.id === eventId);
    if (!ev || !account) return;
    const currentlyRegistered = Boolean(account.rsvps?.[eventId]);
    updateAccount((prev) => ({
      ...prev,
      rsvps: {
        ...(prev.rsvps || {}),
        [eventId]: !currentlyRegistered,
      },
    }));
    if (!currentlyRegistered) {
      pushNotif(`RSVP dikonfirmasi: "${ev.title}"`, 'events');
      showToast(`Kamu terdaftar di ${ev.title}!`);
      setRsvpPassEvent(ev);
    } else {
      showToast(`RSVP dibatalkan untuk ${ev.title}.`);
    }
  };

  const unlockTeamGroupChat = useCallback(
    (project, memberName) => {
      const chId = project.teamChannelId || `tim-${project.id}`;
      const chName =
        project.teamChannelName ||
        `tim-${project.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '')
          .slice(0, 18) || 'proyek'}`;

      updateAccount((prev) => {
        const commId = project.communityId;
        const existingChs = prev.channelsByComm?.[commId] || [
          { id: `${commId}-pengumuman`, category: 'INFORMASI', name: 'pengumuman', topic: 'Info komunitas' },
          { id: `${commId}-jadwal`, category: 'INFORMASI', name: 'jadwal-seminar-meetup', topic: 'Jadwal acara & RSVP' },
          { id: `${commId}-umum`, category: 'DISKUSI', name: 'umum', topic: 'Diskusi umum' },
          { id: `${commId}-proyek`, category: 'KOLABORASI', name: 'daftar-proyek', topic: 'Proyek terbuka' },
        ];
        const nextChs = existingChs.some((c) => c.id === chId)
          ? existingChs
          : [
              ...existingChs,
              {
                id: chId,
                category: 'TIM PROYEK SAYA',
                name: chName,
                topic: `Grup chat privat tim ${project.title}`,
                isTeam: true,
                projectId: project.id,
              },
            ];

        const prevMsgs = prev.messagesByChannel?.[chId] || [
          {
            id: `sys-${chId}`,
            sender: 'CircleUp Bot',
            role: 'Sistem',
            color: '#E0FF3D',
            isMine: false,
            pinned: true,
            text: `Grup chat privat #${chName} aktif untuk tim ${project.title}. Selamat berkolaborasi!`,
            time: formatCurrentTime(),
            reactions: [],
          },
        ];

        return {
          ...prev,
          memberships: {
            ...prev.memberships,
            [commId]:
              prev.memberships[commId]?.status === 'approved'
                ? prev.memberships[commId]
                : { status: 'approved', reason: 'Otomatis terhubung lewat proyek tim.' },
          },
          projects: (prev.projects || []).map((p) =>
            p.id === project.id
              ? {
                  ...p,
                  teamChannelId: chId,
                  teamChannelName: chName,
                  members: p.members.includes(memberName) ? p.members : [...p.members, memberName],
                }
              : p
          ),
          channelsByComm: {
            ...(prev.channelsByComm || {}),
            [commId]: nextChs,
          },
          messagesByChannel: {
            ...(prev.messagesByChannel || {}),
            [chId]: prevMsgs,
          },
        };
      });

      return { chId, chName, targetComm: project.communityId };
    },
    [updateAccount]
  );

  const handleApplyProject = (e) => {
    e.preventDefault();
    if (!detailProject || !account) return;
    const roleChosen = applyRole || detailProject.roles[0] || 'Kolaborator';
    updateAccount((prev) => ({
      ...prev,
      projectApps: [
        {
          id: `papp-${Date.now()}`,
          projectId: detailProject.id,
          projectTitle: detailProject.title,
          applicantName: prev.profile.name,
          school: prev.profile.school || 'Pelajar CircleUp',
          role: roleChosen,
          pitch: applyPitch.trim() || 'Siap berkontribusi aktif bersama tim.',
          status: 'pending',
        },
        ...(prev.projectApps || []),
      ],
    }));
    setApplyPitch('');
    pushNotif(`Pengajuan ke "${detailProject.title}" terkirim.`, 'projects');
    showToast(`Pengajuan ke ${detailProject.title} terkirim!`);
  };

  const handleSimulateProjectApproved = (proj) => {
    if (!account) return;
    const { chId, chName, targetComm } = unlockTeamGroupChat(proj, account.profile.name);
    updateAccount((prev) => ({
      ...prev,
      projectApps: (prev.projectApps || []).map((a) =>
        a.projectId === proj.id && a.applicantName === prev.profile.name ? { ...a, status: 'approved' } : a
      ),
    }));
    setDetailProject(null);
    setSpaceCommId(targetComm);
    setChannelId(chId);
    setRoomTab('diskusi');
    setActivePage('space');
    showToast(`Diterima! Grup chat privat #${chName} terbuka.`);
  };

  const handleOwnerReviewApp = (app, decision) => {
    if (!account) return;
    const proj = (account.projects || []).find((p) => p.id === app.projectId);
    if (!proj) return;
    updateAccount((prev) => ({
      ...prev,
      projectApps: (prev.projectApps || []).map((a) => (a.id === app.id ? { ...a, status: decision } : a)),
    }));
    if (decision === 'approved') {
      const { chName } = unlockTeamGroupChat(proj, app.applicantName);
      pushNotif(`${app.applicantName} diterima di ${proj.title}.`, 'space');
      showToast(`${app.applicantName} masuk ke #${chName}!`);
    } else {
      showToast(`Pengajuan ${app.applicantName} ditolak.`);
    }
  };

  const handleCreateProject = (e) => {
    e.preventDefault();
    if (!newProj.title.trim() || !account) return;
    const joined = COMMUNITIES.filter((c) => account.memberships?.[c.id]?.status === 'approved');
    const comm = joined.find((c) => c.id === newProj.communityId) || joined[0];
    if (!comm) return;
    const id = `prj-${Date.now()}`;
    const slug =
      newProj.title
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 18) || 'tim-baru';
    const created = {
      id,
      title: newProj.title.trim(),
      communityId: comm.id,
      communityName: comm.name,
      ownerName: account.profile.name,
      status: 'Rekrutmen',
      workMode: newProj.workMode,
      deadline: newProj.deadline || '30 Apr 2027',
      maxMembers: Number(newProj.maxMembers) || 5,
      members: [account.profile.name],
      summary: newProj.summary.trim() || 'Proyek kolaborasi baru di CircleUp.',
      roles: newProj.roles.length ? newProj.roles : ['Kolaborator'],
      teamChannelId: `tim-${id}`,
      teamChannelName: slug.startsWith('tim-') ? slug : `tim-${slug}`,
    };
    updateAccount((prev) => ({
      ...prev,
      projects: [created, ...(prev.projects || [])],
    }));
    unlockTeamGroupChat(created, account.profile.name);
    setNewProj({
      title: '',
      communityId: 'ui-ux-idn',
      summary: '',
      roles: ['Frontend Developer', 'UI Designer'],
      roleDraft: '',
      deadline: '30 Apr 2027',
      workMode: 'Online',
      maxMembers: 5,
    });
    setProjectTab('saya');
    pushNotif(`Proyek "${created.title}" terbit & grup chat tim dibuat!`, 'projects');
    showToast('Proyek terbit & grup chat tim otomatis dibuat!');
  };

  const calculateQuizResult = () => {
    const scored = COMMUNITIES.map((c) => {
      let score = 58;
      const reasons = [];
      if (quizAnswers.field && c.quizWeights.field === quizAnswers.field) {
        score += 22;
        reasons.push('bidang minat cocok');
      }
      if (quizAnswers.goal && c.quizWeights.goal === quizAnswers.goal) {
        score += 9;
        reasons.push('sesuai tujuan');
      }
      if (quizAnswers.style && c.quizWeights.style === quizAnswers.style) {
        score += 6;
        reasons.push('gaya kolaborasi pas');
      }
      if (quizAnswers.time && c.quizWeights.time === quizAnswers.time) {
        score += 3;
      }
      return {
        ...c,
        matchPct: Math.min(98, score),
        reasonText: reasons.length
          ? `Cocok karena ${reasons.join(' & ')}.`
          : 'Alternatif menarik untuk memperluas jaringan.',
      };
    }).sort((a, b) => b.matchPct - a.matchPct);

    updateAccount((prev) => ({
      ...prev,
      quizResult: scored,
    }));
    showToast(`Selesai! Rekomendasi teratas: ${scored[0].name} (${scored[0].matchPct}%)`);
  };

  const sendMessage = (attachment = null) => {
    const txt = chatInput.trim();
    if ((!txt && !attachment) || !channelId || !account) return;
    const chId = channelId;
    updateAccount((prev) => ({
      ...prev,
      messagesByChannel: {
        ...(prev.messagesByChannel || {}),
        [chId]: [
          ...((prev.messagesByChannel || {})[chId] || []),
          {
            id: `msg-${Date.now()}`,
            sender: prev.profile.name,
            role: 'Anggota',
            color: '#E0FF3D',
            isMine: true,
            text: txt || attachment?.caption || '',
            attachment,
            replyTo: replyingTo ? { sender: replyingTo.sender, text: replyingTo.text.slice(0, 68) } : null,
            time: formatCurrentTime(),
            read: true,
            reactions: [],
          },
        ],
      },
    }));
    setChatInput('');
    setReplyingTo(null);
    setEmojiOpen(false);
    setAttachOpen(false);

    setTypingUser('Nadia Putri');
    setTimeout(() => {
      setTypingUser(null);
      updateAccount((prev) => ({
        ...prev,
        messagesByChannel: {
          ...(prev.messagesByChannel || {}),
          [chId]: [
            ...((prev.messagesByChannel || {})[chId] || []),
            {
              id: `rep-${Date.now()}`,
              sender: 'Nadia Putri',
              role: 'Mentor',
              color: '#FB7185',
              isMine: false,
              text: SIMULATED_REPLIES[Math.floor(Math.random() * SIMULATED_REPLIES.length)],
              time: formatCurrentTime(),
              reactions: [],
            },
          ],
        },
      }));
    }, 950);
  };

  const toggleMessageReaction = (chId, msgId, emoji) => {
    updateAccount((prev) => ({
      ...prev,
      messagesByChannel: {
        ...(prev.messagesByChannel || {}),
        [chId]: ((prev.messagesByChannel || {})[chId] || []).map((m) => {
          if (m.id !== msgId) return m;
          const list = m.reactions || [];
          const found = list.find((r) => r.emoji === emoji);
          if (!found) {
            return { ...m, reactions: [...list, { emoji, count: 1, reacted: true }] };
          }
          if (found.reacted) {
            const nextCount = found.count - 1;
            return {
              ...m,
              reactions:
                nextCount <= 0
                  ? list.filter((r) => r.emoji !== emoji)
                  : list.map((r) => (r.emoji === emoji ? { ...r, count: nextCount, reacted: false } : r)),
            };
          }
          return {
            ...m,
            reactions: list.map((r) => (r.emoji === emoji ? { ...r, count: r.count + 1, reacted: true } : r)),
          };
        }),
      },
    }));
  };

  const togglePinMessage = (chId, msgId) => {
    updateAccount((prev) => ({
      ...prev,
      messagesByChannel: {
        ...(prev.messagesByChannel || {}),
        [chId]: ((prev.messagesByChannel || {})[chId] || []).map((m) =>
          m.id === msgId ? { ...m, pinned: !m.pinned } : m
        ),
      },
    }));
    showToast('Status sematan pesan diperbarui.');
  };

  // Drag Sticky Notes on dot grid
  const handleNotePointerDown = (e, note) => {
    e.stopPropagation();
    const rect = boardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setDraggingNote({
      id: note.id,
      offsetX: e.clientX - rect.left - note.x,
      offsetY: e.clientY - rect.top - note.y,
    });
  };

  const handleBoardPointerMove = (e) => {
    if (!draggingNote || !boardRef.current) return;
    const rect = boardRef.current.getBoundingClientRect();
    const x = Math.max(12, Math.min(rect.width - 224, e.clientX - rect.left - draggingNote.offsetX));
    const y = Math.max(12, Math.min(rect.height - 144, e.clientY - rect.top - draggingNote.offsetY));
    updateAccount((prev) => ({
      ...prev,
      notes: (prev.notes || []).map((n) => (n.id === draggingNote.id ? { ...n, x, y } : n)),
    }));
  };


  const user = account?.profile || ({} as any);
  const memberships = (account?.memberships || {}) as Record<string, any>;
  const rsvps = account?.rsvps || {};
  const projects = account?.projects || PUBLIC_PROJECTS;
  const projectApps = account?.projectApps || [];
  const channelsByComm = account?.channelsByComm || {};
  const messagesByChannel = account?.messagesByChannel || {};
  const tasks = account?.tasks || [];
  const notes = account?.notes || [];
  const notifications = account?.notifications || [];
  const quizResult = account?.quizResult || null;

  const approvedCommIds = Object.entries(memberships)
    .filter(([, m]) => m.status === 'approved')
    .map(([id]) => id);
  const pendingCommIds = Object.entries(memberships)
    .filter(([, m]) => m.status === 'pending')
    .map(([id]) => id);
  const myProjects = projects.filter((p) => p.members.includes(user?.name));
  const ownedProjects = projects.filter((p) => p.ownerName === user?.name);
  const pendingOwnerApps = projectApps.filter(
    (a) => ownedProjects.some((op) => op.id === a.projectId) && a.status === 'pending'
  ).length;
  const rsvpCount = Object.values(rsvps).filter(Boolean).length;
  const unreadNotifs = notifications.filter((n) => n.unread).length;

  const activeChannels = spaceCommId ? channelsByComm[spaceCommId] || [] : [];
  const activeChannel = activeChannels.find((c) => c.id === channelId) || activeChannels[0] || null;
  const storedMsgs = activeChannel ? messagesByChannel[activeChannel.id] || [] : [];
  const roomMsgs =
    activeChannel?.category === 'INFORMASI' && storedMsgs.length === 0
      ? infoMessages(COMMUNITIES.find((c) => c.id === spaceCommId), activeChannel)
      : storedMsgs;
  const currentMsgs = activeChannel
    ? roomMsgs.filter(
        (m) =>
          !chatSearch.trim() ||
          m.text.toLowerCase().includes(chatSearch.toLowerCase()) ||
          m.sender.toLowerCase().includes(chatSearch.toLowerCase())
      )
    : [];

  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'discover', label: 'Jelajahi Komunitas', icon: Compass },
    { id: 'quiz', label: 'Match Quiz', icon: Sparkles },
    { id: 'my-communities', label: 'Komunitas Saya', icon: FolderHeart, badge: approvedCommIds.length || null },
    { id: 'space', label: 'Ruang Komunitas', icon: MessageSquare, pill: 'Chat' },
    { id: 'events', label: 'Seminar & Meet Up', icon: Calendar, badge: rsvpCount || null },
    { id: 'projects', label: 'Kolaborasi Proyek', icon: Rocket, badge: pendingOwnerApps || null },
    { id: 'whiteboard', label: 'Ruang Kerja Visual', icon: LayoutGrid },
    { id: 'profile', label: 'Profil & Pengaturan', icon: UserCog },
  ];

  const isSpaceView = activePage === 'space';


  return {
    theme,
    setTheme,
    toggleTheme,
    account,
    setAccount,
    authModalOpen,
    setAuthModalOpen,
    obStep,
    setObStep,
    obDraft,
    setObDraft,
    scrolled,
    setScrolled,
    guestMenuOpen,
    setGuestMenuOpen,
    guestCat,
    setGuestCat,
    guestPreviewComm,
    setGuestPreviewComm,
    activePage,
    setActivePage,
    drawerOpen,
    setDrawerOpen,
    notifOpen,
    setNotifOpen,
    profileMenuOpen,
    setProfileMenuOpen,
    discoverQuery,
    setDiscoverQuery,
    discoverCat,
    setDiscoverCat,
    detailComm,
    setDetailComm,
    applyCommModal,
    setApplyCommModal,
    applyCommForm,
    setApplyCommForm,
    quizStep,
    setQuizStep,
    quizAnswers,
    setQuizAnswers,
    eventFilter,
    setEventFilter,
    eventQuery,
    setEventQuery,
    detailEvent,
    setDetailEvent,
    rsvpPassEvent,
    setRsvpPassEvent,
    projectTab,
    setProjectTab,
    projectQuery,
    setProjectQuery,
    projectSkill,
    setProjectSkill,
    detailProject,
    setDetailProject,
    applyRole,
    setApplyRole,
    applyPitch,
    setApplyPitch,
    newProj,
    setNewProj,
    spaceCommId,
    setSpaceCommId,
    channelId,
    setChannelId,
    roomTab,
    setRoomTab,
    mobilePanel,
    setMobilePanel,
    collapsedCats,
    setCollapsedCats,
    memberOpen,
    setMemberOpen,
    chatInput,
    setChatInput,
    replyingTo,
    setReplyingTo,
    chatSearch,
    setChatSearch,
    searchOpen,
    setSearchOpen,
    emojiOpen,
    setEmojiOpen,
    attachOpen,
    setAttachOpen,
    typingUser,
    setTypingUser,
    creatingCat,
    setCreatingCat,
    newChName,
    setNewChName,
    taskInput,
    setTaskInput,
    taskPriority,
    setTaskPriority,
    wbScope,
    setWbScope,
    wbColorIdx,
    setWbColorIdx,
    draggingNote,
    setDraggingNote,
    boardRef,
    chatEndRef,
    toast,
    setToast,
    showToast,
    updateAccount,
    pushNotif,
    handleSelectReturningElang,
    handleSelectNewUser,
    handleCompleteOnboarding,
    handleLogout,
    handleGoogleUser,
    handleResetCurrentAccount,
    ensureCommunityChannels,
    approveMembershipDemo,
    rejectMembershipDemo,
    toggleRsvp,
    unlockTeamGroupChat,
    handleApplyProject,
    handleSimulateProjectApproved,
    handleOwnerReviewApp,
    handleCreateProject,
    calculateQuizResult,
    sendMessage,
    toggleMessageReaction,
    togglePinMessage,
    handleNotePointerDown,
    handleBoardPointerMove,
    user,
    memberships,
    rsvps,
    projects,
    projectApps,
    channelsByComm,
    messagesByChannel,
    tasks,
    notes,
    notifications,
    quizResult,
    approvedCommIds,
    pendingCommIds,
    myProjects,
    ownedProjects,
    pendingOwnerApps,
    rsvpCount,
    unreadNotifs,
    activeChannels,
    activeChannel,
    currentMsgs,
    NAV_ITEMS,
    isSpaceView,
  };
}

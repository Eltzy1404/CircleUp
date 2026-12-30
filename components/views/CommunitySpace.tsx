'use client';

import React from 'react';
import { Search, X, Plus, Check, CheckCheck, MessageSquare, ChevronRight, ChevronLeft, ChevronDown, Send, Lock, Hash, Pin, Smile, Paperclip, Reply, PanelRightOpen, PanelRightClose, FileCode2, Image as ImageIcon } from 'lucide-react';
import { getUserInitials } from '@/lib/utils';
import { CommunityMascot } from '@/components/ui/CommunityMascot';
import { COMMUNITIES } from '@/data/communities';
import { PUBLIC_EVENTS } from '@/data/events';
import { MEMBERS_ROSTER } from '@/data/account';
import { REACTION_EMOJIS } from '@/data/chat';
import { useApp } from '@/context/CircleUpContext';

export function CommunitySpace() {
  const {
    setActivePage,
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
    creatingCat,
    setCreatingCat,
    newChName,
    setNewChName,
    taskInput,
    setTaskInput,
    taskPriority,
    setTaskPriority,
    chatEndRef,
    showToast,
    updateAccount,
    ensureCommunityChannels,
    toggleRsvp,
    sendMessage,
    toggleMessageReaction,
    togglePinMessage,
    rsvps,
    channelsByComm,
    tasks,
    approvedCommIds,
    activeChannels,
    activeChannel,
    currentMsgs,
  } = useApp();
  return (
            approvedCommIds.length === 0 ? (
          <main className="max-w-3xl mx-auto px-5 sm:px-8 py-16 flex flex-col items-center text-center gap-6 animate-fade-up">
            <div className="cu-accent-badge w-16 h-16 rounded-2xl flex items-center justify-center">
              <MessageSquare className="w-8 h-8" />
            </div>
            <div className="flex flex-col gap-2">
              <h1 className="text-2xl sm:text-3xl font-bold cu-text-primary">
                Ruang Komunitasmu Masih Kosong
              </h1>
              <p className="text-sm sm:text-base cu-text-secondary leading-relaxed max-w-lg">
                Kamu belum memiliki keanggotaan komunitas aktif. Jelajahi katalog komunitas untuk langsung bergabung atau ikuti Match Quiz agar server dan channel diskusi muncul di sini.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setActivePage('discover')}
                className="cu-btn-accent px-6 py-2.5 rounded-full text-sm font-bold cursor-pointer"
              >
                Jelajahi Komunitas
              </button>
              <button
                type="button"
                onClick={() => setActivePage('quiz')}
                className="cu-btn-ghost px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
              >
                Mulai Match Quiz
              </button>
            </div>
          </main>
        ) : (
          <div className="h-[calc(100vh-64px)] flex flex-col md:flex-row overflow-hidden cu-canvas">
            {/* Mobile Panel Switcher */}
            <div className="flex md:hidden items-center gap-2 px-3 py-2 cu-surface border-b shrink-0">
              {[
                { id: 'channels', label: 'Channel' },
                { id: 'chat', label: 'Chat' },
                { id: 'members', label: 'Anggota' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setMobilePanel(t.id)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    mobilePanel === t.id ? 'cu-btn-accent' : 'cu-subtle cu-text-secondary'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Server Rail */}
            <aside className="hidden md:flex flex-col items-center w-[68px] shrink-0 cu-surface border-r py-4 gap-3 overflow-y-auto">
              {COMMUNITIES.filter((c) => approvedCommIds.includes(c.id)).map((c) => {
                const active = spaceCommId === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    title={c.name}
                    onClick={() => {
                      ensureCommunityChannels(c.id);
                      setSpaceCommId(c.id);
                      const chs = channelsByComm[c.id] || [];
                      if (chs.length) setChannelId(chs[0].id);
                      setRoomTab('diskusi');
                    }}
                    className={`w-11 h-11 overflow-hidden flex items-center justify-center transition-all cursor-pointer ${
                      active ? 'rounded-2xl ring-2 ring-[var(--accent-text)]' : 'rounded-full opacity-80 hover:opacity-100 hover:rounded-2xl'
                    }`}
                    style={{ background: c.gradient }}
                  >
                    <CommunityMascot type={c.mascot} compact />
                  </button>
                );
              })}
            </aside>

            {/* Channel List Sidebar */}
            <aside
              className={`${
                mobilePanel === 'channels' ? 'flex w-full' : 'hidden md:flex w-[256px]'
              } flex-col shrink-0 cu-surface border-r h-full overflow-hidden`}
            >
              <div className="p-4 border-b shrink-0">
                <h2 className="text-sm font-bold cu-text-primary truncate">
                  {COMMUNITIES.find((c) => c.id === spaceCommId)?.name}
                </h2>
                <p className="font-mono text-[10px] cu-text-muted truncate mt-0.5">
                  {COMMUNITIES.find((c) => c.id === spaceCommId)?.schedule}
                </p>
              </div>

              <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-5">
                {['INFORMASI', 'DISKUSI', 'KOLABORASI', 'TIM PROYEK SAYA'].map((cat) => {
                  const list = activeChannels.filter((ch) => ch.category === cat);
                  if (!list.length && cat !== 'DISKUSI') return null;
                  const collapsed = Boolean(collapsedCats[cat]);
                  return (
                    <div key={cat} className="flex flex-col gap-1">
                      <div className="flex items-center justify-between px-2 mb-1">
                        <button
                          type="button"
                          onClick={() => setCollapsedCats((p) => ({ ...p, [cat]: !p[cat] }))}
                          className="flex items-center gap-1 font-mono text-[10px] font-bold tracking-wider cu-text-muted cursor-pointer"
                        >
                          <ChevronDown className={`w-3 h-3 transition-transform ${collapsed ? '-rotate-90' : ''}`} />
                          <span>{cat}</span>
                        </button>
                        {cat === 'DISKUSI' && (
                          <button
                            type="button"
                            onClick={() => {
                              setCreatingCat(cat);
                              setNewChName('');
                            }}
                            title="Tambah channel diskusi"
                            className="cu-text-muted hover:cu-accent-text cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      {!collapsed &&
                        list.map((ch) => {
                          const active = roomTab === 'diskusi' && channelId === ch.id;
                          return (
                            <button
                              key={ch.id}
                              type="button"
                              onClick={() => {
                                setRoomTab('diskusi');
                                setChannelId(ch.id);
                                setMobilePanel('chat');
                              }}
                              className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium cursor-pointer transition-colors ${
                                active
                                  ? 'cu-accent-badge font-bold'
                                  : 'cu-text-secondary hover:cu-text-primary hover:cu-subtle'
                              }`}
                            >
                              {ch.isTeam ? (
                                <Lock className="w-3.5 h-3.5 shrink-0 cu-accent-text" />
                              ) : (
                                <Hash className="w-3.5 h-3.5 shrink-0 opacity-70" />
                              )}
                              <span className="truncate">{ch.name}</span>
                            </button>
                          );
                        })}

                      {creatingCat === cat && (
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            const clean = newChName.trim().toLowerCase().replace(/\s+/g, '-');
                            if (!clean) return;
                            const created = {
                              id: `ch-${Date.now()}`,
                              category: cat,
                              name: clean,
                              topic: `Channel diskusi #${clean}`,
                            };
                            updateAccount((p) => ({
                              ...p,
                              channelsByComm: {
                                ...(p.channelsByComm || {}),
                                [spaceCommId]: [...((p.channelsByComm || {})[spaceCommId] || []), created],
                              },
                            }));
                            setChannelId(created.id);
                            setCreatingCat(null);
                            setNewChName('');
                            showToast(`Channel #${clean} ditambahkan.`);
                          }}
                          className="flex gap-1.5 pt-1"
                        >
                          <input
                            autoFocus
                            value={newChName}
                            onChange={(e) => setNewChName(e.target.value)}
                            placeholder="nama-channel"
                            className="cu-input flex-1 min-w-0 px-2.5 py-1.5 rounded-lg text-xs"
                          />
                          <button type="submit" className="cu-btn-accent px-2 rounded-lg cursor-pointer">
                            <Check className="w-3.5 h-3.5" />
                          </button>
                        </form>
                      )}
                    </div>
                  );
                })}
              </div>
            </aside>

            {/* Main Discussion / Kanban / Agenda Area */}
            <section
              className={`${
                mobilePanel === 'chat' ? 'flex' : 'hidden md:flex'
              } flex-1 flex-col min-w-0 h-full overflow-hidden`}
            >
              <div className="shrink-0 px-4 sm:px-6 py-3 border-b cu-surface flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    {activeChannel?.isTeam ? (
                      <Lock className="w-4 h-4 cu-accent-text shrink-0" />
                    ) : (
                      <Hash className="w-4 h-4 cu-accent-text shrink-0" />
                    )}
                    <h3 className="text-sm font-bold cu-text-primary truncate">
                      {activeChannel?.name || 'umum'}
                    </h3>
                  </div>
                  {activeChannel?.topic && (
                    <p className="text-[11px] cu-text-muted truncate">{activeChannel.topic}</p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <div className="cu-subtle flex p-1 rounded-xl gap-1">
                    {[
                      { id: 'diskusi', label: 'Diskusi' },
                      { id: 'kanban', label: 'Papan Tugas' },
                      { id: 'agenda', label: 'Agenda' },
                    ].map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setRoomTab(t.id)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                          roomTab === t.id ? 'cu-btn-accent' : 'cu-text-secondary hover:cu-text-primary'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSearchOpen((v) => !v)}
                    aria-label="Cari pesan"
                    className="cu-btn-ghost p-2 rounded-lg cu-text-secondary hover:cu-text-primary cursor-pointer"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setMemberOpen((v) => !v)}
                    aria-label="Toggle daftar anggota"
                    className="cu-btn-ghost hidden lg:flex p-2 rounded-lg cu-text-secondary hover:cu-text-primary cursor-pointer"
                  >
                    {memberOpen ? <PanelRightClose className="w-4 h-4" /> : <PanelRightOpen className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {searchOpen && roomTab === 'diskusi' && (
                <div className="px-4 py-2 cu-elevated border-b flex items-center gap-2">
                  <Search className="w-3.5 h-3.5 cu-text-muted" />
                  <input
                    autoFocus
                    value={chatSearch}
                    onChange={(e) => setChatSearch(e.target.value)}
                    placeholder="Cari isi pesan atau nama anggota..."
                    className="flex-1 bg-transparent text-xs cu-text-primary focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setChatSearch('');
                    }}
                    className="cu-text-muted hover:cu-text-primary cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {roomTab === 'diskusi' ? (
                <>
                  {/* WhatsApp-style Left/Right Bubbles on Subtle Dot Canvas */}
                  <div className="flex-1 overflow-y-auto dot-grid px-4 sm:px-6 py-5 flex flex-col gap-3.5">
                    {currentMsgs.length === 0 ? (
                      <div className="m-auto p-6 rounded-2xl cu-card text-center max-w-sm shadow-sm">
                        <p className="text-sm font-semibold cu-text-primary">Belum ada pesan di channel ini</p>
                        <p className="text-xs cu-text-secondary mt-1">
                          Kirim pesan pertama untuk memulai diskusi tim atau komunitas.
                        </p>
                      </div>
                    ) : (
                      currentMsgs.map((msg) => (
                        <div
                          key={msg.id}
                          className={`group flex ${
                            msg.isMine ? 'justify-end' : 'justify-start items-start gap-2.5'
                          }`}
                        >
                          {!msg.isMine && (
                            <span
                              className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-[#0b0b0d] shrink-0"
                              style={{ backgroundColor: msg.color || '#FB7185' }}
                            >
                              {getUserInitials(msg.sender)}
                            </span>
                          )}

                          <div
                            className={`max-w-[84%] sm:max-w-[68%] flex flex-col ${
                              msg.isMine ? 'items-end' : 'items-start'
                            }`}
                          >
                            <div
                              className={`px-4 py-2.5 rounded-2xl shadow-sm ${
                                msg.isMine
                                  ? 'cu-bubble-out rounded-tr-sm'
                                  : 'cu-bubble-in rounded-tl-sm'
                              }`}
                            >
                              {!msg.isMine && (
                                <div className="flex items-center gap-2 mb-1">
                                  <span
                                    className="text-xs font-bold"
                                    style={{ color: msg.color || '#FB7185' }}
                                  >
                                    {msg.sender}
                                  </span>
                                  <span className="font-mono text-[9px] cu-text-muted">{msg.role}</span>
                                  {msg.pinned && <Pin className="w-3 h-3 cu-accent-text" />}
                                </div>
                              )}

                              {msg.replyTo && (
                                <div className="mb-2 px-3 py-1.5 rounded-lg cu-subtle border-l-2 border-[var(--accent-text)] text-[11px]">
                                  <p className="font-bold cu-accent-text">{msg.replyTo.sender}</p>
                                  <p className="cu-text-secondary truncate">{msg.replyTo.text}</p>
                                </div>
                              )}

                              {msg.attachment && (
                                <div className="mb-2 p-2.5 rounded-xl cu-subtle flex items-center gap-2 text-xs">
                                  {msg.attachment.kind === 'snippet' ? (
                                    <FileCode2 className="w-4 h-4 cu-accent-text shrink-0" />
                                  ) : (
                                    <ImageIcon className="w-4 h-4 cu-accent-text shrink-0" />
                                  )}
                                  <span className="font-mono text-[11px] truncate">
                                    {msg.attachment.label}
                                  </span>
                                </div>
                              )}

                              {msg.text && (
                                <p className="text-sm leading-relaxed cu-text-primary whitespace-pre-line">
                                  {msg.text}
                                </p>
                              )}

                              <div className="flex items-center justify-end gap-1 mt-1">
                                <span className="font-mono text-[10px] cu-text-muted">{msg.time}</span>
                                {msg.isMine && <CheckCheck className="w-3.5 h-3.5 cu-accent-text" />}
                              </div>
                            </div>

                            {/* Reactions & Quick Actions */}
                            <div className="flex flex-wrap items-center gap-1.5 mt-1">
                              {(msg.reactions || []).map((r) => (
                                <button
                                  key={r.emoji}
                                  type="button"
                                  onClick={() => toggleMessageReaction(activeChannel.id, msg.id, r.emoji)}
                                  className={`px-2 py-0.5 rounded-full text-[11px] font-mono cursor-pointer ${
                                    r.reacted ? 'cu-accent-badge font-bold' : 'cu-subtle cu-text-secondary'
                                  }`}
                                >
                                  {r.emoji} {r.count}
                                </button>
                              ))}
                              <div className="opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity flex items-center gap-1">
                                {REACTION_EMOJIS.slice(0, 2).map((em) => (
                                  <button
                                    key={em}
                                    type="button"
                                    onClick={() => toggleMessageReaction(activeChannel.id, msg.id, em)}
                                    className="cu-subtle px-1.5 py-0.5 rounded-full text-[11px] cursor-pointer"
                                  >
                                    {em}
                                  </button>
                                ))}
                                <button
                                  type="button"
                                  onClick={() => setReplyingTo(msg)}
                                  title="Balas pesan"
                                  className="cu-subtle p-1 rounded-full cu-text-secondary hover:cu-text-primary cursor-pointer"
                                >
                                  <Reply className="w-3 h-3" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => togglePinMessage(activeChannel.id, msg.id)}
                                  title="Sematkan pesan"
                                  className="cu-subtle p-1 rounded-full cu-text-secondary hover:cu-text-primary cursor-pointer"
                                >
                                  <Pin className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    )}

                    {typingUser && (
                      <p className="text-xs cu-text-muted pl-10">{typingUser} sedang mengetik...</p>
                    )}
                    <div ref={chatEndRef} />
                  </div>

                  {/* Reply / Emoji / Attachment Bar */}
                  {replyingTo && (
                    <div className="px-4 py-2 cu-elevated border-t flex items-center justify-between gap-2 text-xs">
                      <div className="min-w-0">
                        <span className="font-bold cu-accent-text">Membalas {replyingTo.sender}: </span>
                        <span className="cu-text-secondary truncate">{replyingTo.text}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setReplyingTo(null)}
                        className="cu-text-muted hover:cu-text-primary cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {emojiOpen && (
                    <div className="px-4 py-2 cu-surface border-t flex items-center gap-2">
                      {['🔥', '👍', '💡', '🙌', '🚀', '✨', '❤️', '👏'].map((em) => (
                        <button
                          key={em}
                          type="button"
                          onClick={() => {
                            setChatInput((prev) => `${prev}${em}`);
                            setEmojiOpen(false);
                          }}
                          className="cu-subtle w-8 h-8 rounded-lg flex items-center justify-center text-sm cursor-pointer"
                        >
                          {em}
                        </button>
                      ))}
                    </div>
                  )}

                  {attachOpen && (
                    <div className="px-4 py-2.5 cu-surface border-t flex flex-wrap items-center gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() =>
                          sendMessage({
                            kind: 'snippet',
                            label: 'komponen-ui.tsx',
                            caption: 'Berbagi cuplikan komponen untuk di-review tim.',
                          })
                        }
                        className="cu-btn-ghost px-3 py-1.5 rounded-full font-mono text-[11px] flex items-center gap-1.5 cursor-pointer"
                      >
                        <FileCode2 className="w-3.5 h-3.5 cu-accent-text" /> Cuplikan Kode
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          sendMessage({
                            kind: 'preview',
                            label: 'mockup-beranda-v2.png',
                            caption: 'Lampiran pratinjau desain antarmuka.',
                          })
                        }
                        className="cu-btn-ghost px-3 py-1.5 rounded-full font-mono text-[11px] flex items-center gap-1.5 cursor-pointer"
                      >
                        <ImageIcon className="w-3.5 h-3.5 cu-accent-text" /> Lampiran Desain
                      </button>
                    </div>
                  )}

                  {/* Chat Composer */}
                  {activeChannel?.category === 'INFORMASI' ? (
                    <p className="p-4 border-t text-center text-xs cu-text-muted">
                      🔒 Hanya admin yang dapat mengirim pesan di kanal informasi.
                    </p>
                  ) : (
                  <div className="shrink-0 cu-surface border-t p-3 sm:p-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEmojiOpen((v) => !v);
                        setAttachOpen(false);
                      }}
                      aria-label="Pilih emoji"
                      className="cu-btn-ghost w-9 h-9 rounded-full flex items-center justify-center cu-text-secondary hover:cu-text-primary cursor-pointer shrink-0"
                    >
                      <Smile className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAttachOpen((v) => !v);
                        setEmojiOpen(false);
                      }}
                      aria-label="Lampirkan file"
                      className="cu-btn-ghost w-9 h-9 rounded-full flex items-center justify-center cu-text-secondary hover:cu-text-primary cursor-pointer shrink-0"
                    >
                      <Paperclip className="w-4 h-4" />
                    </button>
                    <input
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          sendMessage();
                        }
                      }}
                      placeholder={`Ketik pesan di #${activeChannel?.name || 'umum'}...`}
                      className="cu-input flex-1 px-4 py-2.5 rounded-full text-sm focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => sendMessage()}
                      aria-label="Kirim pesan"
                      className="cu-btn-accent w-10 h-10 rounded-full flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                  )}
                </>
              ) : roomTab === 'kanban' ? (
                <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!taskInput.trim()) return;
                      updateAccount((p) => ({
                        ...p,
                        tasks: [
                          {
                            id: `t-${Date.now()}`,
                            title: taskInput.trim(),
                            scope: activeChannel?.id || spaceCommId,
                            priority: taskPriority,
                            status: 'Rencana',
                          },
                          ...(p.tasks || []),
                        ],
                      }));
                      setTaskInput('');
                      showToast('Tugas ditambahkan ke papan.');
                    }}
                    className="flex flex-wrap gap-3"
                  >
                    <input
                      value={taskInput}
                      onChange={(e) => setTaskInput(e.target.value)}
                      placeholder="Tambah tugas tim atau komunitas..."
                      className="cu-input flex-1 min-w-[200px] px-4 py-2.5 rounded-full text-sm"
                    />
                    <select
                      value={taskPriority}
                      onChange={(e) => setTaskPriority(e.target.value)}
                      className="cu-input px-4 py-2.5 rounded-full text-xs font-semibold"
                    >
                      <option value="Tinggi">Prioritas Tinggi</option>
                      <option value="Sedang">Prioritas Sedang</option>
                      <option value="Rendah">Prioritas Rendah</option>
                    </select>
                    <button
                      type="submit"
                      className="cu-btn-accent px-5 py-2.5 rounded-full text-xs font-bold cursor-pointer"
                    >
                      + Tambah Tugas
                    </button>
                  </form>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {['Rencana', 'Dikerjakan', 'Selesai'].map((col, idx) => (
                      <div key={col} className="p-5 rounded-2xl cu-card flex flex-col gap-3 shadow-sm">
                        <div className="flex justify-between font-mono text-xs font-bold pb-2 border-b">
                          <span className="cu-text-primary">{col}</span>
                          <span className="cu-accent-text">
                            {tasks.filter((t) => t.status === col).length}
                          </span>
                        </div>
                        {tasks
                          .filter((t) => t.status === col)
                          .map((t) => (
                            <div key={t.id} className="p-3.5 rounded-xl cu-subtle flex flex-col gap-2">
                              <span className="font-mono text-[10px] cu-accent-text">{t.priority}</span>
                              <p className="text-sm cu-text-primary">{t.title}</p>
                              <div className="flex items-center justify-end gap-1">
                                {idx > 0 && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateAccount((p) => ({
                                        ...p,
                                        tasks: (p.tasks || []).map((x) =>
                                          x.id === t.id
                                            ? { ...x, status: ['Rencana', 'Dikerjakan', 'Selesai'][idx - 1] }
                                            : x
                                        ),
                                      }))
                                    }
                                    className="cu-btn-ghost p-1.5 rounded-lg cursor-pointer"
                                  >
                                    <ChevronLeft className="w-3 h-3" />
                                  </button>
                                )}
                                {idx < 2 && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateAccount((p) => ({
                                        ...p,
                                        tasks: (p.tasks || []).map((x) =>
                                          x.id === t.id
                                            ? { ...x, status: ['Rencana', 'Dikerjakan', 'Selesai'][idx + 1] }
                                            : x
                                        ),
                                      }))
                                    }
                                    className="cu-btn-accent p-1.5 rounded-lg cursor-pointer"
                                  >
                                    <ChevronRight className="w-3 h-3" />
                                  </button>
                                )}
                              </div>
                            </div>
                          ))}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {PUBLIC_EVENTS.map((ev) => (
                    <div key={ev.id} className="p-5 rounded-2xl cu-card flex flex-col gap-3 shadow-sm">
                      <span className="font-mono text-[10px] font-bold cu-accent-text">
                        {ev.dateLabel} · {ev.category}
                      </span>
                      <h4 className="font-bold text-base cu-text-primary">{ev.title}</h4>
                      <p className="text-xs cu-text-secondary">{ev.location}</p>
                      <button
                        type="button"
                        onClick={() => toggleRsvp(ev.id)}
                        className={`px-4 py-2 rounded-full text-xs font-bold self-start cursor-pointer ${
                          rsvps[ev.id] ? 'cu-accent-badge' : 'cu-btn-accent'
                        }`}
                      >
                        {rsvps[ev.id] ? 'Terdaftar ✓' : 'Konfirmasi Hadir (RSVP)'}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Member Roster Sidebar */}
            {(memberOpen || mobilePanel === 'members') && (
              <aside
                className={`${
                  mobilePanel === 'members' ? 'flex w-full' : 'hidden lg:flex w-[228px]'
                } flex-col shrink-0 cu-surface border-l p-4 overflow-y-auto gap-5`}
              >
                {['Online', 'Offline'].map((grp) => {
                  const list = MEMBERS_ROSTER.filter((m) => m.group === grp);
                  return (
                    <div key={grp} className="flex flex-col gap-2">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider cu-text-muted">
                        {grp} — {list.length}
                      </p>
                      {list.map((m) => (
                        <div key={m.id} className="flex items-center gap-2.5 p-1.5 rounded-xl">
                          <span
                            className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-[#0b0b0d] shrink-0"
                            style={{ backgroundColor: m.color }}
                          >
                            {getUserInitials(m.name)}
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-semibold cu-text-primary truncate">{m.name}</p>
                            <p className="font-mono text-[9px] cu-accent-text">{m.role}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </aside>
            )}
          </div>
        )
  );
}

'use client';

import React from 'react';
import { Search } from 'lucide-react';
import { COMMUNITIES } from '@/data/communities';
import { useApp } from '@/context/CircleUpContext';

export function ProjectsPage() {
  const {
    activePage,
    setActivePage,
    projectTab,
    setProjectTab,
    projectQuery,
    setProjectQuery,
    projectSkill,
    setProjectSkill,
    setDetailProject,
    setApplyRole,
    newProj,
    setNewProj,
    setSpaceCommId,
    setChannelId,
    setRoomTab,
    unlockTeamGroupChat,
    handleSimulateProjectApproved,
    handleOwnerReviewApp,
    handleCreateProject,
    user,
    projects,
    projectApps,
    myProjects,
    approvedCommIds,
  } = useApp();
  const joinedComms = COMMUNITIES.filter((c) => approvedCommIds.includes(c.id));
  const selectedCommId = approvedCommIds.includes(newProj.communityId)
    ? newProj.communityId
    : joinedComms[0]?.id || '';
  return (
    <>
          {activePage === 'projects' && (
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap gap-2.5">
                {[
                  { id: 'jelajahi', label: 'Jelajahi Proyek' },
                  { id: 'buat', label: 'Buat Proyek Baru' },
                  { id: 'saya', label: `Proyek Saya (${myProjects.length})` },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setProjectTab(t.id)}
                    className={`px-5 py-2.5 rounded-full text-xs font-bold cursor-pointer ${
                      projectTab === t.id ? 'cu-btn-accent' : 'cu-card cu-text-secondary hover:cu-text-primary'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {projectTab === 'jelajahi' && (
                <div className="flex flex-col gap-5">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 cu-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        value={projectQuery}
                        onChange={(e) => setProjectQuery(e.target.value)}
                        placeholder="Cari proyek atau peran yang dibutuhkan..."
                        className="cu-input w-full pl-10 pr-4 py-2.5 rounded-full text-xs"
                      />
                    </div>
                    <select
                      value={projectSkill}
                      onChange={(e) => setProjectSkill(e.target.value)}
                      className="cu-input px-4 py-2.5 rounded-full text-xs font-semibold"
                    >
                      <option value="Semua">Semua Peran</option>
                      <option value="Frontend">Frontend</option>
                      <option value="UI">UI/UX</option>
                      <option value="Backend">Backend</option>
                      <option value="Data">Data</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects
                      .filter(
                        (p) =>
                          (projectSkill === 'Semua' ||
                            p.roles.some((r) => r.toLowerCase().includes(projectSkill.toLowerCase()))) &&
                          (p.title.toLowerCase().includes(projectQuery.toLowerCase()) ||
                            p.summary.toLowerCase().includes(projectQuery.toLowerCase()))
                      )
                      .map((p) => {
                        const joined = p.members.includes(user.name);
                        const pendingApp = projectApps.find(
                          (a) =>
                            a.projectId === p.id &&
                            a.applicantName === user.name &&
                            a.status === 'pending'
                        );
                        return (
                          <div
                            key={p.id}
                            className="p-6 rounded-3xl cu-card flex flex-col gap-4 shadow-sm"
                          >
                            <div className="flex justify-between font-mono text-[10px]">
                              <span className="font-bold cu-accent-text">{p.communityName}</span>
                              <span className="cu-text-muted">
                                {p.members.length}/{p.maxMembers} anggota
                              </span>
                            </div>
                            <h3 className="text-lg font-bold cu-text-primary">{p.title}</h3>
                            <p className="text-sm cu-text-secondary flex-1 leading-relaxed">
                              {p.summary}
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {p.roles.map((r) => (
                                <span
                                  key={r}
                                  className="px-2.5 py-1 rounded-full cu-subtle font-mono text-[10px] cu-text-primary"
                                >
                                  {r}
                                </span>
                              ))}
                            </div>
                            {joined ? (
                              <button
                                type="button"
                                onClick={() => {
                                  unlockTeamGroupChat(p, user.name);
                                  setSpaceCommId(p.communityId);
                                  setChannelId(p.teamChannelId);
                                  setRoomTab('diskusi');
                                  setActivePage('space');
                                }}
                                className="cu-btn-accent w-full py-2.5 rounded-full text-xs font-bold cursor-pointer"
                              >
                                Buka Chat Tim →
                              </button>
                            ) : pendingApp ? (
                              <button
                                type="button"
                                onClick={() => handleSimulateProjectApproved(p)}
                                className="cu-accent-badge w-full py-2.5 rounded-full text-xs font-bold cursor-pointer"
                              >
                                Menunggu · Simulasikan Diterima
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  setDetailProject(p);
                                  setApplyRole(p.roles[0] || '');
                                }}
                                className="cu-btn-accent w-full py-2.5 rounded-full text-xs font-bold cursor-pointer"
                              >
                                Ajukan Bergabung
                              </button>
                            )}
                          </div>
                        );
                      })}
                  </div>
                </div>
              )}

              {projectTab === 'buat' && (
                <form
                  onSubmit={handleCreateProject}
                  className="p-6 sm:p-8 rounded-3xl cu-card max-w-2xl flex flex-col gap-4 shadow-sm"
                >
                  <h2 className="text-xl font-bold cu-text-primary">Buat Proyek Baru</h2>
                  <p className="text-xs cu-text-secondary">
                    Grup chat privat tim akan otomatis tersedia di Ruang Komunitas pada bagian TIM PROYEK SAYA.
                  </p>
                  <input
                    required
                    value={newProj.title}
                    onChange={(e) => setNewProj((p) => ({ ...p, title: e.target.value }))}
                    placeholder="Judul proyek (contoh: Portal Beasiswa Pelajar)"
                    className="cu-input w-full px-4 py-2.5 rounded-xl text-sm"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <select
                      value={selectedCommId}
                      disabled={joinedComms.length === 0}
                      onChange={(e) => setNewProj((p) => ({ ...p, communityId: e.target.value }))}
                      className="cu-input px-4 py-2.5 rounded-xl text-sm"
                    >
                      {joinedComms.length === 0 && <option value="">Belum ada komunitas</option>}
                      {joinedComms.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <select
                      value={newProj.workMode}
                      onChange={(e) => setNewProj((p) => ({ ...p, workMode: e.target.value }))}
                      className="cu-input px-4 py-2.5 rounded-xl text-sm"
                    >
                      <option value="Online">Online</option>
                      <option value="Hybrid">Hybrid</option>
                      <option value="Offline">Offline</option>
                    </select>
                  </div>
                  <textarea
                    required
                    rows={3}
                    value={newProj.summary}
                    onChange={(e) => setNewProj((p) => ({ ...p, summary: e.target.value }))}
                    placeholder="Deskripsi singkat tujuan dan luaran proyek..."
                    className="cu-input w-full px-4 py-2.5 rounded-xl text-sm"
                  />
                  {joinedComms.length === 0 && (
                    <p className="text-xs cu-text-secondary">
                      Gabung ke komunitas dulu untuk membuat proyek.{' '}
                      <button
                        type="button"
                        onClick={() => setActivePage('discover')}
                        className="font-bold cu-accent-text underline cursor-pointer"
                      >
                        Jelajahi Komunitas
                      </button>
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={joinedComms.length === 0}
                    className="disabled:opacity-50 disabled:cursor-not-allowed cu-btn-accent px-6 py-3 rounded-full text-sm font-bold self-start cursor-pointer"
                  >
                    Publikasikan Proyek & Buat Grup Chat
                  </button>
                </form>
              )}

              {projectTab === 'saya' &&
                (myProjects.length === 0 ? (
                  <div className="p-8 rounded-3xl cu-card flex flex-col items-start gap-4 shadow-sm">
                    <h2 className="text-lg font-bold cu-text-primary">Belum ada proyek aktif</h2>
                    <p className="text-sm cu-text-secondary">
                      Mulai dengan membuat proyek baru atau bergabung ke proyek yang sedang membuka rekrutmen.
                    </p>
                    <button
                      type="button"
                      onClick={() => setProjectTab('buat')}
                      className="cu-btn-accent px-5 py-2.5 rounded-full text-xs font-bold cursor-pointer"
                    >
                      Buat Proyek Pertama
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-5">
                    {myProjects.map((mp) => {
                      const isOwner = mp.ownerName === user.name;
                      const apps = projectApps.filter((a) => a.projectId === mp.id);
                      return (
                        <div
                          key={mp.id}
                          className="p-6 rounded-3xl cu-card flex flex-col gap-4 shadow-sm"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <span className="font-mono text-[10px] font-bold cu-accent-text">
                                {isOwner ? 'Pemilik Proyek' : 'Anggota Tim'} · {mp.communityName}
                              </span>
                              <h3 className="text-xl font-bold cu-text-primary">{mp.title}</h3>
                              <p className="text-xs cu-text-secondary mt-0.5">
                                Anggota ({mp.members.length}): {mp.members.join(', ')}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                unlockTeamGroupChat(mp, user.name);
                                setSpaceCommId(mp.communityId);
                                setChannelId(mp.teamChannelId);
                                setRoomTab('diskusi');
                                setActivePage('space');
                              }}
                              className="cu-btn-accent px-5 py-2.5 rounded-full text-xs font-bold cursor-pointer"
                            >
                              Buka Chat Tim →
                            </button>
                          </div>

                          {isOwner && apps.length > 0 && (
                            <div className="flex flex-col gap-3 pt-3 border-t">
                              <p className="font-mono text-[10px] uppercase cu-text-muted">
                                Pendaftar Masuk ({apps.length})
                              </p>
                              {apps.map((a) => (
                                <div
                                  key={a.id}
                                  className="p-4 rounded-xl cu-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                                >
                                  <div>
                                    <p className="font-bold text-sm cu-text-primary">
                                      {a.applicantName}{' '}
                                      <span className="font-mono text-xs cu-accent-text ml-1">
                                        {a.role}
                                      </span>
                                    </p>
                                    <p className="text-xs cu-text-secondary">
                                      {a.school} — &ldquo;{a.pitch}&rdquo;
                                    </p>
                                  </div>
                                  {a.status === 'pending' ? (
                                    <div className="flex gap-2">
                                      <button
                                        type="button"
                                        onClick={() => handleOwnerReviewApp(a, 'approved')}
                                        className="cu-btn-accent px-4 py-2 rounded-full text-xs font-bold cursor-pointer"
                                      >
                                        Terima
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleOwnerReviewApp(a, 'rejected')}
                                        className="px-4 py-2 rounded-full bg-rose-500/15 text-rose-500 text-xs font-bold cursor-pointer"
                                      >
                                        Tolak
                                      </button>
                                    </div>
                                  ) : (
                                    <span className="font-mono text-xs font-bold cu-accent-text">
                                      {a.status === 'approved' ? 'Diterima ✓' : 'Ditolak'}
                                    </span>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
            </div>
          )}
    </>
  );
}

'use client';

import { CommunityPreview } from '@/components/CommunityPreview';
import React from 'react';
import { X, MapPin, Ticket } from 'lucide-react';
import { getUserInitials } from '@/lib/utils';
import { useApp } from '@/context/CircleUpContext';

export function WorkspaceModals() {
  const {
    setActivePage,
    detailComm,
    setDetailComm,
    applyCommModal,
    setApplyCommModal,
    applyCommForm,
    setApplyCommForm,
    detailEvent,
    setDetailEvent,
    rsvpPassEvent,
    setRsvpPassEvent,
    detailProject,
    setDetailProject,
    applyRole,
    setApplyRole,
    applyPitch,
    setApplyPitch,
    setSpaceCommId,
    showToast,
    updateAccount,
    pushNotif,
    ensureCommunityChannels,
    approveMembershipDemo,
    toggleRsvp,
    handleApplyProject,
    user,
    memberships,
    rsvps,
  } = useApp();
  return (
    <>
      {/* MODAL: DETAIL KOMUNITAS */}
      {detailComm && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setDetailComm(null)}
        >
          <div
            className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-3xl cu-card shadow-2xl animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-28 p-6 flex items-end justify-between relative" style={{ background: detailComm.gradient }}>
              <button
                type="button"
                onClick={() => setDetailComm(null)}
                aria-label="Tutup detail komunitas"
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <h3 className="text-xl font-bold text-white">{detailComm.name}</h3>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <p className="text-sm cu-text-secondary leading-relaxed">{detailComm.description}</p>
              <div className="flex flex-wrap gap-2 text-xs cu-text-secondary">
                <span className="px-3 py-1 rounded-full cu-subtle">{detailComm.location}</span>
                <span className="px-3 py-1 rounded-full cu-subtle">{detailComm.schedule}</span>
              </div>
              <CommunityPreview comm={detailComm} />
              {memberships[detailComm.id]?.status === 'approved' ? (
                <button
                  type="button"
                  onClick={() => {
                    const id = detailComm.id;
                    ensureCommunityChannels(id);
                    setDetailComm(null);
                    setSpaceCommId(id);
                    setActivePage('space');
                  }}
                  className="cu-btn-accent w-full py-3 rounded-full text-xs font-bold cursor-pointer"
                >
                  Buka Ruang Komunitas →
                </button>
              ) : memberships[detailComm.id]?.status === 'pending' ? (
                <button
                  type="button"
                  onClick={() => {
                    approveMembershipDemo(detailComm.id);
                    setDetailComm(null);
                  }}
                  className="cu-accent-badge w-full py-3 rounded-full text-xs font-bold cursor-pointer"
                >
                  Menunggu · Simulasikan Disetujui
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    const id = detailComm.id;
                    approveMembershipDemo(id);
                    setDetailComm(null);
                    setSpaceCommId(id);
                    setActivePage('space');
                  }}
                  className="cu-btn-accent w-full py-3 rounded-full text-xs font-bold cursor-pointer"
                >
                  Gabung Sekarang
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL: AJUKAN KEANGGOTAAN */}
      {applyCommModal && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setApplyCommModal(null)}
        >
          <div
            className="w-full max-w-md p-6 rounded-3xl cu-card flex flex-col gap-4 shadow-2xl animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold cu-text-primary">
              Ajukan Keanggotaan — {applyCommModal.name}
            </h3>
            <textarea
              rows={3}
              value={applyCommForm.reason}
              onChange={(e) => setApplyCommForm((p) => ({ ...p, reason: e.target.value }))}
              placeholder="Ceritakan alasanmu bergabung dan hal yang ingin dipelajari..."
              className="cu-input w-full px-4 py-2.5 rounded-xl text-sm"
            />
            <button
              type="button"
              onClick={() => {
                updateAccount((p) => ({
                  ...p,
                  memberships: {
                    ...p.memberships,
                    [applyCommModal.id]: {
                      status: 'pending',
                      reason:
                        applyCommForm.reason.trim() ||
                        'Ingin belajar dan berkolaborasi bersama anggota komunitas.',
                    },
                  },
                }));
                pushNotif(`Pengajuan ke ${applyCommModal.name} terkirim.`, 'my-communities');
                showToast('Pengajuan masuk ke Komunitas Saya!');
                setApplyCommModal(null);
                setApplyCommForm({ reason: '', skill: '', commitment: '3–5 jam/minggu' });
              }}
              className="cu-btn-accent w-full py-3 rounded-full text-xs font-bold cursor-pointer"
            >
              Kirim Pengajuan
            </button>
          </div>
        </div>
      )}

      {/* MODAL: DETAIL ACARA */}
      {detailEvent && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setDetailEvent(null)}
        >
          <div
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl cu-card p-6 flex flex-col gap-4 shadow-2xl animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start gap-3">
              <div>
                <p className="font-mono text-[10px] font-bold cu-accent-text">
                  {detailEvent.category} · {detailEvent.mode}
                </p>
                <h3 className="text-xl font-bold cu-text-primary mt-1">{detailEvent.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setDetailEvent(null)}
                aria-label="Tutup detail acara"
                className="cu-btn-ghost w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm cu-text-secondary leading-relaxed">{detailEvent.description}</p>
            <div className="p-4 rounded-2xl cu-subtle">
              <p className="font-mono text-[10px] font-bold cu-accent-text uppercase mb-2">
                Apa Saja yang Dibahas
              </p>
              <ul className="flex flex-col gap-1.5 text-sm cu-text-primary">
                {detailEvent.topics.map((t, i) => (
                  <li key={i}>• {t}</li>
                ))}
              </ul>
            </div>
            <p className="text-xs cu-text-secondary flex items-center gap-2">
              <MapPin className="w-4 h-4 cu-accent-text shrink-0" />
              <span>
                {detailEvent.location} · {detailEvent.dateLabel} ({detailEvent.timeLabel})
              </span>
            </p>
            <button
              type="button"
              onClick={() => toggleRsvp(detailEvent.id)}
              className="cu-btn-accent w-full py-3 rounded-full text-sm font-bold cursor-pointer"
            >
              {rsvps[detailEvent.id] ? 'Batalkan RSVP' : 'Konfirmasi Hadir (RSVP)'}
            </button>
          </div>
        </div>
      )}

      {/* MODAL: KODE PASS RSVP */}
      {rsvpPassEvent && (
        <div
          className="fixed inset-0 z-[92] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setRsvpPassEvent(null)}
        >
          <div
            className="w-full max-w-sm rounded-3xl cu-card p-6 text-center flex flex-col gap-4 shadow-2xl animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <Ticket className="w-10 h-10 cu-accent-text mx-auto" />
            <div>
              <p className="font-mono text-[10px] font-bold cu-accent-text uppercase">
                RSVP Terkonfirmasi
              </p>
              <h3 className="text-lg font-bold cu-text-primary mt-1">{rsvpPassEvent.title}</h3>
            </div>
            <div className="p-4 rounded-2xl cu-subtle">
              <p className="font-mono text-[10px] cu-text-muted">Kode Konfirmasi</p>
              <p className="font-mono text-lg font-bold cu-accent-text tracking-widest mt-1">
                CU-{rsvpPassEvent.id.slice(-4).toUpperCase()}-{getUserInitials(user.name)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRsvpPassEvent(null)}
              className="cu-btn-accent w-full py-2.5 rounded-full text-xs font-bold cursor-pointer"
            >
              Selesai
            </button>
          </div>
        </div>
      )}

      {/* MODAL: DETAIL & DAFTAR PROYEK */}
      {detailProject && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setDetailProject(null)}
        >
          <div
            className="w-full max-w-md p-6 rounded-3xl cu-card flex flex-col gap-4 shadow-2xl animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start gap-2">
              <div>
                <p className="font-mono text-[10px] font-bold cu-accent-text">
                  {detailProject.communityName}
                </p>
                <h3 className="text-xl font-bold cu-text-primary">{detailProject.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setDetailProject(null)}
                aria-label="Tutup detail proyek"
                className="cu-btn-ghost w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm cu-text-secondary leading-relaxed">{detailProject.summary}</p>
            <form onSubmit={handleApplyProject} className="flex flex-col gap-3">
              <div className="flex flex-wrap gap-2">
                {detailProject.roles.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setApplyRole(r)}
                    className={`px-3 py-1.5 rounded-full text-xs cursor-pointer ${
                      applyRole === r ? 'cu-btn-accent font-bold' : 'cu-subtle cu-text-secondary'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <textarea
                required
                rows={3}
                value={applyPitch}
                onChange={(e) => setApplyPitch(e.target.value)}
                placeholder="Ceritakan pengalaman atau kontribusi yang ingin kamu berikan..."
                className="cu-input w-full px-4 py-2.5 rounded-xl text-sm"
              />
              <button
                type="submit"
                className="cu-btn-accent w-full py-3 rounded-full text-xs font-bold cursor-pointer"
              >
                Ajukan Bergabung
              </button>
            </form>
          </div>
        </div>
      )}

    </>
  );
}

'use client';

import React from 'react';
import { Trash2, GripVertical } from 'lucide-react';
import { NOTE_PALETTE } from '@/data/account';
import { useApp } from '@/context/CircleUpContext';

export function WhiteboardPage() {
  const {
    activePage,
    wbScope,
    wbColorIdx,
    setWbColorIdx,
    setDraggingNote,
    boardRef,
    updateAccount,
    handleNotePointerDown,
    handleBoardPointerMove,
    notes,
  } = useApp();
  return (
    <>
          {activePage === 'whiteboard' && (
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold cu-text-primary">
                    Ruang Kerja Visual
                  </h1>
                  <p className="text-sm cu-text-secondary">
                    Geser sticky note di atas kanvas dot-grid. Perubahan tersimpan otomatis.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <select
                    value={wbColorIdx}
                    onChange={(e) => setWbColorIdx(Number(e.target.value))}
                    className="cu-input px-4 py-2 rounded-full text-xs font-semibold"
                  >
                    {NOTE_PALETTE.map((c, i) => (
                      <option key={c.label} value={i}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => {
                      const pal = NOTE_PALETTE[wbColorIdx];
                      updateAccount((p) => ({
                        ...p,
                        notes: [
                          ...(p.notes || []),
                          {
                            id: `n-${Date.now()}`,
                            scope: wbScope,
                            title: 'Catatan Baru',
                            color: pal.color,
                            border: pal.border,
                            text: 'Tulis ide atau catatan diskusi di sini...',
                            x: 32 + (((p.notes || []).length * 24) % 240),
                            y: 32 + (((p.notes || []).length * 18) % 160),
                          },
                        ],
                      }));
                    }}
                    className="cu-btn-accent px-5 py-2.5 rounded-full text-xs font-bold cursor-pointer"
                  >
                    + Sticky Note
                  </button>
                </div>
              </div>

              <div
                ref={boardRef}
                onPointerMove={handleBoardPointerMove}
                onPointerUp={() => setDraggingNote(null)}
                onPointerLeave={() => setDraggingNote(null)}
                className="relative h-[480px] rounded-3xl dot-grid overflow-hidden touch-none shadow-sm"
              >
                {notes.length === 0 && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 pointer-events-none">
                    <p className="text-sm font-semibold cu-text-primary">Kanvas masih kosong</p>
                    <p className="text-xs cu-text-secondary mt-1">
                      Klik tombol &ldquo;+ Sticky Note&rdquo; untuk menambahkan catatan visual pertamamu.
                    </p>
                  </div>
                )}

                {notes.map((note) => (
                  <div
                    key={note.id}
                    style={{
                      left: note.x,
                      top: note.y,
                      backgroundColor: note.color,
                      boxShadow: `0 12px 28px rgba(0,0,0,0.35), inset 0 0 0 1px ${note.border}`,
                    }}
                    className="absolute w-[216px] p-3.5 rounded-2xl select-none text-white"
                  >
                    <div
                      onPointerDown={(e) => handleNotePointerDown(e, note)}
                      className="flex items-center justify-between mb-2 pb-1.5 border-b border-white/15 cursor-grab active:cursor-grabbing gap-1.5"
                    >
                      <GripVertical className="w-3.5 h-3.5 text-white/60 shrink-0" />
                      <input
                        value={note.title}
                        onChange={(e) =>
                          updateAccount((p) => ({
                            ...p,
                            notes: (p.notes || []).map((x) =>
                              x.id === note.id ? { ...x, title: e.target.value } : x
                            ),
                          }))
                        }
                        className="flex-1 min-w-0 bg-transparent font-mono text-[10px] font-bold text-white focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateAccount((p) => ({
                            ...p,
                            notes: (p.notes || []).filter((x) => x.id !== note.id),
                          }))
                        }
                        aria-label="Hapus sticky note"
                        className="text-white/60 hover:text-rose-300 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <textarea
                      rows={3}
                      value={note.text}
                      onChange={(e) =>
                        updateAccount((p) => ({
                          ...p,
                          notes: (p.notes || []).map((x) =>
                            x.id === note.id ? { ...x, text: e.target.value } : x
                          ),
                        }))
                      }
                      className="w-full bg-transparent text-xs text-white focus:outline-none resize-none leading-relaxed"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
    </>
  );
}

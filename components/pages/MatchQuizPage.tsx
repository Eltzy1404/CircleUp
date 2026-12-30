'use client';

import React from 'react';
import { RotateCcw } from 'lucide-react';
import { QUIZ_STEPS } from '@/data/quiz';
import { useApp } from '@/context/CircleUpContext';

export function MatchQuizPage() {
  const {
    activePage,
    setDetailComm,
    quizStep,
    setQuizStep,
    quizAnswers,
    setQuizAnswers,
    updateAccount,
    calculateQuizResult,
    quizResult,
  } = useApp();
  return (
    <>
          {activePage === 'quiz' && (
            <div className="p-6 sm:p-8 rounded-3xl cu-card max-w-2xl mx-auto w-full flex flex-col gap-6 shadow-sm">
              <div className="flex flex-col gap-2">
                <div className="flex justify-between font-mono text-xs font-bold cu-accent-text">
                  <span>Match Quiz</span>
                  <span>{quizResult ? 'Hasil' : `${quizStep + 1}/4`}</span>
                </div>
                {!quizResult && (
                  <div className="h-2 rounded-full cu-subtle overflow-hidden">
                    <div
                      className="h-full bg-[var(--accent)] transition-all"
                      style={{ width: `${((quizStep + 1) / 4) * 100}%` }}
                    />
                  </div>
                )}
              </div>

              {!quizResult ? (
                <>
                  <h2 className="text-xl font-bold cu-text-primary">{QUIZ_STEPS[quizStep].title}</h2>
                  <div className="flex flex-col gap-3">
                    {QUIZ_STEPS[quizStep].options.map((opt) => {
                      const selected = quizAnswers[QUIZ_STEPS[quizStep].id] === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() =>
                            setQuizAnswers((p) => ({ ...p, [QUIZ_STEPS[quizStep].id]: opt.value }))
                          }
                          className={`w-full p-4 rounded-2xl text-left cursor-pointer transition-colors ${
                            selected ? 'cu-accent-badge' : 'cu-subtle hover:cu-elevated'
                          }`}
                        >
                          <div className="font-bold text-sm cu-text-primary">{opt.label}</div>
                          <p className="text-xs cu-text-secondary">{opt.desc}</p>
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex justify-between pt-2">
                    <button
                      type="button"
                      disabled={quizStep === 0}
                      onClick={() => setQuizStep((s) => s - 1)}
                      className="text-xs font-semibold cu-text-secondary disabled:opacity-30 cursor-pointer"
                    >
                      ← Kembali
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (quizStep === 3) calculateQuizResult();
                        else setQuizStep((s) => s + 1);
                      }}
                      className="cu-btn-accent px-6 py-2.5 rounded-full text-xs font-bold cursor-pointer"
                    >
                      {quizStep === 3 ? 'Lihat Hasil' : 'Lanjut →'}
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex flex-col gap-4">
                  <h2 className="text-xl font-bold cu-text-primary">Hasil Rekomendasi Komunitas</h2>
                  {quizResult.slice(0, 4).map((c) => (
                    <div
                      key={c.id}
                      className="p-4 rounded-2xl cu-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-bold cu-text-primary">
                          {c.name}{' '}
                          <span className="font-mono text-xs cu-accent-text ml-1">
                            {c.matchPct}% Cocok
                          </span>
                        </p>
                        <p className="text-xs cu-text-secondary">{c.reasonText}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setDetailComm(c)}
                        className="cu-btn-accent px-4 py-2 rounded-full text-xs font-bold shrink-0 cursor-pointer"
                      >
                        Lihat Detail
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      updateAccount((p) => ({ ...p, quizResult: null }));
                      setQuizStep(0);
                      setQuizAnswers({});
                    }}
                    className="text-xs font-bold cu-accent-text self-start cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 inline mr-1" /> Ulangi Quiz
                  </button>
                </div>
              )}
            </div>
          )}
    </>
  );
}

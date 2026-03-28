'use client'

import { useState } from 'react'

type Props = { open: boolean; onClose: () => void }

export default function UploadModal({ open, onClose }: Props) {
  const [step, setStep] = useState(1)

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: 'rgba(44,31,26,.6)', backdropFilter: 'blur(6px)' }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl p-10 w-[540px] max-w-[95vw] relative shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 bg-[var(--cream)] rounded-full flex items-center justify-center text-[var(--muted)] hover:bg-[var(--blush)] transition-colors text-sm"
        >
          ✕
        </button>

        {/* Step dots */}
        <div className="flex gap-2 mb-8">
          {[1, 2].map((s) => (
            <div
              key={s}
              className={`h-2 rounded-full transition-all duration-300 ${
                s === step ? 'w-6 bg-[var(--rose)]' : s < step ? 'w-2 bg-[var(--blush2)]' : 'w-2 bg-[var(--border)]'
              }`}
            />
          ))}
        </div>

        {step === 1 && (
          <>
            <h2 className="font-serif text-[26px] font-semibold text-[var(--deep)] mb-1">Nova memória</h2>
            <p className="text-[14px] text-[var(--muted)] mb-6 font-light">Guarde esse momento para sempre — juntos.</p>

            <div
              className="border-2 border-dashed border-[var(--blush2)] rounded-2xl p-10 text-center bg-[var(--cream)] mb-4 cursor-pointer hover:border-[var(--rose)] hover:bg-rose-50/30 transition-all"
            >
              <div className="text-4xl mb-3">📸</div>
              <p className="text-[13px] text-[var(--muted)]">
                Arraste fotos aqui ou <strong className="text-[var(--rose)]">clique para selecionar</strong>
              </p>
              <p className="text-[11px] text-[var(--muted)] mt-1 opacity-60">JPG, PNG, HEIC · até 50mb</p>
            </div>

            <input
              className="w-full border border-[var(--border)] rounded-xl px-4 py-3 text-[14px] text-[var(--deep)] outline-none focus:border-[var(--blush2)] transition-colors mb-3 placeholder:text-[var(--muted)] bg-white"
              placeholder="Nome da memória… ex: Nosso Natal 2024"
            />

            <div className="flex gap-3 mt-2">
              <button onClick={onClose} className="flex-1 bg-[var(--cream)] text-[var(--muted)] rounded-xl py-3 text-[14px] hover:bg-[var(--blush)] transition-colors">
                Cancelar
              </button>
              <button onClick={() => setStep(2)} className="flex-[2] bg-[var(--rose)] text-white rounded-xl py-3 text-[14px] font-medium hover:bg-[var(--warm)] transition-colors">
                Continuar →
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="font-serif text-[26px] font-semibold text-[var(--deep)] mb-1">Conte a história</h2>
            <p className="text-[14px] text-[var(--muted)] mb-6 font-light">O contexto é tão importante quanto o momento.</p>

            <textarea
              rows={4}
              className="w-full border border-[var(--border)] rounded-xl px-4 py-3 text-[14px] text-[var(--deep)] outline-none focus:border-[var(--blush2)] transition-colors mb-3 placeholder:text-[var(--muted)] resize-none bg-white"
              placeholder="O que tornou esse momento especial…"
            />
            <input
              type="date"
              className="w-full border border-[var(--border)] rounded-xl px-4 py-3 text-[14px] text-[var(--muted)] outline-none focus:border-[var(--blush2)] transition-colors mb-4 bg-white"
            />

            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="flex-1 bg-[var(--cream)] text-[var(--muted)] rounded-xl py-3 text-[14px] hover:bg-[var(--blush)] transition-colors">
                ← Voltar
              </button>
              <button onClick={onClose} className="flex-[2] bg-[var(--rose)] text-white rounded-xl py-3 text-[14px] font-medium hover:bg-[var(--warm)] transition-colors">
                Salvar memória ♥
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

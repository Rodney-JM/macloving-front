'use client'

import { useState } from 'react'
import Topbar from '@/components/layout/Topbar'
import Lightbox from '@/components/ui/Lightbox'
import { memories, Memory } from '@/lib/data'

const tagColors: Record<string, string> = {
  'Data Especial': 'bg-[var(--rose-light)] text-[var(--rose)]',
  'Viagem':        'bg-emerald-50 text-emerald-700',
  'Celebração':    'bg-amber-50 text-amber-700',
  'Cotidiano':     'bg-sky-50 text-sky-700',
  'Origem':        'bg-[var(--rose-light)] text-[var(--rose)]',
}

export default function Memorias() {
  const [selected, setSelected] = useState<Memory | null>(null)

  return (
    <>
      <Topbar title="Memórias" subtitle="38 memórias especiais" />

      <main className="flex-1 overflow-y-auto p-9">
        {/* Upload zone */}
        <div className="border-2 border-dashed border-[var(--blush2)] rounded-2xl p-12 text-center bg-white mb-8 cursor-pointer hover:border-[var(--rose)] hover:bg-[var(--rose-light)]/20 transition-all group">
          <div className="text-4xl mb-3">📸</div>
          <h3 className="font-serif text-[22px] font-semibold text-[var(--deep)] mb-2">Guardar nova memória</h3>
          <p className="text-[13px] text-[var(--muted)] font-light">
            Arraste fotos ou clique para selecionar do seu dispositivo
          </p>
          <button className="mt-5 inline-flex items-center gap-2 bg-[var(--rose)] text-white rounded-full px-6 py-2.5 text-[13px] font-medium hover:bg-[var(--warm)] transition-colors shadow-sm">
            + Criar memória
          </button>
        </div>

        {/* Section header */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-serif text-[18px] font-semibold text-[var(--deep)]">Todas as memórias</h2>
          <button className="text-[12px] text-[var(--muted)] hover:text-[var(--deep)] transition-colors">
            Ordenar por data ↓
          </button>
        </div>

        {/* Memory cards grid */}
        <div className="grid grid-cols-2 gap-5">
          {memories.map((m) => (
            <div
              key={m.id}
              className="bg-white rounded-2xl border border-[var(--border)] overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              onClick={() => setSelected(m)}
            >
              {/* Image */}
              <div className={`${m.gradient} h-[180px] w-full`} />

              {/* Body */}
              <div className="p-5 pb-4">
                <span className={`inline-block text-[9px] font-medium tracking-wider uppercase rounded-full px-3 py-1 mb-3 ${tagColors[m.tag]}`}>
                  {m.tag}
                </span>
                <h3 className="font-serif text-[19px] font-semibold text-[var(--deep)] mb-2 leading-snug">{m.title}</h3>
                <p className="text-[13px] text-[var(--muted)] leading-relaxed font-light line-clamp-2">{m.description}</p>
              </div>

              {/* Footer */}
              <div className="px-5 py-3 border-t border-[var(--border)] flex items-center justify-between">
                <span className="text-[11px] text-[var(--muted)]">{m.date} · {m.photos} fotos</span>
                <span className="text-[12px] text-[var(--rose)] font-medium">♥ {m.likes}</span>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Lightbox memory={selected} onClose={() => setSelected(null)} />
    </>
  )
}

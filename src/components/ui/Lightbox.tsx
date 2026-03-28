'use client'

import { Memory } from '@/lib/data'

type Props = { memory: Memory | null; onClose: () => void }

const tagColors: Record<string, string> = {
  'Data Especial': 'bg-[var(--rose-light)] text-[var(--rose)]',
  'Viagem':        'bg-emerald-50 text-emerald-700',
  'Celebração':    'bg-amber-50 text-amber-700',
  'Cotidiano':     'bg-sky-50 text-sky-700',
  'Origem':        'bg-[var(--rose-light)] text-[var(--rose)]',
}

export default function Lightbox({ memory, onClose }: Props) {
  if (!memory) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: 'rgba(44,31,26,.88)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <button className="absolute top-5 right-5 w-10 h-10 bg-white/15 hover:bg-white/25 rounded-full flex items-center justify-center text-white text-lg transition-colors">
        ✕
      </button>

      <div
        className="bg-white rounded-3xl overflow-hidden shadow-2xl flex"
        style={{ width: 860, maxWidth: '95vw', maxHeight: '90vh' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image side */}
        <div className={`${memory.gradient} flex-1 flex items-center justify-center min-h-[400px] relative`}>
          <span className="font-serif text-[13px] text-white/60 italic absolute bottom-4 left-4">{memory.title}</span>
        </div>

        {/* Info side */}
        <div className="w-[320px] flex flex-col flex-shrink-0">
          <div className="p-7 border-b border-[var(--border)]">
            <span className={`inline-block text-[10px] font-medium tracking-wider uppercase rounded-full px-3 py-1 mb-3 ${tagColors[memory.tag] || 'bg-[var(--rose-light)] text-[var(--rose)]'}`}>
              {memory.tag}
            </span>
            <h3 className="font-serif text-[21px] font-semibold text-[var(--deep)] leading-snug mb-1">{memory.title}</h3>
            <p className="text-[12px] text-[var(--muted)]">{memory.date} · {memory.photos} fotos</p>
          </div>

          <div className="flex-1 p-7 overflow-y-auto">
            <p className="text-[13px] text-[var(--muted)] leading-relaxed italic border-l-[3px] border-[var(--blush)] pl-4 font-light">
              {memory.description}
            </p>

            <div className="mt-5">
              <p className="text-[10px] font-medium tracking-wider uppercase text-[var(--muted)] mb-3">Adicionada por</p>
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[var(--rose)] flex items-center justify-center text-white text-[11px] font-semibold">A</div>
                <span className="text-[12px] text-[var(--muted)]">Ana Souza · {memory.date}</span>
              </div>
            </div>

            {/* Thumb mini grid */}
            <div className="mt-5">
              <p className="text-[10px] font-medium tracking-wider uppercase text-[var(--muted)] mb-3">Fotos nessa memória</p>
              <div className="grid grid-cols-3 gap-1.5">
                {['gradient-photo-1','gradient-photo-2','gradient-photo-3','gradient-photo-4','gradient-photo-5'].map((g, i) => (
                  <div key={i} className={`${g} rounded-lg h-16`} />
                ))}
                <div className="bg-[var(--cream)] rounded-lg h-16 flex items-center justify-center text-[11px] text-[var(--muted)]">
                  +{memory.photos - 5}
                </div>
              </div>
            </div>
          </div>

          <div className="p-5 border-t border-[var(--border)] flex gap-2">
            <button className="flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2.5 bg-[var(--rose-light)] text-[var(--rose)] text-[13px] hover:bg-[var(--blush)] transition-colors">
              ♥ {memory.likes}
            </button>
            <button className="flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2.5 border border-[var(--border)] text-[var(--muted)] text-[13px] hover:bg-[var(--cream)] transition-colors">
              ✎ Editar
            </button>
            <button className="flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2.5 border border-[var(--border)] text-[var(--muted)] text-[13px] hover:bg-[var(--cream)] transition-colors">
              ⬇ Baixar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

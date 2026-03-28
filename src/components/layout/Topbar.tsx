'use client'

import { useState } from 'react'
import UploadModal from '@/components/ui/UploadModal'

type Props = { title: string; subtitle: string }

export default function Topbar({ title, subtitle }: Props) {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <header className="flex items-center justify-between h-16 px-9 bg-white border-b border-[var(--border)] flex-shrink-0">
        <div className="flex items-center gap-3">
          <h1 className="font-serif text-[20px] font-semibold text-[var(--deep)]">{title}</h1>
          <span className="text-[12px] text-[var(--muted)]">{subtitle}</span>
        </div>

        <div className="flex items-center gap-2.5">
          {/* Search */}
          <div className="flex items-center gap-2 bg-[var(--cream)] border border-[var(--border)] rounded-full px-4 py-2 text-[12px] text-[var(--muted)] cursor-text hover:border-[var(--blush2)] transition-colors">
            <span className="text-[14px]">⌕</span> Buscar memórias…
          </div>

          {/* Upload */}
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 border border-[var(--border)] rounded-full px-4 py-2 text-[12px] text-[var(--muted)] hover:bg-[var(--cream)] hover:text-[var(--deep)] transition-all"
          >
            ⬆ Enviar foto
          </button>

          {/* CTA */}
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 bg-[var(--rose)] text-white rounded-full px-4 py-2 text-[12px] font-medium hover:bg-[var(--warm)] transition-colors shadow-sm"
          >
            + Nova memória
          </button>
        </div>
      </header>

      <UploadModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}

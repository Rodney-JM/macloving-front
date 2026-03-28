'use client'

import { useState } from 'react'
import Topbar from '@/components/layout/Topbar'
import Lightbox from '@/components/ui/Lightbox'
import { galleryPhotos, memories } from '@/lib/data'

const filters = ['Todas (247)', 'Viagens (82)', 'Datas especiais (41)', 'Cotidiano (124)', '2024', '2023']

export default function Galeria() {
  const [active, setActive] = useState(0)
  const [lightbox, setLightbox] = useState<string | null>(null)

  // Group by column for masonry
  const cols = [0, 1, 2, 3].map(c => galleryPhotos.filter(p => p.col === c))

  return (
    <>
      <Topbar title="Galeria" subtitle="247 fotos" />

      <main className="flex-1 overflow-y-auto p-9">
        {/* Toolbar */}
        <div className="flex items-center gap-2 mb-6 flex-wrap">
          {filters.map((f, i) => (
            <button
              key={f}
              onClick={() => setActive(i)}
              className={`rounded-full px-4 py-2 text-[12px] font-medium transition-all ${
                active === i
                  ? 'bg-[var(--rose)] text-white shadow-sm'
                  : 'bg-white border border-[var(--border)] text-[var(--muted)] hover:border-[var(--rose)] hover:text-[var(--rose)]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="grid grid-cols-4 gap-3">
          {cols.map((col, ci) => (
            <div key={ci} className="flex flex-col gap-3">
              {col.map((photo) => (
                <div
                  key={photo.id}
                  className={`${photo.gradient} rounded-2xl relative overflow-hidden cursor-pointer group`}
                  style={{ height: photo.height }}
                  onClick={() => setLightbox(photo.id)}
                >
                  {/* hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* info on hover */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-1 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="text-white text-[11px] font-medium">{photo.label}</p>
                    <p className="text-white/60 text-[9px] mt-0.5">{photo.date}</p>
                  </div>

                  {/* like btn */}
                  <div className="absolute top-2.5 right-2.5 w-7 h-7 bg-white/85 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-white">
                    <span className="text-[var(--rose)] text-[11px]">♥</span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </main>

      <Lightbox
        memory={memories.find(m => m.id === lightbox) ?? null}
        onClose={() => setLightbox(null)}
      />
    </>
  )
}

import Topbar from '@/components/layout/Topbar'
import { timelineEntries } from '@/lib/data'

const tagColors: Record<string, string> = {
  'Data Especial': 'bg-[var(--rose-light)] text-[var(--rose)]',
  'Viagem':        'bg-emerald-50 text-emerald-700',
  'Celebração':    'bg-amber-50 text-amber-700',
  'Cotidiano':     'bg-sky-50 text-sky-700',
  'Origem':        'bg-[var(--rose-light)] text-[var(--rose)]',
}

export default function Timeline() {
  return (
    <>
      <Topbar title="Linha do tempo" subtitle="Desde 14 fev 2022" />

      <main className="flex-1 overflow-y-auto py-10">
        <div className="relative max-w-3xl mx-auto px-8">

          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[var(--border)] -translate-x-1/2" />

          {timelineEntries.map((entry) => (
            <div key={entry.tlId}>
              {/* Year marker */}
              {entry.year && (
                <div className="flex justify-center mb-10 relative z-10">
                  <div className="bg-[var(--deep)] text-white font-serif text-[14px] font-semibold px-5 py-1.5 rounded-full shadow-md">
                    {entry.year}
                  </div>
                </div>
              )}

              {/* Entry */}
              <div className={`flex items-start gap-10 mb-14 ${entry.side === 'right' ? 'flex-row-reverse' : ''}`}>

                {/* Card */}
                <div className="flex-1 flex justify-end">
                  <div
                    className="w-[300px] bg-white rounded-2xl border border-[var(--border)] overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                  >
                    {/* Image */}
                    <div className={`${entry.gradient} h-[140px] relative`}>
                      <div className="absolute bottom-3 left-3 text-white/60 font-serif text-[11px] italic">
                        {entry.date}
                      </div>
                    </div>

                    {/* Body */}
                    <div className="p-5">
                      <span className={`inline-block text-[9px] font-medium tracking-wider uppercase rounded-full px-3 py-1 mb-3 ${tagColors[entry.tag]}`}>
                        {entry.tag}
                      </span>
                      <h3 className="font-serif text-[16px] font-semibold text-[var(--deep)] mb-1.5 leading-snug">
                        {entry.title}
                      </h3>
                      <p className="text-[11px] text-[var(--muted)] leading-relaxed line-clamp-2">
                        {entry.description}
                      </p>
                    </div>

                    {/* Footer */}
                    <div className="px-5 py-3 border-t border-[var(--border)] flex items-center justify-between">
                      <span className="text-[10px] text-[var(--muted)]">📸 {entry.photos} fotos</span>
                      <span className="text-[10px] text-[var(--rose)]">♥ {entry.likes}</span>
                    </div>
                  </div>
                </div>

                {/* Dot */}
                <div className="flex-shrink-0 relative z-10">
                  <div className="w-4 h-4 rounded-full bg-[var(--rose)] ring-[3px] ring-white shadow-md mt-14" />
                </div>

                {/* Empty side */}
                <div className="flex-1" />
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  )
}

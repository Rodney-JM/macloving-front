import Topbar from '@/components/layout/Topbar'
import { specialDates } from '@/lib/data'

export default function Datas() {
  return (
    <>
      <Topbar title="Datas especiais" subtitle="6 datas marcadas" />

      <main className="flex-1 overflow-y-auto p-9">
        <div className="flex items-center justify-between mb-7">
          <h2 className="font-serif text-[18px] font-semibold text-[var(--deep)]">Datas especiais</h2>
          <button className="flex items-center gap-2 bg-[var(--rose)] text-white rounded-full px-5 py-2 text-[13px] font-medium hover:bg-[var(--warm)] transition-colors shadow-sm">
            + Adicionar data
          </button>
        </div>

        <div className="grid grid-cols-3 gap-5">
          {specialDates.map((d) => (
            <div
              key={d.id}
              className={`bg-white rounded-2xl border p-6 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer ${
                d.upcoming
                  ? 'border-[var(--rose)]/30 bg-gradient-to-br from-white to-[var(--rose-light)]/40'
                  : 'border-[var(--border)]'
              }`}
            >
              <span className="text-[28px] block mb-4">{d.icon}</span>
              <h3 className="font-serif text-[17px] font-semibold text-[var(--deep)] mb-1 leading-snug">{d.name}</h3>
              <p className="text-[12px] text-[var(--muted)] mb-4">{d.date}</p>

              <div className="flex items-center gap-2">
                <span
                  className={`text-[11px] font-medium rounded-full px-3 py-1 ${
                    d.upcoming
                      ? 'bg-[var(--rose-light)] text-[var(--rose)]'
                      : 'bg-[var(--cream)] text-[var(--muted)]'
                  }`}
                >
                  {d.upcoming ? `Faltam ${d.daysLabel}` : d.daysLabel}
                </span>
                {d.upcoming && (
                  <span className="text-[10px] text-[var(--rose)] animate-pulse">● em breve</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Anniversary counter */}
        <div className="mt-8 gradient-deep rounded-2xl p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[var(--rose)]/10 -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-16 w-32 h-32 rounded-full bg-[var(--rose)]/8 translate-y-1/2" />

          <p className="text-[11px] font-medium tracking-widest text-[var(--blush)] opacity-65 mb-3">
            CONTADOR DO RELACIONAMENTO
          </p>
          <h3 className="font-serif text-[28px] font-semibold text-white mb-2">
            742 dias juntos ♥
          </h3>
          <p className="text-[13px] text-white/45 mb-6">
            Desde 14 de fevereiro de 2022 · 2 anos e 12 dias
          </p>

          <div className="flex gap-4">
            {[
              ['2', 'anos'],
              ['12', 'dias'],
              ['17.808', 'horas'],
              ['1.068.480', 'minutos'],
            ].map(([n, l]) => (
              <div key={l} className="bg-white/10 rounded-xl px-5 py-3 text-center">
                <p className="font-serif text-[22px] font-semibold text-[var(--blush)] leading-none">{n}</p>
                <p className="text-[9px] text-white/40 mt-1 tracking-wider uppercase">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  )
}

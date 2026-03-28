import Topbar from '@/components/layout/Topbar'
import { stats, memories, activities } from '@/lib/data'

export default function Dashboard() {
  return (
    <>
      <Topbar title="Início" subtitle="Bem-vinda de volta, Ana ♥" />

      <main className="flex-1 overflow-y-auto p-9">

        {/* Stats */}
        <div className="grid grid-cols-4 gap-5 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="bg-white rounded-2xl p-6 border border-[var(--border)] hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
              <span className="text-xl block mb-3">{s.icon}</span>
              <p className="font-serif text-[32px] font-semibold text-[var(--deep)] leading-none mb-1">{s.value}</p>
              <p className="text-[11px] text-[var(--muted)]">{s.label}</p>
              <p className="text-[11px] text-[var(--rose)] mt-1.5 font-medium">{s.delta}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-[1fr_400px] gap-6">

          {/* Left — recent memories */}
          <div>
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-serif text-[18px] font-semibold text-[var(--deep)]">Memórias recentes</h2>
              <a href="/galeria" className="text-[12px] text-[var(--rose)] font-medium hover:underline">Ver todas →</a>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {memories.slice(0, 6).map((m, i) => (
                <div
                  key={m.id}
                  className={`${m.gradient} rounded-2xl relative overflow-hidden cursor-pointer group`}
                  style={{ height: 148 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all">
                    <p className="text-white text-[11px] font-medium">{m.title}</p>
                    <p className="text-white/60 text-[9px] mt-0.5">{m.date}</p>
                  </div>
                  {/* pill */}
                  <div className="absolute bottom-2.5 left-2.5 bg-white/72 backdrop-blur-sm rounded-full px-2.5 py-1 group-hover:opacity-0 transition-opacity">
                    <span className="text-[var(--warm)] text-[9px] font-medium">{m.title.split('—')[0].trim()}</span>
                  </div>
                  {/* like */}
                  <div className="absolute top-2.5 right-2.5 w-7 h-7 bg-white/85 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-[var(--rose)] text-[11px]">♥</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Milestone card */}
            <div className="gradient-deep rounded-2xl p-6 mt-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-[var(--rose)]/15 -translate-y-1/2 translate-x-1/2" />
              <p className="text-[10px] font-medium tracking-widest text-[var(--blush)] opacity-65 mb-2">PRÓXIMA DATA ESPECIAL</p>
              <h3 className="font-serif text-[18px] font-semibold text-white mb-1">2 anos e meio juntos 🎉</h3>
              <p className="text-[11px] text-white/45 mb-5">Uma data importante está chegando.</p>
              <div className="flex gap-3">
                {[['12','DIAS'],['04','HRS'],['33','MIN']].map(([n,l]) => (
                  <div key={l} className="bg-white/10 rounded-xl px-4 py-3 text-center">
                    <p className="font-serif text-[22px] font-semibold text-[var(--blush)] leading-none">{n}</p>
                    <p className="text-[9px] text-white/40 mt-1 tracking-wider">{l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — activity */}
          <div>
            {/* Partner online */}
            <div className="bg-[var(--cream)] border border-[var(--border)] rounded-2xl px-5 py-4 flex items-center gap-3 mb-5">
              <div className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0 shadow-[0_0_0_3px_rgba(74,222,128,0.2)]" />
              <div>
                <p className="text-[13px] text-[var(--deep)] font-medium">Pedro está online agora</p>
                <p className="text-[11px] text-[var(--muted)]">Adicionou 2 fotos há 20 min</p>
              </div>
            </div>

            <h2 className="font-serif text-[18px] font-semibold text-[var(--deep)] mb-4">Atividade recente</h2>

            <div className="flex flex-col">
              {activities.map((a, i) => (
                <div key={i} className={`flex gap-3 py-3.5 ${i < activities.length - 1 ? 'border-b border-[var(--border)]' : ''}`}>
                  <div className="w-2 h-2 rounded-full bg-[var(--rose)] mt-1.5 flex-shrink-0" />
                  <div>
                    <p className="text-[12px] text-[var(--deep)]">
                      <strong className="font-medium">{a.who}</strong> {a.action}
                    </p>
                    <p className="text-[11px] text-[var(--muted)] mt-0.5">{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  )
}

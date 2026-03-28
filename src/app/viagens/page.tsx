import Topbar from '@/components/layout/Topbar'

export default function Viagens() {
  return (
    <>
      <Topbar title="Viagens" subtitle="8 viagens juntos" />
      <main className="flex-1 overflow-y-auto p-9 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🌍</div>
          <h2 className="font-serif text-[28px] font-semibold text-[var(--deep)] mb-2">Em breve</h2>
          <p className="text-[14px] text-[var(--muted)] font-light">Suas viagens vão aparecer aqui.</p>
        </div>
      </main>
    </>
  )
}

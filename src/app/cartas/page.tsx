import Topbar from '@/components/layout/Topbar'

export default function Cartas() {
  return (
    <>
      <Topbar title="Cartas de amor" subtitle="Espaço íntimo para vocês dois" />
      <main className="flex-1 overflow-y-auto p-9 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">✉️</div>
          <h2 className="font-serif text-[28px] font-semibold text-[var(--deep)] mb-2">Em breve</h2>
          <p className="text-[14px] text-[var(--muted)] font-light">Cartas e mensagens especiais para guardar.</p>
        </div>
      </main>
    </>
  )
}

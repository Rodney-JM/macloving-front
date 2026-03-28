'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

const navSections = [
  {
    label: 'PRINCIPAL',
    items: [
      { icon: '⌂', name: 'Início',         href: '/dashboard' },
      { icon: '◻', name: 'Galeria',        href: '/galeria' },
      { icon: '◈', name: 'Linha do tempo', href: '/timeline' },
      { icon: '✦', name: 'Memórias',       href: '/memorias', badge: '3' },
    ],
  },
  {
    label: 'ORGANIZAR',
    items: [
      { icon: '◷', name: 'Datas especiais', href: '/datas' },
      { icon: '⊕', name: 'Viagens',         href: '/viagens' },
    ],
  },
  {
    label: 'CASAL',
    items: [
      { icon: '✉', name: 'Cartas de amor', href: '/cartas' },
    ],
  },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex flex-col w-[260px] flex-shrink-0 h-screen bg-white border-r border-[var(--border)]">

      {/* Logo */}
      <div className="px-7 py-[22px] border-b border-[var(--border)] flex-shrink-0">
        <span className="font-serif text-[21px] font-semibold text-[var(--deep)]">
          Together<span className="text-[var(--rose)]">.</span>
        </span>
      </div>

      {/* Couple card */}
      <div className="mx-4 mt-5 rounded-2xl p-[18px] gradient-blush relative overflow-hidden flex-shrink-0">
        <span className="absolute right-4 top-3 text-[38px] text-[var(--rose)] opacity-20 leading-none select-none">♥</span>

        <div className="flex mb-3">
          <div className="w-9 h-9 rounded-full bg-[var(--rose)] flex items-center justify-center text-white text-sm font-semibold">A</div>
          <div className="w-9 h-9 rounded-full bg-[var(--warm)] flex items-center justify-center text-white text-sm font-semibold -ml-2.5 ring-2 ring-white">P</div>
        </div>

        <p className="font-serif text-[15px] font-semibold text-[var(--deep)]">Ana & Pedro</p>
        <p className="text-[10px] text-[var(--warm)] mt-0.5">Juntos desde 14 fev 2022</p>

        <div className="flex gap-2 mt-3">
          <span className="bg-white/65 text-[var(--warm)] text-[10px] font-medium rounded-full px-2.5 py-1">
            ♥ 247 memórias
          </span>
          <span className="bg-white/65 text-[var(--warm)] text-[10px] font-medium rounded-full px-2.5 py-1">
            🌍 8 viagens
          </span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-2 mt-1">
        {navSections.map((sec) => (
          <div key={sec.label} className="mb-1">
            <p className="text-[10px] font-medium text-[var(--muted)] tracking-widest px-4 pt-4 pb-2">
              {sec.label}
            </p>
            {sec.items.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + '/')
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={clsx(
                    'flex items-center gap-3 px-4 py-[10px] rounded-xl text-[13px] transition-all duration-150 mb-0.5',
                    active
                      ? 'bg-[var(--rose-light)] text-[var(--rose)] font-medium'
                      : 'text-[var(--muted)] hover:bg-[var(--cream)] hover:text-[var(--deep)]'
                  )}
                >
                  <span className="w-5 text-center text-[15px]">{item.icon}</span>
                  <span className="flex-1">{item.name}</span>
                  {'badge' in item && item.badge && (
                    <span className="bg-[var(--rose)] text-white text-[10px] font-semibold rounded-full px-2 py-0.5 leading-none">
                      {item.badge}
                    </span>
                  )}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      {/* User row */}
      <div className="px-3 pb-6 pt-3 border-t border-[var(--border)] flex-shrink-0">
        <button className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl hover:bg-[var(--cream)] transition-colors">
          <div className="w-8 h-8 rounded-full bg-[var(--rose)] flex items-center justify-center text-white text-[13px] font-semibold flex-shrink-0">A</div>
          <div className="text-left">
            <p className="text-[13px] font-medium text-[var(--deep)]">Ana Souza</p>
            <p className="text-[11px] text-[var(--muted)]">Plano Gratuito</p>
          </div>
          <span className="ml-auto text-[var(--muted)] text-lg">⋯</span>
        </button>
      </div>
    </aside>
  )
}

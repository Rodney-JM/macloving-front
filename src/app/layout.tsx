import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Together — Seu álbum de casal',
  description: 'O álbum compartilhado feito para vocês dois.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}

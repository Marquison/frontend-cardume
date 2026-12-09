import { useState, type ReactNode } from 'react'
import { useStore } from '../store'
import type { Screen } from '../types'
import { Logo, Seaweed } from './Brand'

export function Layout({ children }: { children: ReactNode }) {
  const { user, screen, go, logout, toasts, events, groups } = useStore()
  const [open, setOpen] = useState(false)
  if (!user) return <>{children}</>

  const pendingCount = events.filter(
    (e) => e.status === 'pendente' && (user.role === 'admin' || groups.find((g) => g.id === e.groupId)?.managerIds.includes(user.id)),
  ).length
  const isManager = user.role !== 'aluno'

  const links: { label: string; to: Screen; show: boolean; badge?: number }[] = [
    { label: 'Eventos', to: { name: 'home' }, show: true },
    { label: 'Meus eventos', to: { name: 'mine' }, show: true },
    { label: 'Moderação', to: { name: 'moderation' }, show: isManager, badge: pendingCount },
    { label: 'Grupos', to: { name: 'groups' }, show: user.role === 'admin' },
  ]
  const active = (s: Screen) => screen.name === s.name || (s.name === 'home' && (screen.name === 'detail' || screen.name === 'form'))

  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-deep sticky top-0 z-40 text-white">
        <div className="mx-auto flex max-w-6xl items-center gap-8 px-6 py-4">
          <button onClick={() => go({ name: 'home' })} className="flex items-center gap-3 text-left leading-tight">
            <Logo className="h-12 w-16" text={false} />
            <span>
              <span className="block text-xs font-semibold text-lavender">Aquário UFPB</span>
              <span className="font-display text-xl font-semibold">Cardume</span>
            </span>
          </button>
          <nav className="ml-2 hidden flex-1 items-center gap-1 md:flex">
            {links
              .filter((l) => l.show)
              .map((l) => (
                <button
                  key={l.label}
                  onClick={() => go(l.to)}
                  className={`flex items-center gap-2 border-b-2 px-3 py-1.5 text-sm font-semibold transition ${active(l.to) ? 'border-lavender text-white' : 'border-transparent text-slate-300 hover:text-white'}`}
                >
                  {l.label}
                  {!!l.badge && <span className="rounded-full bg-lavender px-1.5 text-xs font-bold text-abyss">{l.badge}</span>}
                </button>
              ))}
          </nav>
          <div className="ml-auto flex items-center gap-3">
            <div className="hidden text-right leading-tight sm:block">
              <p className="text-sm font-semibold">{user.name}</p>
              <p className="text-xs capitalize text-lavender">{user.role}</p>
            </div>
            <button onClick={() => go({ name: 'preferences' })} aria-label="Notificações" title="Notificações por e-mail" className={`rounded p-1.5 hover:bg-white/10 ${screen.name === 'preferences' ? 'text-brand' : 'text-sky'}`}>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0" /></svg>
            </button>
            <button onClick={logout} className="rounded px-2 py-1 text-xs font-medium text-slate-300 hover:bg-white/10">
              Sair
            </button>
            <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
              ☰
            </button>
          </div>
        </div>
        {open && (
          <nav className="flex flex-col border-t border-white/10 px-4 py-2 md:hidden">
            {links
              .filter((l) => l.show)
              .map((l) => (
                <button
                  key={l.label}
                  onClick={() => {
                    go(l.to)
                    setOpen(false)
                  }}
                  className="py-2 text-left text-sm text-slate-200"
                >
                  {l.label} {!!l.badge && `(${l.badge})`}
                </button>
              ))}
          </nav>
        )}
        <div className="h-1 bg-gradient-to-r from-brand via-purple to-lavender" />
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-14">{children}</main>

      <footer className="bg-deep relative overflow-hidden pb-6 pt-16 text-center text-xs text-lavender">
        <Seaweed className="absolute -bottom-2 left-4 w-20" />
        <Seaweed className="absolute -bottom-2 right-4 w-16" flip />
        Cardume Events Hub · Aquário UFPB 
      </footer>

      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
        {toasts.map((t) => (
          <div key={t.id} className="rounded-lg border-l-4 border-lavender bg-abyss px-4 py-3 text-sm font-semibold text-white shadow-lg">
            {t.message}
          </div>
        ))}
      </div>
    </div>
  )
}

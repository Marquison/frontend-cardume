import { useState, type ReactNode } from 'react'
import { useStore } from '../store'
import type { Screen } from '../types'
import { Logo, Waves } from './Brand'

/** Avisos flutuantes. Fica fora do Layout para aparecer também na tela de login. */
export function Toasts() {
  const { toasts } = useStore()
  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="fade-up rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 shadow-lg">
          {t.message}
        </div>
      ))}
    </div>
  )
}

const ROLE_LABEL = { visitante: 'Sem login', aluno: 'Aluno', gestor: 'Gestor', admin: 'Admin' } as const

export function Layout({ children }: { children: ReactNode }) {
  const { user, screen, underlay, go, logout, events, groups } = useStore()
  const [open, setOpen] = useState(false)
  if (!user) return <>{children}</>

  const pendingCount = events.filter(
    (e) => e.status === 'pendente' && (user.role === 'admin' || groups.find((g) => g.id === e.groupId)?.managerIds.includes(user.id)),
  ).length
  const isManager = user.role === 'gestor' || user.role === 'admin'
  const isVisitor = user.role === 'visitante'

  const allLinks: { label: string; to: Screen; show: boolean; badge?: number }[] = [
    { label: 'Eventos', to: { name: 'home' }, show: true },
    { label: 'Calendário', to: { name: 'calendar' }, show: true },
    { label: 'Meus eventos', to: { name: 'mine' }, show: !isVisitor },
    { label: 'Moderação', to: { name: 'moderation' }, show: isManager, badge: pendingCount },
    { label: 'Grupos', to: { name: 'groups' }, show: user.role === 'admin' },
  ]
  const links = allLinks.filter((l) => l.show)
  // Com o detalhe aberto, o menu destaca a tela que está por baixo dele
  const current = screen.name === 'detail' ? underlay : screen
  const active = (s: Screen) => current.name === s.name || (s.name === 'home' && current.name === 'form')

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:gap-8 sm:px-6">
          <button onClick={() => go({ name: 'home' })} aria-label="Início">
            <Logo />
          </button>
          <nav className="hidden flex-1 items-center gap-6 md:flex">
            {links.map((l) => (
              <button
                key={l.label}
                onClick={() => go(l.to)}
                className={`flex items-center gap-2 text-sm font-medium uppercase transition-colors ${active(l.to) ? 'text-aquario-light' : 'text-slate-800 hover:text-blue-500'}`}
              >
                {l.label}
                {!!l.badge && <span className="rounded-full bg-aquario px-1.5 text-xs font-semibold text-white">{l.badge}</span>}
              </button>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <div className="mr-1 hidden text-right leading-tight sm:block">
              <p className="text-sm font-medium">{user.name}</p>
              <p className="text-xs text-slate-500">{ROLE_LABEL[user.role]}</p>
            </div>
            {!isVisitor && (
            <button
              onClick={() => go({ name: 'preferences' })}
              aria-label="Notificações"
              title="Notificações por e-mail"
              className={`rounded-md p-2 transition-colors hover:bg-slate-100 ${screen.name === 'preferences' ? 'text-aquario-light' : 'text-slate-600'}`}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0" /></svg>
            </button>
            )}
            <button onClick={logout} title="Voltar à escolha de perfil da demonstração" className="whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
              Trocar<span className="hidden sm:inline"> perfil</span>
            </button>
            <button className="rounded-md p-2 text-slate-800 md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </button>
          </div>
        </div>
        {open && (
          <nav className="flex flex-col border-t border-slate-200 px-6 py-2 md:hidden">
            {links.map((l) => (
              <button
                key={l.label}
                onClick={() => {
                  go(l.to)
                  setOpen(false)
                }}
                className={`py-2 text-left text-sm font-medium uppercase ${active(l.to) ? 'text-aquario-light' : 'text-slate-800'}`}
              >
                {l.label} {!!l.badge && `(${l.badge})`}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">{children}</main>

      <footer className="mt-10">
        <Waves shape="seafloor" className="-mb-px h-12 text-aquario" />
        <div className="bg-aquario text-sky-100">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 pb-8 pt-4 text-sm">
            <div>
              <Logo light />
              <p className="mt-3 max-w-sm text-sky-100/80">Feito por estudantes, para estudantes do Centro de Informática da UFPB.</p>
            </div>
            <p className="text-sky-100/70">Cardume Events Hub · módulo de eventos do Aquário</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

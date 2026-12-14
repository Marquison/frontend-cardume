import { useMemo, useState } from 'react'
import { useStore, isEnded } from '../store'
import { CATEGORIES } from '../types'
import { EventCard } from '../components/EventCard'
import { Button, Empty, inputCls } from '../components/ui'
import { Fish, Waves } from '../components/Brand'
import { Puffer } from '../components/Mascots'
import { toDateInput } from '../utils'

export function Home() {
  const { events, groups, go, user } = useStore()
  const [tab, setTab] = useState<'proximos' | 'encerrados'>('proximos')
  const [draft, setDraft] = useState('')
  const [q, setQ] = useState('')
  const [date, setDate] = useState('')
  const [type, setType] = useState('')
  const [group, setGroup] = useState('')

  const filtered = useMemo(() => {
    return events
      .filter((e) => e.status === 'aprovado') // RN01
      .filter((e) => (tab === 'encerrados' ? isEnded(e) : !isEnded(e)))
      .filter((e) => e.title.toLowerCase().includes(q.toLowerCase()))
      .filter((e) => !date || toDateInput(e.start) >= date)
      .filter((e) => !type || e.category === type)
      .filter((e) => !group || e.groupId === group)
      .sort((a, b) => (tab === 'proximos' ? a.start.localeCompare(b.start) : b.start.localeCompare(a.start)))
  }, [events, tab, q, date, type, group])

  const hasFilter = q || date || type || group
  const clear = () => {
    setQ('')
    setDraft('')
    setDate('')
    setType('')
    setGroup('')
  }

  return (
    <>
      <section className="relative -mx-6 -mt-12 mb-12 overflow-hidden bg-aquario text-white sm:mx-0 sm:mt-0 sm:rounded-t-xl">
        <span className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-sky-300/10" aria-hidden />
        <span className="pointer-events-none absolute bottom-6 right-40 h-28 w-28 rounded-full bg-sky-200/10" aria-hidden />
        <Fish className="pointer-events-none absolute right-10 top-1/2 hidden h-40 w-56 -translate-y-1/2 opacity-15 md:block" color="#c8e6fa" />
        <div className="relative z-10 max-w-xl px-8 pb-20 pt-12 sm:px-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-sky-200">Cardume · Centro de Informática</p>
          <h1 className="mt-2 text-4xl font-bold sm:text-5xl">Eventos do CI</h1>
          <p className="mt-4 leading-relaxed text-sky-100">Palestras, minicursos e maratonas dos grupos do CI, todos em um só lugar.</p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm text-sky-100">
            <span className="rounded-lg border border-white/15 bg-white/10 px-4 py-2">
              <strong className="mr-1 text-xl font-semibold text-white">{events.filter((e) => e.status === 'aprovado' && !isEnded(e)).length}</strong> próximos
            </span>
            <span className="rounded-lg border border-white/15 bg-white/10 px-4 py-2">
              <strong className="mr-1 text-xl font-semibold text-white">{groups.length}</strong> grupos
            </span>
          </div>
        </div>
        <Waves className="absolute inset-x-0 -bottom-px h-10 text-slate-50" />
      </section>

      <form
        className="mb-4 flex gap-3"
        onSubmit={(e) => {
          e.preventDefault()
          setQ(draft)
        }}
      >
        <input className={`${inputCls} flex-1`} placeholder="Nome do evento" value={draft} onChange={(e) => setDraft(e.target.value)} aria-label="Buscar" />
        <Button type="submit" variant="secondary">
          Buscar
        </Button>
        {user?.role !== 'visitante' && (
          <Button type="button" onClick={() => go({ name: 'form' })}>
            + Novo evento
          </Button>
        )}
      </form>

      <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_auto] lg:items-center">
        <label className="flex items-center gap-3 whitespace-nowrap text-sm font-medium text-slate-600">
          A partir de
          <input className={inputCls} type="date" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Data" />
        </label>
        <select className={inputCls} value={type} onChange={(e) => setType(e.target.value)} aria-label="Tipo">
          <option value="">Tipo</option>
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select className={inputCls} value={group} onChange={(e) => setGroup(e.target.value)} aria-label="Grupo">
          <option value="">Grupo</option>
          {groups.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
        <Button variant="ghost" onClick={clear} disabled={!hasFilter}>
          Remover filtros
        </Button>
      </div>

      <div className="mb-8 flex gap-2 border-b border-slate-200">
        {(['proximos', 'encerrados'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`-mb-px border-b-2 px-4 py-2 text-sm font-medium transition-colors ${tab === t ? 'border-aquario-light text-aquario' : 'border-transparent text-slate-500 hover:text-slate-900'}`}
          >
            {t === 'proximos' ? 'Próximos' : 'Encerrados'}
          </button>
        ))}
      </div>

      <p className="mb-5 text-sm text-slate-500">
        {filtered.length} {filtered.length === 1 ? 'evento' : 'eventos'}
      </p>
      {filtered.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((e) => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>
      ) : (
        <Empty>
          <Puffer className="mx-auto mb-3 w-20" />
          Nenhum evento encontrado com esses filtros.
        </Empty>
      )}
    </>
  )
}

import { useMemo, useState } from 'react'
import { useStore, isEnded } from '../store'
import { CATEGORIES } from '../types'
import { EventCard } from '../components/EventCard'
import { Button, Empty, inputCls } from '../components/ui'
import { Bubbles, Seaweed } from '../components/Brand'
import { Angel, LongFish, Puffer } from '../components/Mascots'
import { toDateInput } from '../utils'

export function Home() {
  const { events, groups, go } = useStore()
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
      <section className="bg-deep relative -mx-6 -mt-14 mb-14 overflow-hidden px-8 pb-16 pt-14 text-white sm:mx-0 sm:mt-0 sm:rounded-2xl sm:px-12">
        <div className="relative z-10 max-w-lg">
          <p className="text-sm font-semibold text-lavender">Centro de Informática · UFPB</p>
          <h1 className="mt-2 text-5xl font-semibold">Eventos do CI</h1>
          <p className="mt-4 text-slate-300">Palestras, minicursos e maratonas dos grupos do CI, todos em um só lugar.</p>
          <div className="mt-6 flex gap-6 text-sm">
            <span>
              <strong className="font-display text-2xl text-brand">{events.filter((e) => e.status === 'aprovado' && !isEnded(e)).length}</strong> próximos
            </span>
            <span>
              <strong className="font-display text-2xl text-lavender">{groups.length}</strong> grupos
            </span>
          </div>
        </div>
        <Puffer className="bob absolute right-[34%] top-10 hidden w-24 lg:block" />
        <Angel className="bob absolute right-[8%] top-8 hidden w-28 md:block [animation-delay:-2s]" />
        <LongFish className="bob absolute bottom-10 right-[16%] hidden w-44 md:block [animation-delay:-1s]" />
        <Bubbles />
        <Seaweed className="absolute -bottom-2 right-0 w-28" flip />
        <Seaweed className="absolute -bottom-2 left-[42%] hidden w-24 lg:block" />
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
          BUSCAR
        </Button>
        <Button type="button" onClick={() => go({ name: 'form' })}>
          + Novo evento
        </Button>
      </form>

      <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_auto] lg:items-center">
        <label className="flex items-center gap-3 whitespace-nowrap font-sans text-sm font-semibold text-slate-500">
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
          REMOVER FILTROS
        </Button>
      </div>

      <div className="mb-8 flex gap-2 border-b-2 border-slate-200">
        {(['proximos', 'encerrados'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`-mb-px border-b-2 px-4 py-2 text-sm font-semibold transition ${tab === t ? 'border-purple text-purple-dark' : 'border-transparent text-slate-500 hover:text-navy'}`}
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

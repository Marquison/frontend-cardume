import { useMemo, useState } from 'react'
import { useStore, isEnded } from '../store'
import { CATEGORY_COLOR, fmtTime, toDateInput } from '../utils'
import type { CardumeEvent } from '../types'
import { Button, Modal } from '../components/ui'
import { Waves } from '../components/Brand'
import { Angel, LongFish, Puffer } from '../components/Mascots'

const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

// Adesivos: o personagem e a inclinação variam pelo dia, nunca pela quantidade de eventos
const STICKERS = [Puffer, Angel, LongFish]
const TILTS = ['-rotate-6', 'rotate-3', '-rotate-3', 'rotate-6', '-rotate-12', 'rotate-12']

const pad = (n: number) => String(n).padStart(2, '0')
const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

export function Calendar() {
  const { events, groups, go, screen, user } = useStore()
  const [today] = useState(() => new Date()) // fixado ao abrir a tela
  const todayKey = toDateInput(today.toISOString())
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1))
  const [openDay, setOpenDay] = useState<string | null>(null)

  // Só eventos aprovados, como na vitrine (RN01); encerrados continuam nos dias passados
  const byDay = useMemo(() => {
    const map = new Map<string, CardumeEvent[]>()
    for (const e of events.filter((x) => x.status === 'aprovado')) {
      const k = toDateInput(e.start)
      map.set(k, [...(map.get(k) ?? []), e])
    }
    for (const list of map.values()) list.sort((a, b) => a.start.localeCompare(b.start))
    return map
  }, [events])

  const y = month.getFullYear()
  const m = month.getMonth()
  const daysInMonth = new Date(y, m + 1, 0).getDate()
  const lead = new Date(y, m, 1).getDay()
  const cells: (number | null)[] = [...Array<null>(lead).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)]
  while (cells.length % 7) cells.push(null)
  const keyOf = (d: number) => `${y}-${pad(m + 1)}-${pad(d)}`

  const isCurrentMonth = y === today.getFullYear() && m === today.getMonth()
  const shift = (n: number) => setMonth(new Date(y, m + n, 1))
  const monthName = capitalize(month.toLocaleDateString('pt-BR', { month: 'long' }))

  const dayEvents = openDay ? (byDay.get(openDay) ?? []) : []
  const dayTitle = openDay
    ? capitalize(new Date(`${openDay}T12:00:00`).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }))
    : ''

  return (
    <>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {/* Cabeçalho do mês */}
        <header className="relative overflow-hidden bg-aquario px-6 pb-14 pt-8 text-white sm:px-10">
          <span className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-sky-300/10" aria-hidden />
          <div className="relative z-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-sky-200">Calendário de eventos</p>
              <h1 className="mt-1 text-4xl font-bold sm:text-5xl">
                {monthName} <span className="font-medium text-sky-200">{y}</span>
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setMonth(new Date(today.getFullYear(), today.getMonth(), 1))}
                disabled={isCurrentMonth}
                className="h-10 rounded-md border border-white/15 bg-white/10 px-4 text-sm font-medium transition-colors hover:bg-white/20 disabled:opacity-40"
              >
                Hoje
              </button>
              <NavButton label="Mês anterior" onClick={() => shift(-1)} d="M15 18l-6-6 6-6" />
              <NavButton label="Próximo mês" onClick={() => shift(1)} d="M9 18l6-6-6-6" />
            </div>
          </div>
          <Waves className="absolute inset-x-0 -bottom-px h-8 text-white" />
        </header>

        {/* Grade do mês */}
        <div className="p-3 sm:p-6">
          <div className="mb-2 grid grid-cols-7 gap-1.5 sm:gap-3">
            {WEEKDAYS.map((w, i) => (
              <p key={w} className={`text-center text-xs font-semibold uppercase tracking-wider ${i === 0 || i === 6 ? 'text-aquario-light' : 'text-slate-400'}`}>
                {w}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5 sm:gap-3">
            {cells.map((d, i) => {
              if (d === null) return <div key={`vazio-${i}`} aria-hidden />
              const k = keyOf(d)
              const has = byDay.has(k)
              const isToday = k === todayKey
              const isPast = k < todayKey
              const weekend = i % 7 === 0 || i % 7 === 6
              const base = `relative flex min-h-16 flex-col rounded-lg border p-1.5 text-left sm:min-h-32 sm:p-3 ${weekend ? 'bg-aquario-mist/40' : 'bg-white'} ${isToday ? 'border-aquario-light ring-2 ring-aquario-light/30' : 'border-slate-200'}`
              const number = (
                <span
                  className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold sm:h-8 sm:w-8 sm:text-sm ${isToday ? 'bg-aquario text-white' : isPast ? 'text-slate-400' : 'text-slate-700'}`}
                >
                  {d}
                </span>
              )
              // Dia sem evento também abre o modal, com estado vazio (RI-021; achado do P3 no VAL-004)
              if (!has)
                return (
                  <button
                    key={k}
                    onClick={() => setOpenDay(k)}
                    aria-label={`${d} de ${monthName}: nenhum evento`}
                    className={`transition-colors hover:border-aquario-foam focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aquario ${base}`}
                  >
                    {number}
                  </button>
                )

              const Sticker = STICKERS[(Math.imul(d, 0x9e3779b1) >>> 0) % STICKERS.length] // embaralha os personagens entre os dias
              return (
                <button
                  key={k}
                  onClick={() => setOpenDay(k)}
                  aria-label={`${d} de ${monthName}: ver eventos do dia`}
                  className={`group transition-all hover:-translate-y-0.5 hover:border-aquario-foam hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aquario ${base}`}
                >
                  {number}
                  <span
                    className={`absolute bottom-1 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border-2 border-white bg-aquario-mist shadow-[0_3px_8px_rgba(14,58,108,0.25)] transition-transform group-hover:rotate-0 group-hover:scale-110 sm:bottom-3 sm:left-auto sm:right-3 sm:h-16 sm:w-16 sm:translate-x-0 sm:border-[3px] ${TILTS[d % TILTS.length]} ${isPast ? 'opacity-60 grayscale-[40%]' : ''}`}
                    aria-hidden
                  >
                    <Sticker className="w-[78%]" />
                  </span>
                </button>
              )
            })}
          </div>

          <p className="mt-5 flex items-center gap-2 text-sm text-slate-500">
            <span className="flex h-6 w-6 -rotate-6 items-center justify-center rounded-full border-2 border-white bg-aquario-mist shadow" aria-hidden>
              <Puffer className="w-[78%]" />
            </span>
            Dias com adesivo têm eventos. Clique para ver quais.
          </p>
        </div>
      </div>

      {/* Escondido enquanto o detalhe de um evento está aberto; reaparece ao fechar o detalhe */}
      {openDay && screen.name !== 'detail' && (
        <Modal title={dayTitle} onClose={() => setOpenDay(null)}>
          {dayEvents.length === 0 && (
            <div className="py-4 text-center">
              <p className="text-sm text-slate-600">Nenhum evento neste dia.</p>
              {user?.role !== 'visitante' && openDay >= todayKey && (
                <Button className="mt-4" onClick={() => go({ name: 'form' })}>
                  + Propor um evento
                </Button>
              )}
            </div>
          )}
          {dayEvents.length > 0 && (
          <p className="-mt-2 mb-4 text-sm text-slate-500">
            {dayEvents.length} {dayEvents.length === 1 ? 'evento' : 'eventos'} neste dia
          </p>
          )}
          <ul className="max-h-[60vh] space-y-2 overflow-y-auto">
            {dayEvents.map((e) => {
              const ended = isEnded(e)
              return (
                <li key={e.id}>
                  <button
                    onClick={() => go({ name: 'detail', id: e.id })}
                    className="group flex w-full items-stretch gap-3 rounded-lg border border-slate-200 p-3 text-left transition-colors hover:border-aquario-foam hover:bg-aquario-mist/40"
                  >
                    <span className={`w-1 shrink-0 rounded-full ${ended ? 'bg-slate-300' : CATEGORY_COLOR[e.category].bg}`} aria-hidden />
                    <span className="w-12 shrink-0 text-sm font-semibold text-aquario">
                      {fmtTime(e.start)}
                      <span className="block text-xs font-normal text-slate-400">{fmtTime(e.end)}</span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block text-xs font-semibold uppercase tracking-wider ${ended ? 'text-slate-400' : CATEGORY_COLOR[e.category].text}`}>
                        {e.category}
                        {ended && ' · encerrado'}
                      </span>
                      <span className="mt-0.5 block font-semibold leading-snug text-slate-900">{e.title}</span>
                      <span className="mt-1 block text-sm text-slate-500">
                        {groups.find((g) => g.id === e.groupId)?.name} · {e.location}
                      </span>
                    </span>
                    <svg viewBox="0 0 16 10" className="mt-1 h-2.5 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-1 group-hover:text-aquario-light" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M1 5h13M10 1l4 4-4 4" />
                    </svg>
                  </button>
                </li>
              )
            })}
          </ul>
        </Modal>
      )}
    </>
  )
}

function NavButton({ label, onClick, d }: { label: string; onClick: () => void; d: string }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className="flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-white/10 transition-colors hover:bg-white/20"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={d} />
      </svg>
    </button>
  )
}

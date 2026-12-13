import { useStore, isEnded } from '../store'
import { CATEGORY_COLOR, dayNum, fmtTime, monthShort } from '../utils'
import type { CardumeEvent } from '../types'

export function EventCard({ event }: { event: CardumeEvent }) {
  const { go, groups, interests } = useStore()
  const group = groups.find((g) => g.id === event.groupId)
  const ended = isEnded(event)
  const color = CATEGORY_COLOR[event.category]

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-aquario-foam hover:shadow-md">
      <div className="flex flex-1 gap-5 p-6">
        <div className={`flex h-[4.5rem] w-16 shrink-0 flex-col items-center justify-center rounded-lg text-white ${ended ? 'bg-slate-400' : color.bg}`}>
          <span className="text-[10px] font-semibold tracking-widest opacity-90">{monthShort(event.start)}</span>
          <span className="text-2xl font-bold leading-none">{dayNum(event.start)}</span>
        </div>
        <div className="min-w-0">
          <p className={`text-xs font-semibold uppercase tracking-wider ${ended ? 'text-slate-500' : color.text}`}>
            {event.category}
            {ended && ' · encerrado'}
          </p>
          <h3 className="mt-1 font-semibold leading-snug text-slate-900">{event.title}</h3>
          <p className="mt-2 text-sm text-slate-500">
            {fmtTime(event.start)} · {event.location}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/60 px-6 py-3.5">
        <p className="text-sm text-slate-500">
          <span className="font-medium text-aquario">{group?.name}</span>
          <span className="mx-1.5">·</span>
          {event.interested} interessados
          {interests.has(event.id) && <span className="ml-1.5 font-semibold text-salvia-600" title="Você marcou interesse">✓</span>}
        </p>
        <button
          onClick={() => go({ name: 'detail', id: event.id })}
          className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-aquario-light hover:text-blue-500"
        >
          Ver detalhes
          <svg viewBox="0 0 16 10" className="h-2.5 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M1 5h13M10 1l4 4-4 4" />
          </svg>
        </button>
      </div>
    </article>
  )
}

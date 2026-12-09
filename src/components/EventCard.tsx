import { useStore, isEnded } from '../store'
import { CATEGORY_COLOR, dayNum, fmtTime, monthShort } from '../utils'
import type { CardumeEvent } from '../types'

export function EventCard({ event }: { event: CardumeEvent }) {
  const { go, groups, interests } = useStore()
  const group = groups.find((g) => g.id === event.groupId)
  const ended = isEnded(event)
  const color = CATEGORY_COLOR[event.category]

  return (
    <article className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex flex-1 gap-5 p-6">
        <div className={`flex h-[4.5rem] w-16 shrink-0 flex-col rounded-lg items-center justify-center text-white ${ended ? 'bg-slate-400' : color.bg}`}>
          <span className="text-[10px] font-bold tracking-widest opacity-90">{monthShort(event.start)}</span>
          <span className="text-2xl font-extrabold leading-none">{dayNum(event.start)}</span>
        </div>
        <div className="min-w-0">
          <p className={`text-[11px] font-bold uppercase tracking-wider ${ended ? 'text-slate-500' : color.text}`}>
            {event.category}
            {ended && ' · encerrado'}
          </p>
          <h3 className="mt-0.5 font-bold leading-snug">{event.title}</h3>
          <p className="mt-2 text-xs text-slate-500">
            {fmtTime(event.start)} · {event.location}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
        <p className="text-xs text-slate-500">
          <span className="font-bold text-navy">{group?.name}</span>
          <span className="mx-1.5">·</span>
          {event.interested}
          {interests.has(event.id) && <span className="ml-1.5 font-bold text-teal">✓</span>}
        </p>
        <button
          onClick={() => go({ name: 'detail', id: event.id })}
          className="group relative flex items-center gap-1.5 pb-1.5 text-sm font-semibold text-navy"
        >
          Ver detalhes
          <svg viewBox="0 0 16 10" className="h-2.5 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M1 5h13M10 1l4 4-4 4" />
          </svg>
          <span className={`wave absolute inset-x-0 bottom-0 h-1.5 ${ended ? 'bg-slate-400' : color.bg}`} aria-hidden />
        </button>
      </div>
    </article>
  )
}

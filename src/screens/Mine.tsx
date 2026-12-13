import { useStore } from '../store'
import { fmtTime, dayNum, monthShort } from '../utils'
import { Button, Card, Empty, StatusBadge } from '../components/ui'
import { Waves } from '../components/Brand'

export function Mine() {
  const { events, groups, user, interests, go } = useStore()
  const authored = events.filter((e) => e.authorId === user?.id)
  const interestedIn = events.filter((e) => interests.has(e.id) && e.status === 'aprovado')

  return (
    <>
      <section className="relative -mx-6 -mt-12 mb-12 overflow-hidden bg-aquario text-white sm:mx-0 sm:mt-0 sm:rounded-t-xl">
        <span className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-sky-300/10" aria-hidden />
        <div className="relative z-10 flex flex-wrap items-end justify-between gap-6 px-8 pb-16 pt-10 sm:px-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-sky-200">Minha conta</p>
            <h1 className="mt-1 text-4xl font-bold">Meus eventos</h1>
            <div className="mt-5 flex flex-wrap gap-3 text-sm text-sky-100">
              <span className="rounded-lg border border-white/15 bg-white/10 px-4 py-2">
                <strong className="mr-1 text-xl font-semibold text-white">{authored.length}</strong> propostas enviadas
              </span>
              <span className="rounded-lg border border-white/15 bg-white/10 px-4 py-2">
                <strong className="mr-1 text-xl font-semibold text-white">{interestedIn.length}</strong> com interesse
              </span>
            </div>
          </div>
          <Button variant="light" onClick={() => go({ name: 'form' })}>
            + Novo evento
          </Button>
        </div>
        <Waves className="absolute inset-x-0 -bottom-px h-8 text-slate-50" />
      </section>

      <h2 className="mb-5 text-2xl font-semibold text-aquario">Propostas que enviei</h2>
      {authored.length === 0 ? (
        <Empty>Você ainda não enviou nenhuma proposta.</Empty>
      ) : (
        <div className="space-y-4">
          {authored.map((e) => (
            <Card key={e.id} className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 flex-col items-center justify-center rounded-lg bg-aquario text-white">
                  <span className="text-[9px] font-semibold text-aquario-foam">{monthShort(e.start)}</span>
                  <span className="text-lg font-bold leading-none">{dayNum(e.start)}</span>
                </div>
                <div>
                  <button onClick={() => go({ name: 'detail', id: e.id })} className="text-left font-semibold text-slate-900 hover:text-aquario-light">
                    {e.title}
                  </button>
                  <p className="text-sm text-slate-500">
                    {groups.find((g) => g.id === e.groupId)?.name} · {fmtTime(e.start)}
                  </p>
                </div>
              </div>
              <StatusBadge status={e.status} />
              {e.status === 'rejeitado' && <p className="w-full text-sm text-coral-800">Motivo: {e.rejectionReason}</p>}
            </Card>
          ))}
        </div>
      )}

      <h2 className="mb-5 mt-14 text-2xl font-semibold text-aquario">Eventos em que marquei interesse</h2>
      {interestedIn.length === 0 ? (
        <Empty>Nenhum interesse marcado.</Empty>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {interestedIn.map((e) => (
            <button key={e.id} onClick={() => go({ name: 'detail', id: e.id })} className="rounded-lg border border-slate-200 bg-white p-4 text-left shadow-sm transition-all hover:border-aquario-foam hover:shadow-md">
              <p className="font-semibold text-slate-900">{e.title}</p>
              <p className="text-sm text-slate-500">
                {dayNum(e.start)}/{monthShort(e.start)} · {e.location}
              </p>
            </button>
          ))}
        </div>
      )}
    </>
  )
}

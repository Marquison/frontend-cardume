import { useStore } from '../store'
import { fmtTime, dayNum, monthShort } from '../utils'
import { Button, Card, Empty, StatusBadge } from '../components/ui'
import { Bubbles, Seaweed } from '../components/Brand'
import { Dev } from '../components/Mascots'

export function Mine() {
  const { events, groups, user, interests, go } = useStore()
  const authored = events.filter((e) => e.authorId === user?.id)
  const interestedIn = events.filter((e) => interests.has(e.id) && e.status === 'aprovado')

  return (
    <>
      {/* Faixa que vai até a borda esquerda da tela: o Dev fica encostado nela, escondendo o corte da cauda */}
      <section className="bg-deep relative -mt-14 mb-14 ml-[calc(50%-50vw)] flex items-end overflow-hidden text-white sm:mt-0 sm:rounded-r-2xl">
        <Dev className="relative z-10 -mb-1 h-32 shrink-0 sm:h-48" />
        <div className="relative z-10 flex flex-1 flex-wrap items-end justify-between gap-6 px-6 py-10 sm:px-10">
          <div>
            <p className="text-sm font-semibold text-lavender">Minha conta</p>
            <h1 className="mt-1 text-4xl font-semibold">Meus eventos</h1>
            <p className="mt-3 text-sm text-slate-300">
              <strong className="font-display text-xl text-brand">{authored.length}</strong> propostas enviadas
              <span className="mx-3 text-slate-500">·</span>
              <strong className="font-display text-xl text-lavender">{interestedIn.length}</strong> com interesse
            </p>
          </div>
          <Button onClick={() => go({ name: 'form' })}>+ Novo evento</Button>
        </div>
        <Bubbles />
        <Seaweed className="absolute -bottom-2 right-0 hidden w-24 sm:block" flip />
      </section>

      <h2 className="mb-5 text-2xl font-semibold">Propostas que enviei</h2>
      {authored.length === 0 ? (
        <Empty>Você ainda não enviou nenhuma proposta.</Empty>
      ) : (
        <div className="space-y-4">
          {authored.map((e) => (
            <Card key={e.id} className="flex flex-wrap items-center justify-between gap-3 bg-white">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 flex-col items-center justify-center rounded bg-navy text-white">
                  <span className="text-[9px] font-bold text-sky">{monthShort(e.start)}</span>
                  <span className="text-lg font-extrabold leading-none">{dayNum(e.start)}</span>
                </div>
                <div>
                  <button onClick={() => go({ name: 'detail', id: e.id })} className="text-left font-bold hover:text-brand-dark">
                    {e.title}
                  </button>
                  <p className="text-sm text-slate-500">
                    {groups.find((g) => g.id === e.groupId)?.name} · {fmtTime(e.start)}
                  </p>
                </div>
              </div>
              <StatusBadge status={e.status} />
              {e.status === 'rejeitado' && <p className="w-full text-sm text-red-700">Motivo: {e.rejectionReason}</p>}
            </Card>
          ))}
        </div>
      )}

      <h2 className="mb-5 mt-14 text-2xl font-semibold">Eventos em que marquei interesse</h2>
      {interestedIn.length === 0 ? (
        <Empty>Nenhum interesse marcado.</Empty>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {interestedIn.map((e) => (
            <button key={e.id} onClick={() => go({ name: 'detail', id: e.id })} className="rounded border border-slate-200 bg-surface p-4 text-left hover:border-brand/40">
              <p className="font-bold">{e.title}</p>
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

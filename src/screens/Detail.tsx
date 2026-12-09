import { useState } from 'react'
import { useStore, isEnded } from '../store'
import { CATEGORY_COLOR, fmtDate, fmtTime } from '../utils'
import { Button, Modal, StatusBadge } from '../components/ui'
import { MASCOT_BY_CATEGORY } from '../components/Mascots'

export function Detail({ id }: { id: string }) {
  const { events, groups, go, underlay, interests, toggleInterest, isManagerOf, user, cancel } = useStore()
  const [redirect, setRedirect] = useState(false)
  const [confirmCancel, setConfirmCancel] = useState(false)
  const e = events.find((x) => x.id === id)
  if (!e) return null

  const group = groups.find((g) => g.id === e.groupId)
  const ended = isEnded(e)
  const interested = interests.has(e.id)
  const canInterest = e.status === 'aprovado' && !ended
  const isManager = isManagerOf(e.groupId)
  const isAuthor = user?.id === e.authorId
  const canEdit = (isManager || isAuthor) && e.status !== 'cancelado' && !ended
  const canCancel = e.status !== 'cancelado' && !ended && (isManager || (isAuthor && e.status === 'pendente')) // RN03
  const Mascot = MASCOT_BY_CATEGORY[e.category]
  const close = () => go(underlay)

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-abyss/70 p-4 sm:items-center" onClick={close} role="dialog" aria-modal="true">
        <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-xl" onClick={(ev) => ev.stopPropagation()}>
          <button onClick={close} aria-label="Fechar" className="absolute right-3 top-3 z-10 px-2 py-1 text-lg text-slate-400 hover:text-navy">
            ✕
          </button>

          <div className="flex gap-6 bg-surface p-8 pr-12">
            <div className={`flex h-28 w-28 shrink-0 items-center justify-center rounded-xl ${CATEGORY_COLOR[e.category].bg}`}>
              <Mascot className="w-24" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-dark">{e.category}</p>
              <h2 className="mt-1 text-2xl font-extrabold leading-tight">{e.title}</h2>
              <p className="mt-2 text-sm text-slate-600">
                Grupo: <span className="font-bold text-navy">{group?.name}</span>
              </p>
              <div className="mt-2">
                <StatusBadge status={ended && e.status === 'aprovado' ? 'encerrado' : e.status} />
              </div>
            </div>
          </div>

          <div className="space-y-7 p-8">
            {e.status === 'rejeitado' && e.rejectionReason && (
              <div className="border-l-4 border-red-600 bg-red-50 p-3 text-sm text-red-800">
                <p className="font-bold">Motivo da rejeição</p>
                {e.rejectionReason}
              </div>
            )}
            {e.status === 'pendente' && (
              <div className="border-l-4 border-amber-500 bg-amber-50 p-3 text-sm text-amber-800">
                Aguardando validação dos gestores do grupo. Ainda não aparece na vitrine.
              </div>
            )}

            <dl className="grid gap-5 text-sm sm:grid-cols-2">
              <Info label="Data / Horário" value={`${fmtDate(e.start)}, ${fmtTime(e.start)} às ${fmtTime(e.end)}`} />
              <Info label="Local" value={e.location} />
              {e.extra && <Info label="Info adicionais" value={e.extra} />}
              <Info label="Interessados" value={String(e.interested)} />
            </dl>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Descrição</p>
              <p className="mt-1 border border-slate-200 p-3 text-sm leading-relaxed text-slate-700">{e.description}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6">
              <Button variant={interested ? 'secondary' : 'primary'} disabled={!canInterest} onClick={() => toggleInterest(e.id)}>
                {interested ? '✓ Tenho interesse' : 'Tenho interesse'}
              </Button>
              {e.link ? (
                <Button variant="secondary" onClick={() => setRedirect(true)}>
                  Inscrever-se ↗
                </Button>
              ) : (
                <Button variant="secondary" disabled title="O organizador não informou link de inscrição">
                  Sem inscrição externa
                </Button>
              )}
              {canEdit && (
                <Button variant="secondary" onClick={() => go({ name: 'form', id: e.id })}>
                  Editar evento
                </Button>
              )}
              {canCancel && (
                <Button variant="ghost" className="ml-auto text-red-700" onClick={() => setConfirmCancel(true)}>
                  Cancelar evento
                </Button>
              )}
            </div>
            {!canInterest && <p className="text-xs text-slate-500">Interesse disponível apenas para eventos aprovados e não encerrados.</p>}
          </div>
        </div>
      </div>

      {redirect && (
        <Modal title="Você está saindo do Aquário" onClose={() => setRedirect(false)}>
          <p className="text-sm text-slate-600">O link de inscrição pertence a um domínio externo e não é controlado pelo Aquário UFPB.</p>
          <p className="mt-3 break-all bg-surface-2 px-3 py-2 font-mono text-xs text-slate-700">{e.link}</p>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setRedirect(false)}>
              Voltar
            </Button>
            <a href={e.link} target="_blank" rel="noopener noreferrer" onClick={() => setRedirect(false)} className="inline-flex bg-brand px-4 py-2 text-sm font-bold text-navy hover:bg-sky">
              Continuar
            </a>
          </div>
        </Modal>
      )}

      {confirmCancel && (
        <Modal title="Cancelar este evento?" onClose={() => setConfirmCancel(false)}>
          <p className="text-sm text-slate-600">O evento será ocultado da vitrine e todos os interessados serão avisados por e-mail institucional.</p>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setConfirmCancel(false)}>
              Manter
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                cancel(e.id)
                setConfirmCancel(false)
                close()
              }}
            >
              Cancelar evento
            </Button>
          </div>
        </Modal>
      )}
    </>
  )
}

const Info = ({ label, value }: { label: string; value: string }) => (
  <div>
    <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">{label}</dt>
    <dd className="mt-0.5 font-semibold">{value}</dd>
  </div>
)

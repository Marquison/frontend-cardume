import { useState } from 'react'
import { useStore } from '../store'
import { CATEGORY_COLOR, dayNum, fmtDate, fmtTime, monthShort } from '../utils'
import { Puffer } from '../components/Mascots'
import { Button, Card, Empty, Modal, PageHeader, StatusBadge, inputCls } from '../components/ui'
import type { CardumeEvent } from '../types'

const MAX = 456

export function Moderation() {
  const { events, groups, user, approve, reject, go } = useStore()
  const [tab, setTab] = useState<'pendentes' | 'historico'>('pendentes')
  const [rejecting, setRejecting] = useState<CardumeEvent | null>(null)
  const [reason, setReason] = useState('')
  const [showError, setShowError] = useState(false)

  const mine = events.filter((e) => user?.role === 'admin' || groups.find((g) => g.id === e.groupId)?.managerIds.includes(user?.id ?? ''))
  const pending = mine.filter((e) => e.status === 'pendente')
  const history = mine
    .filter((e) => e.status !== 'pendente')
    .sort((a, b) => (b.decidedAt ?? '').localeCompare(a.decidedAt ?? ''))
  const list = tab === 'pendentes' ? pending : history

  const confirmReject = () => {
    if (!reason.trim()) {
      setShowError(true)
      return
    }
    reject(rejecting!.id, reason.trim())
    setRejecting(null)
    setReason('')
    setShowError(false)
  }

  return (
    <>
      <PageHeader eyebrow="Painel do grupo" title="Moderação de eventos" subtitle="Aprove ou rejeite propostas dos grupos que você gerencia. Rejeições exigem justificativa." />

      <div className="mb-8 flex gap-2 border-b border-slate-200">
        {(['pendentes', 'historico'] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`-mb-px border-b-2 px-4 py-2 text-sm font-medium transition-colors ${tab === t ? 'border-aquario-light text-aquario' : 'border-transparent text-slate-500 hover:text-slate-900'}`}>
            {t === 'pendentes' ? `Pendentes (${pending.length})` : 'Histórico'}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <Empty><Puffer className="mx-auto mb-3 w-20" />
          {tab === 'pendentes' ? 'Nenhuma proposta aguardando validação.' : 'Nenhuma decisão registrada ainda.'}</Empty>
      ) : (
        <div className="space-y-6">
          {list.map((e) => {
            const g = groups.find((x) => x.id === e.groupId)
            return (
              <Card key={e.id}>
                <div className="flex items-start gap-6">
                  <div className={`flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-lg text-white ${CATEGORY_COLOR[e.category].bg}`}>
                    <span className="text-[10px] font-semibold tracking-widest opacity-90">{monthShort(e.start)}</span>
                    <span className="text-3xl font-bold leading-none">{dayNum(e.start)}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-aquario-light">{g?.name}</span>
                      <StatusBadge status={e.status} />
                    </div>
                    <button onClick={() => go({ name: 'detail', id: e.id })} className="text-left text-lg font-semibold text-slate-900 hover:text-aquario-light">
                      {e.title}
                    </button>
                    <p className="mt-1 text-sm text-slate-500">
                      {e.category} · {fmtDate(e.start)}, {fmtTime(e.start)}–{fmtTime(e.end)} · {e.location}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-700">{e.description}</p>
                    {e.rejectionReason && <p className="mt-2 text-sm text-red-700">Motivo: {e.rejectionReason}</p>}
                  </div>
                  {e.status === 'pendente' && (
                    <div className="flex w-28 shrink-0 flex-col gap-2">
                      <Button onClick={() => approve(e.id)}>Aprovar</Button>
                      <Button variant="secondary" onClick={() => setRejecting(e)}>
                        Rejeitar
                      </Button>
                    </div>
                  )}
                </div>
              </Card>
            )
          })}
        </div>
      )}

      {rejecting && (
        <Modal title="Motivo da rejeição" onClose={() => setRejecting(null)}>
          <p className="mb-3 text-sm text-slate-600">
            “{rejecting.title}” — a justificativa será enviada ao autor da proposta.
          </p>
          <textarea
            className={`${inputCls} min-h-28`}
            value={reason}
            maxLength={MAX}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Explique o motivo da rejeição…"
          />
          <div className="mt-1 flex justify-between text-xs">
            <span className="font-medium text-red-600">{showError && !reason.trim() ? 'A justificativa é obrigatória.' : ''}</span>
            <span className="text-slate-400">
              {reason.length}/{MAX}
            </span>
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setRejecting(null)}>
              Cancelar
            </Button>
            <Button variant="danger" onClick={confirmReject}>
              Enviar
            </Button>
          </div>
        </Modal>
      )}
    </>
  )
}

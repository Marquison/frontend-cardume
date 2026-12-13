import { useStore } from '../store'
import { Card, PageHeader } from '../components/ui'

function Toggle({ on, onChange, label, desc }: { on: boolean; onChange: (v: boolean) => void; label: string; desc: string }) {
  return (
    <div className="flex items-center justify-between gap-6 py-4">
      <div>
        <p className="font-medium text-slate-900">{label}</p>
        <p className="text-sm text-slate-500">{desc}</p>
      </div>
      <button
        role="switch"
        aria-checked={on}
        aria-label={label}
        onClick={() => onChange(!on)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${on ? 'bg-aquario' : 'bg-slate-300'}`}
      >
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? 'left-[22px]' : 'left-0.5'}`} />
      </button>
    </div>
  )
}

export function Preferences() {
  const { user, notifications, setNotifications, notify } = useStore()
  const update = (n: typeof notifications) => {
    setNotifications(n)
    notify('Preferências salvas.')
  }
  return (
    <>
      <PageHeader eyebrow="Minha conta" title="Notificações por e-mail" subtitle={`Enviadas para ${user?.email}. Desativadas por padrão; você pode revogar o consentimento a qualquer momento (LGPD).`} />
      <Card className="max-w-2xl divide-y divide-slate-200 py-2">
        <Toggle on={notifications.newEvents} onChange={(v) => update({ ...notifications, newEvents: v })} label="Novos eventos publicados" desc="Receba um e-mail quando um novo evento for aprovado." />
        <Toggle on={notifications.reminders} onChange={(v) => update({ ...notifications, reminders: v })} label="Lembretes de eventos com interesse" desc="Receba um lembrete antes do início dos eventos que você marcou." />
      </Card>
    </>
  )
}

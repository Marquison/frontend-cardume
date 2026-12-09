import { useState } from 'react'
import { useStore } from '../store'
import { CATEGORIES, type CardumeEvent, type Category } from '../types'
import { Button, Card, Field, PageHeader, inputCls } from '../components/ui'
import { isSafeUrl, toDateInput, toIso, toTimeInput } from '../utils'

export function EventForm({ id }: { id?: string }) {
  const { events, groups, user, go, saveEvent, notify, isManagerOf } = useStore()
  const editing = events.find((e) => e.id === id)
  const manager = editing ? isManagerOf(editing.groupId) : false

  const [f, setF] = useState({
    title: editing?.title ?? '',
    description: editing?.description ?? '',
    category: (editing?.category ?? '') as Category | '',
    date: editing ? toDateInput(editing.start) : '',
    startTime: editing ? toTimeInput(editing.start) : '',
    endDate: editing ? toDateInput(editing.end) : '',
    endTime: editing ? toTimeInput(editing.end) : '',
    location: editing?.location ?? '',
    groupId: editing?.groupId ?? '',
    extra: editing?.extra ?? '',
    link: editing?.link ?? '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const set = (k: keyof typeof f, v: string) => setF((s) => ({ ...s, [k]: v }))

  const validate = () => {
    const e: Record<string, string> = {}
    if (!f.title.trim()) e.title = 'Informe o título.'
    if (!f.description.trim()) e.description = 'Informe a descrição.'
    if (!f.category) e.category = 'Selecione o tipo.'
    if (!f.date || !f.startTime) e.date = 'Informe data e horário de início.'
    if (!f.endDate || !f.endTime) e.endDate = 'Informe data e horário de término.'
    if (f.date && f.startTime && f.endDate && f.endTime && toIso(f.endDate, f.endTime) <= toIso(f.date, f.startTime))
      e.endDate = 'O término deve ser posterior ao início.'
    if (!f.location.trim()) e.location = 'Informe o local ou link da sala virtual.'
    if (!f.groupId) e.groupId = 'Selecione o grupo responsável.' // RN02
    if (f.link && !isSafeUrl(f.link)) e.link = 'Informe uma URL válida (http ou https).' // RNF07
    setErrors(e)
    return !Object.keys(e).length
  }

  const submit = () => {
    if (!validate()) {
      notify('Corrija os campos destacados.')
      return
    }
    const start = toIso(f.date, f.startTime)
    const end = toIso(f.endDate, f.endTime)
    const base = {
      title: f.title.trim(),
      description: f.description.trim(),
      category: f.category as Category,
      start,
      end,
      location: f.location.trim(),
      groupId: f.groupId,
      extra: f.extra.trim(),
      link: f.link.trim(),
    }

    if (editing) {
      const critical = editing.start !== start || editing.end !== end || editing.location !== base.location || editing.link !== base.link
      const revalidate = editing.status === 'aprovado' && !manager && critical // RN06
      saveEvent({ ...editing, ...base, status: revalidate ? 'pendente' : editing.status })
      notify(revalidate ? 'Alteração crítica: o evento voltou para validação.' : 'Evento atualizado.')
      go({ name: 'detail', id: editing.id })
    } else {
      const ev: CardumeEvent = {
        ...base,
        id: `e-${Date.now()}`,
        status: 'pendente',
        authorId: user!.id,
        interested: 0,
      }
      saveEvent(ev)
      notify('Proposta enviada para validação do grupo.')
      go({ name: 'mine' })
    }
  }

  const err = (k: string) => errors[k] && <p className="mt-1 text-xs font-medium text-red-600">{errors[k]}</p>

  return (
    <>
      <button onClick={() => go(editing ? { name: 'detail', id: editing.id } : { name: 'home' })} className="mb-6 text-sm font-medium text-slate-500 hover:text-brand-dark">
        ← Voltar
      </button>
      <PageHeader
        eyebrow={editing ? 'Editar evento' : 'Cadastro de proposta'}
        title={editing ? 'Editar evento' : 'Nova proposta de evento'}
        subtitle={
          editing
            ? manager
              ? 'Como gestor do grupo, suas edições são publicadas diretamente.'
              : 'Alterar data, horário, local ou link de um evento aprovado exige nova validação do grupo.'
            : 'Sua proposta será analisada pelos gestores do grupo indicado antes de aparecer na vitrine.'
        }
      />

      <Card className="max-w-3xl space-y-7 bg-white p-8">
        <Field label="Título" required>
          <input className={inputCls} value={f.title} onChange={(e) => set('title', e.target.value)} placeholder="Ex.: Introdução a Machine Learning" />
          {err('title')}
        </Field>
        <Field label="Descrição" required>
          <textarea className={`${inputCls} min-h-28`} value={f.description} onChange={(e) => set('description', e.target.value)} />
          {err('description')}
        </Field>
        <div className="grid gap-6 sm:grid-cols-3">
          <Field label="Data" required>
            <input type="date" className={inputCls} value={f.date} onChange={(e) => set('date', e.target.value)} />
          </Field>
          <Field label="Horário" required>
            <input type="time" className={inputCls} value={f.startTime} onChange={(e) => set('startTime', e.target.value)} />
          </Field>
          <Field label="Tipo" required>
            <select className={inputCls} value={f.category} onChange={(e) => set('category', e.target.value)}>
              <option value="">Selecione…</option>
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            {err('category')}
          </Field>
        </div>
        {err('date')}
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Término — data" required>
            <input type="date" className={inputCls} value={f.endDate} onChange={(e) => set('endDate', e.target.value)} />
          </Field>
          <Field label="Término — horário" required>
            <input type="time" className={inputCls} value={f.endTime} onChange={(e) => set('endTime', e.target.value)} />
          </Field>
        </div>
        {err('endDate')}
        <Field label="Local / sala virtual" required>
          <input className={inputCls} value={f.location} onChange={(e) => set('location', e.target.value)} placeholder="Ex.: Auditório do CI ou link do Meet" />
          {err('location')}
        </Field>
        <Field label="Grupo responsável" required hint="Somente grupos cadastrados no Aquário.">
          <select className={inputCls} value={f.groupId} onChange={(e) => set('groupId', e.target.value)}>
            <option value="">Selecione…</option>
            {groups.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name} ({g.kind})
              </option>
            ))}
          </select>
          {err('groupId')}
        </Field>

        <Field label="Informações adicionais">
          <textarea className={`${inputCls} min-h-20`} value={f.extra} onChange={(e) => set('extra', e.target.value)} />
        </Field>
        <Field label="Link de inscrição" hint="Opcional. Ex.: Google Forms.">
          <input className={inputCls} value={f.link} onChange={(e) => set('link', e.target.value)} placeholder="https://" />
          {err('link')}
        </Field>

        <div className="flex justify-end gap-2 border-t border-slate-200 pt-5">
          <Button variant="ghost" onClick={() => go(editing ? { name: 'detail', id: editing.id } : { name: 'home' })}>
            Cancelar
          </Button>
          <Button onClick={submit}>{editing ? 'Salvar alterações' : 'Enviar para validação'}</Button>
        </div>
      </Card>
    </>
  )
}

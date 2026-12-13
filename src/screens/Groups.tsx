import { useState } from 'react'
import { USERS } from '../data'
import { useStore } from '../store'
import { Button, Card, Modal, PageHeader, inputCls } from '../components/ui'
import type { Group } from '../types'

export function Groups() {
  const { groups, addManager, removeManager, addGroup, notify } = useStore()
  const [creating, setCreating] = useState(false)
  const [name, setName] = useState('')
  const [kind, setKind] = useState<Group['kind']>('Liga')

  return (
    <>
      <PageHeader
        eyebrow="Administração"
        title="Grupos e gestores"
        subtitle="Cadastre grupos do CI e vincule os usuários responsáveis por validar seus eventos."
        action={<Button onClick={() => setCreating(true)}>+ Novo grupo</Button>}
      />
      <div className="grid gap-4 md:grid-cols-2">
        {groups.map((g) => {
          const available = USERS.filter((u) => !g.managerIds.includes(u.id))
          return (
            <Card key={g.id}>
              <p className="text-xs font-semibold uppercase tracking-wider text-aquario-light">{g.kind}</p>
              <h3 className="text-lg font-semibold text-slate-900">{g.name}</h3>
              <ul className="mt-3 space-y-2">
                {g.managerIds.length === 0 && <li className="text-sm text-slate-500">Nenhum gestor vinculado.</li>}
                {g.managerIds.map((id) => {
                  const u = USERS.find((x) => x.id === id)
                  return (
                    <li key={id} className="flex items-center justify-between rounded-md border border-slate-100 bg-slate-50 px-3 py-2 text-sm">
                      <span>{u?.name}</span>
                      <button
                        className="text-xs font-medium text-red-600 hover:underline"
                        onClick={() => {
                          removeManager(g.id, id)
                          notify('Gestor desvinculado.')
                        }}
                      >
                        Desvincular
                      </button>
                    </li>
                  )
                })}
              </ul>
              {available.length > 0 && (
                <select
                  className={`${inputCls} mt-3`}
                  value=""
                  onChange={(e) => {
                    if (e.target.value) {
                      addManager(g.id, e.target.value)
                      notify('Gestor vinculado.')
                    }
                  }}
                >
                  <option value="">+ Vincular gestor…</option>
                  {available.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name}
                    </option>
                  ))}
                </select>
              )}
            </Card>
          )
        })}
      </div>

      {creating && (
        <Modal title="Novo grupo" onClose={() => setCreating(false)}>
          <div className="space-y-3">
            <input className={inputCls} placeholder="Nome do grupo" value={name} onChange={(e) => setName(e.target.value)} />
            <select className={inputCls} value={kind} onChange={(e) => setKind(e.target.value as Group['kind'])}>
              {['Liga', 'Laboratório', 'Projeto', 'Organização'].map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </div>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setCreating(false)}>
              Cancelar
            </Button>
            <Button
              disabled={!name.trim()}
              onClick={() => {
                addGroup({ name: name.trim(), kind, managerIds: [] })
                notify('Grupo cadastrado.')
                setName('')
                setCreating(false)
              }}
            >
              Cadastrar
            </Button>
          </div>
        </Modal>
      )}
    </>
  )
}

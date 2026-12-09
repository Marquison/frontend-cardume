import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { GROUPS, INITIAL_EVENTS, USERS } from './data'
import type { CardumeEvent, Group, Screen, User } from './types'

interface Toast {
  id: number
  message: string
}

interface Store {
  screen: Screen
  underlay: Screen
  go: (s: Screen) => void
  user: User | null
  login: (userId: string) => void
  logout: () => void
  events: CardumeEvent[]
  groups: Group[]
  interests: Set<string>
  toggleInterest: (eventId: string) => void
  saveEvent: (e: CardumeEvent) => void
  approve: (id: string) => void
  reject: (id: string, reason: string) => void
  cancel: (id: string) => void
  notifications: { newEvents: boolean; reminders: boolean }
  setNotifications: (n: { newEvents: boolean; reminders: boolean }) => void
  addManager: (groupId: string, userId: string) => void
  removeManager: (groupId: string, userId: string) => void
  addGroup: (g: Omit<Group, 'id'>) => void
  toasts: Toast[]
  notify: (message: string) => void
  isManagerOf: (groupId: string) => boolean
}

const Ctx = createContext<Store | null>(null)

export const useStore = () => {
  const s = useContext(Ctx)
  if (!s) throw new Error('useStore fora do provider')
  return s
}

export const isEnded = (e: CardumeEvent) => new Date(e.end).getTime() < Date.now()

export function StoreProvider({ children }: { children: ReactNode }) {
  const [screen, setScreen] = useState<Screen>({ name: 'login' })
  const [underlay, setUnderlay] = useState<Screen>({ name: 'home' }) // tela de fundo do modal de detalhe
  const [user, setUser] = useState<User | null>(null)
  const [events, setEvents] = useState<CardumeEvent[]>(INITIAL_EVENTS)
  const [groups, setGroups] = useState<Group[]>(GROUPS)
  const [interests, setInterests] = useState<Set<string>>(new Set(['e2']))
  const [notifications, setNotifications] = useState({ newEvents: false, reminders: false }) // RN05: opt-in
  const [toasts, setToasts] = useState<Toast[]>([])

  const go = useCallback(
    (s: Screen) => {
      if (s.name === 'detail' && screen.name !== 'detail') setUnderlay(screen.name === 'form' || screen.name === 'login' ? { name: 'home' } : screen)
      setScreen(s)
      if (s.name !== 'detail') window.scrollTo({ top: 0 })
    },
    [screen],
  )

  const notify = useCallback((message: string) => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, message }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500)
  }, [])

  const value = useMemo<Store>(() => {
    const patch = (id: string, p: Partial<CardumeEvent>) =>
      setEvents((list) => list.map((e) => (e.id === id ? { ...e, ...p } : e)))

    return {
      screen,
      underlay,
      go,
      user,
      login: (userId) => {
        setUser(USERS.find((u) => u.id === userId) ?? null)
        go({ name: 'home' })
      },
      logout: () => {
        setUser(null)
        go({ name: 'login' })
      },
      events,
      groups,
      interests,
      toggleInterest: (eventId) => {
        const on = interests.has(eventId)
        setInterests((s) => {
          const n = new Set(s)
          if (on) n.delete(eventId)
          else n.add(eventId)
          return n
        })
        setEvents((list) =>
          list.map((e) => (e.id === eventId ? { ...e, interested: e.interested + (on ? -1 : 1) } : e)),
        )
        notify(on ? 'Interesse removido.' : 'Interesse registrado!')
      },
      saveEvent: (e) =>
        setEvents((list) => (list.some((x) => x.id === e.id) ? list.map((x) => (x.id === e.id ? e : x)) : [e, ...list])),
      approve: (id) => {
        patch(id, { status: 'aprovado', decidedAt: new Date().toISOString() })
        notify('Evento aprovado e publicado na vitrine.')
      },
      reject: (id, reason) => {
        patch(id, { status: 'rejeitado', rejectionReason: reason, decidedAt: new Date().toISOString() })
        notify('Evento rejeitado. O autor será notificado.')
      },
      cancel: (id) => {
        patch(id, { status: 'cancelado' })
        notify('Evento cancelado. Os interessados serão avisados por e-mail.')
      },
      notifications,
      setNotifications,
      addManager: (groupId, userId) =>
        setGroups((gs) =>
          gs.map((g) => (g.id === groupId && !g.managerIds.includes(userId) ? { ...g, managerIds: [...g.managerIds, userId] } : g)),
        ),
      removeManager: (groupId, userId) =>
        setGroups((gs) => gs.map((g) => (g.id === groupId ? { ...g, managerIds: g.managerIds.filter((m) => m !== userId) } : g))),
      addGroup: (g) => setGroups((gs) => [...gs, { ...g, id: `g-${Date.now()}` }]),
      toasts,
      notify,
      isManagerOf: (groupId) => {
        if (!user) return false
        if (user.role === 'admin') return true
        return groups.find((g) => g.id === groupId)?.managerIds.includes(user.id) ?? false
      },
    }
  }, [screen, underlay, go, user, events, groups, interests, notifications, toasts, notify])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

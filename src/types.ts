export type Category = 'Palestra' | 'Minicurso' | 'Workshop' | 'Maratona' | 'Reunião' | 'Outro'

export const CATEGORIES: Category[] = ['Palestra', 'Minicurso', 'Workshop', 'Maratona', 'Reunião', 'Outro']

export type EventStatus = 'pendente' | 'aprovado' | 'rejeitado' | 'cancelado'

export type Role = 'visitante' | 'aluno' | 'gestor' | 'admin'

export interface Group {
  id: string
  name: string
  kind: 'Liga' | 'Laboratório' | 'Projeto' | 'Organização'
  managerIds: string[]
}

export interface User {
  id: string
  name: string
  email: string
  role: Role
}

export interface CardumeEvent {
  id: string
  title: string
  description: string
  category: Category
  start: string // ISO
  end: string // ISO
  location: string
  groupId: string
  extra: string
  link: string
  status: EventStatus
  authorId: string
  interested: number
  rejectionReason?: string
  decidedAt?: string
}

export type Screen =
  | { name: 'login' }
  | { name: 'home' }
  | { name: 'calendar' }
  | { name: 'detail'; id: string }
  | { name: 'form'; id?: string }
  | { name: 'moderation' }
  | { name: 'mine' }
  | { name: 'preferences' }
  | { name: 'groups' }

import type { ButtonHTMLAttributes, ReactNode } from 'react'
import type { EventStatus } from '../types'

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'purple'

const variants: Record<Variant, string> = {
  primary: 'bg-brand text-navy hover:bg-sky',
  secondary: 'border-2 border-navy/15 bg-white text-navy hover:border-purple hover:text-purple-dark',
  danger: 'bg-red-700 text-white hover:bg-red-800',
  ghost: 'text-slate-600 hover:bg-surface-2',
  purple: 'bg-purple text-white hover:bg-purple-dark',
}

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
    />
  )
}

export const Eyebrow = ({ children }: { children: ReactNode }) => (
  <p className="text-xs font-bold uppercase tracking-widest text-brand-dark">{children}</p>
)

export function PageHeader({ title, subtitle, action }: { eyebrow?: string; title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-4xl font-semibold">{title}</h1>
        
        {subtitle && <p className="mt-4 max-w-2xl text-sm text-slate-600">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-xl bg-white p-6 shadow-sm ${className}`}>{children}</div>
)

const statusStyle: Record<EventStatus | 'encerrado', string> = {
  pendente: 'border-amber-500 text-amber-700',
  aprovado: 'border-teal text-teal',
  rejeitado: 'border-red-600 text-red-700',
  cancelado: 'border-slate-400 text-slate-600',
  encerrado: 'border-slate-400 text-slate-600',
}
const statusLabel: Record<EventStatus | 'encerrado', string> = {
  pendente: 'Pendente',
  aprovado: 'Aprovado',
  rejeitado: 'Rejeitado',
  cancelado: 'Cancelado',
  encerrado: 'Encerrado',
}

export const StatusBadge = ({ status }: { status: EventStatus | 'encerrado' }) => (
  <span className={`inline-block border-l-[3px] pl-2 text-[11px] font-bold uppercase leading-none tracking-wider ${statusStyle[status]}`}>
    {statusLabel[status]}
  </span>
)

export const Tag = ({ children }: { children: ReactNode }) => (
  <span className="inline-flex rounded bg-lilac px-2 py-0.5 text-xs font-bold text-purple-dark">{children}</span>
)

export function Field({ label, required, hint, children }: { label: string; required?: boolean; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">
        {label}
        {required && <span className="text-red-600"> *</span>}
      </span>
      {children}
      {hint && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
    </label>
  )
}

export const inputCls =
  'w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm placeholder:text-slate-400 focus:border-purple focus:outline-none focus:ring-2 focus:ring-lavender/40'

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-abyss/60 p-4" onClick={onClose} role="dialog" aria-modal="true">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 className="text-lg font-bold">{title}</h2>
          <button onClick={onClose} aria-label="Fechar" className="rounded p-1 text-slate-400 hover:bg-surface-2">
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export const Empty = ({ children }: { children: ReactNode }) => (
  <div className="rounded-xl border-2 border-dashed border-lavender bg-white/60 px-6 py-14 text-center text-sm text-slate-500">{children}</div>
)

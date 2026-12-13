import type { ButtonHTMLAttributes, ReactNode } from 'react'
import type { EventStatus } from '../types'

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'danger-ghost' | 'light'

const variants: Record<Variant, string> = {
  primary: 'bg-aquario text-white shadow-sm hover:bg-aquario-dark',
  secondary: 'border border-slate-200 bg-white text-slate-900 shadow-sm hover:bg-slate-100',
  danger: 'bg-red-600 text-white shadow-sm hover:bg-red-700',
  ghost: 'text-slate-700 hover:bg-slate-100',
  'danger-ghost': 'text-red-600 hover:bg-red-50 hover:text-red-700',
  light: 'bg-white text-aquario shadow-sm hover:bg-aquario-mist', // sobre fundo azul
}

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      {...props}
      className={`inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-md px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aquario focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${className}`}
    />
  )
}

export const Eyebrow = ({ children }: { children: ReactNode }) => (
  <p className="text-sm font-semibold uppercase tracking-wider text-aquario-light">{children}</p>
)

export function PageHeader({ eyebrow, title, subtitle, action }: { eyebrow?: string; title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="mt-1 text-3xl font-bold text-aquario sm:text-4xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-slate-600">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-lg border border-slate-200 bg-white p-6 shadow-sm ${className}`}>{children}</div>
)

type StatusKey = EventStatus | 'encerrado'

/* Classes escritas por extenso para o Tailwind encontrá-las */
const STATUS: Record<StatusKey, { label: string; box: string; icon: string; caption: string; text: string; bubble: string; svg: ReactNode }> = {
  pendente: {
    label: 'Pendente',
    box: 'border-lilas-200 from-lilas-50 to-lilas-100',
    icon: 'bg-linear-to-br from-white/70 to-lilas-200 text-lilas-800',
    caption: 'text-lilas-600',
    text: 'text-lilas-800',
    bubble: 'border-lilas-200',
    svg: <><circle cx="12" cy="12" r="8" /><path d="M12 8v4l2.5 1.5" /></>,
  },
  aprovado: {
    label: 'Aprovado',
    box: 'border-salvia-200 from-salvia-50 to-salvia-100',
    icon: 'bg-linear-to-br from-white/70 to-salvia-200 text-salvia-800',
    caption: 'text-salvia-600',
    text: 'text-salvia-800',
    bubble: 'border-salvia-200',
    svg: <path d="M6 12.5l4 4L18 8" />,
  },
  rejeitado: {
    label: 'Rejeitado',
    box: 'border-coral-200 from-coral-50 to-coral-100',
    icon: 'bg-linear-to-br from-white/70 to-coral-200 text-coral-800',
    caption: 'text-coral-600',
    text: 'text-coral-800',
    bubble: 'border-coral-200',
    svg: <path d="M8 8l8 8M16 8l-8 8" />,
  },
  cancelado: {
    label: 'Cancelado',
    box: 'border-seixo-200 from-seixo-50 to-seixo-100',
    icon: 'bg-linear-to-br from-white/70 to-seixo-200 text-seixo-800',
    caption: 'text-seixo-600',
    text: 'text-seixo-800',
    bubble: 'border-seixo-200',
    svg: <><circle cx="12" cy="12" r="7.5" /><path d="M6.8 6.8l10.4 10.4" /></>,
  },
  encerrado: {
    label: 'Encerrado',
    box: 'border-aquario-foam from-aquario-mist/60 to-aquario-mist',
    icon: 'bg-linear-to-br from-aquario-mist to-aquario-foam text-aquario',
    caption: 'text-aquario-light/80',
    text: 'text-aquario',
    bubble: 'border-aquario-foam',
    svg: <path d="M7 20V5h9l-2 3.5 2 3.5H7" />,
  },
}

/* Poucas bolhas, com atrasos e desvios diferentes para não subirem juntas */
const BUBBLES = [
  { left: '15%', size: 'h-2 w-2', delay: '0s', dx: '-3px' },
  { left: '60%', size: 'h-1.5 w-1.5', delay: '1.3s', dx: '4px' },
  { left: '35%', size: 'h-2.5 w-2.5', delay: '2.6s', dx: '1px' },
]

/** Selo de status: ícone em "aquário" com bolhas subindo, legenda e rótulo. */
export function StatusBadge({ status }: { status: StatusKey }) {
  const s = STATUS[status]
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-lg border bg-linear-to-b py-1 pl-1 pr-3 ${s.box}`}
      role="status"
      aria-label={`Status: ${s.label}`}
    >
      <span className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-md shadow-inner ring-1 ring-white/60 ${s.icon}`}>
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          {s.svg}
        </svg>
        {BUBBLES.map((b) => (
          <span
            key={b.left}
            className={`bubble pointer-events-none absolute bottom-full rounded-full border-[1.5px] bg-white/80 ${b.size} ${s.bubble}`}
            style={{ left: b.left, animationDelay: b.delay, ['--dx' as string]: b.dx }}
            aria-hidden
          />
        ))}
      </span>
      <span className="flex flex-col leading-none">
        <span className={`text-[9px] font-semibold uppercase tracking-widest ${s.caption}`}>Status</span>
        <span className={`mt-0.5 text-sm font-semibold ${s.text}`}>{s.label}</span>
      </span>
    </span>
  )
}

export const Tag = ({ children }: { children: ReactNode }) => (
  <span className="inline-flex rounded-full bg-aquario-mist px-2.5 py-0.5 text-xs font-semibold text-aquario">{children}</span>
)

export function Field({ label, required, hint, children }: { label: string; required?: boolean; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-slate-800">
        {label}
        {required && <span className="text-red-600"> *</span>}
      </span>
      {children}
      {hint && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
    </label>
  )
}

export const inputCls =
  'w-full rounded-md border border-slate-200 bg-white px-3 py-2.5 text-sm placeholder:text-slate-400 focus:border-aquario-light focus:outline-none focus:ring-2 focus:ring-aquario-light/30'

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm" onClick={onClose} role="dialog" aria-modal="true">
      <div className="fade-up w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-lg" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button onClick={onClose} aria-label="Fechar" className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export const Empty = ({ children }: { children: ReactNode }) => (
  <div className="rounded-lg border-2 border-dashed border-slate-200 bg-white px-6 py-14 text-center text-sm text-slate-500">{children}</div>
)

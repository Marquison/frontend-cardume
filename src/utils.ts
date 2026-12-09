const MONTHS = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ']

export const monthShort = (iso: string) => MONTHS[new Date(iso).getMonth()]
export const dayNum = (iso: string) => String(new Date(iso).getDate()).padStart(2, '0')

export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })

export const fmtTime = (iso: string) =>
  new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

export const toDateInput = (iso: string) => {
  const d = new Date(iso)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export const toTimeInput = (iso: string) => fmtTime(iso)

export const toIso = (date: string, time: string) => new Date(`${date}T${time}:00`).toISOString()

// RNF07: apenas http/https
export const isSafeUrl = (v: string) => {
  try {
    const u = new URL(v)
    return u.protocol === 'https:' || u.protocol === 'http:'
  } catch {
    return false
  }
}

// Cor por tipo de evento (paleta do logo)
export const CATEGORY_COLOR: Record<string, { bg: string; text: string }> = {
  Palestra: { bg: 'bg-brand', text: 'text-brand-dark' },
  Minicurso: { bg: 'bg-teal', text: 'text-teal' },
  Workshop: { bg: 'bg-purple', text: 'text-purple' },
  Maratona: { bg: 'bg-ocean', text: 'text-ocean' },
  Reunião: { bg: 'bg-purple-dark', text: 'text-purple-dark' },
  Outro: { bg: 'bg-slate-400', text: 'text-slate-600' },
}

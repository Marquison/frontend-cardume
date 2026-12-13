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

// Cor por tipo de evento (tons de azul da identidade do Aquário)
export const CATEGORY_COLOR: Record<string, { bg: string; text: string }> = {
  Palestra: { bg: 'bg-aquario', text: 'text-aquario' },
  Minicurso: { bg: 'bg-sky-600', text: 'text-sky-700' },
  Workshop: { bg: 'bg-cyan-700', text: 'text-cyan-700' },
  Maratona: { bg: 'bg-blue-600', text: 'text-blue-700' },
  Reunião: { bg: 'bg-aquario-light', text: 'text-aquario-light' },
  Outro: { bg: 'bg-slate-500', text: 'text-slate-600' },
}

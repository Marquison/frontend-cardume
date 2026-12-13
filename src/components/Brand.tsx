/** Elementos visuais no padrão do Aquário UFPB (aquarioufpb.com). */

/** Peixe em contorno do logo do Aquário. */
export function Fish({ className = '', color = 'currentColor' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 100 70" className={className} fill="none" aria-hidden>
      <path
        d="M6 38 C14 16 46 4 68 25 L86 7 L80 36 L91 61 L69 47 C46 68 14 60 6 38Z"
        stroke={color}
        strokeWidth="7"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Logo: peixe + "aquário", com o nome do módulo (Cardume) ao lado. */
export function Logo({ light = false, module = true, large = false, className = '' }: { light?: boolean; module?: boolean; large?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center ${large ? 'gap-4' : 'gap-2.5'} ${className}`} aria-label="Aquário · Cardume">
      <Fish className={`shrink-0 ${large ? 'h-11 w-16' : 'h-7 w-10'}`} color={light ? '#ffffff' : '#4a76b8'} />
      <span className={`font-semibold leading-none tracking-tight ${large ? 'text-5xl' : 'text-2xl'} ${light ? 'text-white' : 'text-aquario-light'}`}>aquário</span>
      {module && (
        <span
          className={`ml-1 hidden border-l pl-3 text-sm font-medium leading-none sm:inline ${light ? 'border-white/30 text-sky-100' : 'border-slate-200 text-slate-500'}`}
        >
          Cardume
        </span>
      )}
    </span>
  )
}

/*
 * Cada forma é uma soma de senos [frequência, amplitude, fase] num período de 1440 unidades.
 * Frequências inteiras garantem que o fim de um período encaixa no início do próximo, e o seno
 * é suave em todo ponto: não há trechos retos nos vales, como acontecia com curvas Bézier
 * de tangente horizontal ligando picos de alturas parecidas.
 */
const SHAPES = {
  wave: [[2, 12, 0]],
  seafloor: [[3, 11, 0], [5, 3, 0.7]], // levemente irregular, mas com todos os vales da mesma ordem de altura
} as const

const wavePath = (shape: keyof typeof SHAPES) => {
  const y = (x: number) => 30 + SHAPES[shape].reduce((sum, [f, amp, phase]) => sum + amp * Math.sin((2 * Math.PI * f * x) / 1440 + phase), 0)
  let d = `M0 ${y(0).toFixed(1)}`
  for (let x = 8; x <= 2880; x += 8) d += ` L${x} ${y(x).toFixed(1)}` // dois períodos
  return `${d} V60 H0Z`
}
const PATHS = { wave: wavePath('wave'), seafloor: wavePath('seafloor') }

/**
 * Divisória em ondas que desliza, como na página inicial do Aquário.
 * A onda tem dois períodos iguais: o SVG ocupa 200% da largura e anda -50% em loop, sem emenda visível.
 * A cor vem de `text-*`.
 */
export function Waves({ className = '', shape = 'wave' }: { className?: string; shape?: keyof typeof SHAPES }) {
  return (
    <div className={`overflow-hidden ${className}`} aria-hidden>
      <svg viewBox="0 0 2880 60" preserveAspectRatio="none" className="wave-drift block h-full w-[200%]">
        <path d={PATHS[shape]} fill="currentColor" />
      </svg>
    </div>
  )
}

/** Círculos translúcidos decorativos (painel do login do Aquário). */
export function Circles() {
  return (
    <>
      <span className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/20" aria-hidden />
      <span className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-white/15" aria-hidden />
    </>
  )
}

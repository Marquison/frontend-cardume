/** Logo do Cardume: cardume de peixes ao redor do peixe principal. */
const fish = 'M0 9 Q13 -3 28 7 L38 0 L36 11 L38 22 L28 15 Q13 25 0 9Z'

function Small({ x, y, s = 1, flip, fill }: { x: number; y: number; s?: number; flip?: boolean; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d={fish} fill={fill} stroke="#fff" strokeWidth={2 / s} strokeLinejoin="round" />
    </g>
  )
}

export function Logo({ className = '', text = true }: { className?: string; text?: boolean }) {
  return (
    <svg viewBox="0 0 420 300" className={className} role="img" aria-label="Cardume Events Hub">
      <defs>
        <path id="curveTop" d="M128 118 Q195 94 266 120" />
        <path id="curveBot" d="M138 152 Q200 160 262 178" />
      </defs>
      <Small x={95} y={60} s={1.5} fill="#7dc7e2" />
      <Small x={225} y={50} s={1.4} fill="#1a6e64" />
      <Small x={310} y={85} s={1.3} fill="#2fa8ed" />
      <Small x={28} y={140} s={1.3} fill="#7dc7e2" />
      <Small x={50} y={180} s={1.9} fill="#2fa8ed" />
      <Small x={150} y={225} s={1.9} fill="#1a6e64" />
      <Small x={255} y={238} s={1.3} fill="#7dc7e2" />
      <path
        d="M70 128 C130 82 270 78 330 150 L388 118 L372 190 L388 244 L322 160 C250 215 130 195 70 128Z"
        fill="#1a3e5c"
        stroke="#fff"
        strokeWidth="4"
        strokeLinejoin="round"
        transform="translate(0 -6)"
      />
      <circle cx="94" cy="116" r="4" fill="#fbf8f3" />
      {text && (
        <>
          <text fill="#fff" fontFamily="Fredoka" fontWeight="600" fontSize="22" letterSpacing="3">
            <textPath href="#curveTop">CARDUME</textPath>
          </text>
          <text fill="#2fa8ed" fontFamily="Fredoka" fontWeight="600" fontSize="13" letterSpacing="1.5">
            <textPath href="#curveBot">EVENTS HUB</textPath>
          </text>
        </>
      )}
    </svg>
  )
}

/** Algas marinhas: ramos ondulados que balançam devagar. */
const KELP = [
  { x: 20, h: 170, w: 14, c: '#0f6c61', d: 0 },
  { x: 48, h: 120, w: 10, c: '#6d4fc2', d: 1.2 },
  { x: 72, h: 200, w: 12, c: '#1a8a7a', d: 0.6 },
  { x: 100, h: 140, w: 9, c: '#b9a5f0', d: 2 },
  { x: 124, h: 95, w: 11, c: '#2fa8ed', d: 1.5 },
]

export function Seaweed({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 150 210" className={`pointer-events-none ${className}`} style={flip ? { transform: 'scaleX(-1)' } : undefined} aria-hidden>
      {KELP.map((k) => {
        const top = 210 - k.h
        const mid = (210 + top) / 2
        return (
          <g key={k.x} className="sway" style={{ animationDelay: `-${k.d}s`, transformBox: 'fill-box' }}>
            <path
              d={`M${k.x} 212 C${k.x - 14} ${mid + 30} ${k.x + 14} ${mid - 10} ${k.x} ${top + 30} S${k.x - 4} ${top} ${k.x + 6} ${top}`}
              fill="none"
              stroke={k.c}
              strokeWidth={k.w}
              strokeLinecap="round"
            />
            <ellipse cx={k.x + 9} cy={mid + 12} rx="8" ry="3.5" fill={k.c} transform={`rotate(-35 ${k.x + 9} ${mid + 12})`} />
            <ellipse cx={k.x - 9} cy={mid - 18} rx="7" ry="3" fill={k.c} transform={`rotate(35 ${k.x - 9} ${mid - 18})`} />
          </g>
        )
      })}
    </svg>
  )
}

/** Bolhas subindo. */
export function Bubbles({ className = '' }: { className?: string }) {
  const list = [
    { l: '12%', s: 10, d: 0 },
    { l: '30%', s: 6, d: 2.5 },
    { l: '55%', s: 8, d: 1.2 },
    { l: '72%', s: 5, d: 4 },
    { l: '88%', s: 9, d: 3 },
  ]
  return (
    <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-40 ${className}`} aria-hidden>
      {list.map((b) => (
        <span
          key={b.l}
          className="rise absolute bottom-4 rounded-full border-2 border-sky/60"
          style={{ left: b.l, width: b.s, height: b.s, animationDelay: `${b.d}s` }}
        />
      ))}
    </div>
  )
}

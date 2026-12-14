import { useStore } from '../store'
import { Circles, Logo } from '../components/Brand'
import { Angel, Dev, LongFish, Puffer } from '../components/Mascots'

/**
 * Seleção de perfil para a apresentação do protótipo.
 * No sistema real o Cardume é uma aba do Aquário: o usuário já chega autenticado
 * pelo login do Aquário (RNF01), então não há formulário de login aqui.
 */

// Personas do post-it de stakeholders do Marco II
const PERSONAS = [
  {
    id: 'u-visitante',
    role: 'Visitante',
    who: 'sem login',
    quote: 'Só quero ver os eventos, sem entrar.',
    Mascot: Angel,
    fit: 'h-12 w-12 object-contain',
  },
  {
    id: 'u-aluno',
    role: 'Aluno',
    who: 'Raimundo',
    quote: 'Sou estudante de P1 e quero me integrar!',
    Mascot: Puffer,
    fit: 'h-12 w-12 object-contain',
  },
  {
    id: 'u-gestor',
    role: 'Gestor do grupo',
    who: 'Wesley',
    quote: 'Sou da coordenação e vou validar os eventos.',
    Mascot: LongFish,
    fit: 'h-12 w-12 object-contain',
  },
  {
    id: 'u-admin',
    role: 'Admin do Aquário',
    who: 'Equipe Aquário',
    quote: 'Sou contribuidor do Aquário e apoio o Cardume.',
    Mascot: Dev,
    // A cauda do Dev foi cortada na foto: encostado na borda esquerda do círculo
    fit: 'h-14 w-14 object-cover object-left',
  },
]

export function Login() {
  const { login } = useStore()

  return (
    <div className="flex min-h-dvh">
      {/* Painel da marca (mesmo padrão da página de login do Aquário) */}
      <aside className="relative hidden w-[45%] flex-col items-center justify-center overflow-hidden bg-linear-to-br from-aquario to-aquario/75 px-10 text-center text-white md:flex">
        <Circles />
        <div className="relative z-10 flex flex-col items-center">
          <Logo light large module={false} />
          <p className="mt-6 text-lg text-white/80">Cardume · Eventos do CI</p>
        </div>
      </aside>

      {/* Escolha do perfil */}
      <main className="flex min-w-0 flex-1 flex-col items-center justify-center bg-white p-6">
        <div className="fade-up w-full max-w-md">
          <div className="mb-8 md:hidden">
            <Logo />
          </div>

          <h1 className="text-3xl font-semibold text-slate-900">Escolha um perfil</h1>
          <p className="mt-2 text-sm text-slate-500">Demonstração: no Aquário, o login já foi feito.</p>

          <div className="mt-8 space-y-3">
            {PERSONAS.map(({ id, role, who, quote, Mascot, fit }) => (
              <button
                key={id}
                onClick={() => login(id)}
                className="group flex w-full items-center gap-4 rounded-lg border border-slate-200 bg-white p-4 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-aquario-foam hover:bg-aquario-mist/40 hover:shadow-md"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-aquario-mist">
                  <Mascot className={fit} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-slate-900">{role}</span>
                    <span className="text-xs text-slate-400">{who}</span>
                  </span>
                  <span className="mt-0.5 block text-sm italic text-slate-500">“{quote}”</span>
                </span>
                <svg viewBox="0 0 16 10" className="h-2.5 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-1 group-hover:text-aquario-light" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M1 5h13M10 1l4 4-4 4" />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

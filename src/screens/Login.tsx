import { useState } from 'react'
import { USERS } from '../data'
import { useStore } from '../store'
import { Button, inputCls } from '../components/ui'
import { Bubbles, Logo, Seaweed } from '../components/Brand'
import { Angel, Dev, LongFish, Puffer } from '../components/Mascots'

// Personas do post-it de stakeholders do Marco II
const PERSONAS = [
  { id: 'u-aluno', role: 'Aluno', who: 'Raimundo', quote: 'Sou estudante de P1 e quero me integrar!', Mascot: Puffer, tint: 'bg-brand-soft', flush: false },
  { id: 'u-gestor', role: 'Gestor do grupo', who: 'Wesley', quote: 'Sou da coordenação e vou validar os eventos', Mascot: LongFish, tint: 'bg-lilac', flush: false },
  { id: 'u-admin', role: 'Admin do Aquário', who: 'Equipe Aquário', quote: 'Sou contribuidor do Aquário e apoio o Cardume', Mascot: Dev, tint: 'bg-[#e3f4ef]', flush: true },
]

export function Login() {
  const { login, notify } = useStore()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')

  const submit = () => {
    const user = USERS.find((u) => u.email === email.trim().toLowerCase())
    if (!user) {
      notify('Use um e-mail institucional (@academico.ufpb.br).')
      return
    }
    login(user.id)
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.15fr_1fr]">
      <div className="bg-deep relative flex min-h-[560px] flex-col overflow-hidden px-10 pb-0 pt-14 text-white">
        <div className="relative z-10 flex items-center gap-4">
          <Logo className="w-24" text={false} />
          <div className="leading-tight">
            <p className="text-sm font-semibold text-lavender">Aquário UFPB</p>
            <p className="font-display text-2xl font-semibold">Cardume</p>
          </div>
        </div>

        <div className="relative z-10 mt-14 max-w-md">
          <h1 className="text-5xl font-semibold leading-[1.05]">
            Todo evento do CI <span className="text-brand">nadando</span> no <span className="text-lavender">mesmo cardume.</span>
          </h1>
          <p className="mt-6 text-lg text-slate-300">Conectando alunos, laboratórios e oportunidades no CI.</p>
        </div>

        <Puffer className="bob absolute right-[10%] top-[16%] hidden w-32 lg:block" />
        <Angel className="bob absolute right-[30%] top-[44%] hidden w-28 lg:block [animation-delay:-2s]" />
        <LongFish className="bob absolute right-[6%] top-[58%] hidden w-44 lg:block [animation-delay:-1s]" />

        <Bubbles />
        <Seaweed className="absolute -bottom-2 left-0 w-44" />
        <Seaweed className="absolute -bottom-2 right-0 w-36" flip />
        <div className="mt-auto" />
      </div>

      <div className="flex items-center justify-center bg-white px-6 py-16">
        <div className="w-full max-w-sm">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-lilac text-purple">
            <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="4" /><path d="M4 21c1-5 5-7 8-7s7 2 8 7" /></svg>
          </div>
          <h2 className="text-3xl font-semibold">Entrar</h2>
          <p className="mt-1 text-sm text-slate-500">Com sua conta institucional do Aquário.</p>
          <div className="mt-8 space-y-4">
            <input className={inputCls} type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input className={inputCls} type="password" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && submit()} />
            <Button className="w-full" onClick={submit}>
              Entrar
            </Button>
          </div>

          <div className="mt-10 border-t border-slate-200 pt-6">
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-400">Entrar como (demonstração)</p>
            <div className="space-y-3">
              {PERSONAS.map(({ id, role, who, quote, Mascot, tint, flush }) => (
                <button
                  key={id}
                  onClick={() => login(id)}
                  className="group flex w-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-3 pr-4 text-left transition hover:-translate-y-0.5 hover:border-lavender hover:shadow-md"
                >
                  <span className={`relative flex h-16 w-16 shrink-0 items-center overflow-hidden rounded-xl ${tint} ${flush ? 'justify-start' : 'justify-center'}`}>
                    <Mascot className={`wiggle ${flush ? 'h-14 max-w-none' : 'w-14'}`} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-base font-semibold text-navy">{role}</span>
                      <span className="text-xs text-slate-400">{who}</span>
                    </span>
                    <span className="mt-0.5 block font-[family-name:var(--font-hand)] text-lg leading-snug text-purple-dark">“{quote}”</span>
                  </span>
                  <svg viewBox="0 0 16 10" className="h-2.5 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-1 group-hover:text-purple" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M1 5h13M10 1l4 4-4 4" />
                  </svg>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/** Personagens dos stakeholders, extraídos do desenho original do post-it (traço da equipe, sem redesenho). */
import angel from '../assets/mascots/angel.png'
import dev from '../assets/mascots/dev.png'
import longfish from '../assets/mascots/longfish.png'
import puffer from '../assets/mascots/puffer.png'

interface P {
  className?: string
}

const mascot = (src: string) =>
  function Mascot({ className = '' }: P) {
    return <img src={src} alt="" aria-hidden draggable={false} className={`select-none ${className}`} />
  }

export const Puffer = mascot(puffer)
export const LongFish = mascot(longfish)
// A cauda do Dev foi cortada na foto: use-o sempre encostado na borda esquerda da tela
export const Dev = mascot(dev)
export const Angel = mascot(angel)

export const MASCOT_BY_CATEGORY = { Palestra: Angel, Minicurso: Puffer, Workshop: Puffer, Maratona: LongFish, Reunião: Angel, Outro: Angel } as const

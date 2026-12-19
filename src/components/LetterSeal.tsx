/**
 * @file      src/components/LetterSeal.tsx
 * @for       Menampilkan segel 31.12 bergaya doodle di kanan atas surat.
 * @uses      React, Motion, ./doodle/DoodleSeal
 * @reason    Segel surat memakai lengkung pena yang sama dengan sampul.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-19
 */
import { m } from 'motion/react'
import { DoodleSeal } from './doodle/DoodleSeal'

export type LetterSealProps = {
  open: 'open' | 'closed'
  reduced: boolean
}

const HALF = 'absolute inset-0'
const AMBER_FIELD = {
  background: 'radial-gradient(circle, var(--color-amber) 77%, transparent 79%)',
}

export function sealDurations(reduced: boolean) {
  return { halves: reduced ? 0 : 0.42, label: reduced ? 0 : 0.22 }
}

export function LetterSeal({ open, reduced }: LetterSealProps) {
  const duration = sealDurations(reduced)
  const top = {
    closed: { y: 0, rotate: 0 },
    open: { y: -11, rotate: -17, transition: { duration: duration.halves } },
  }
  const bottom = {
    closed: { y: 0, rotate: 0 },
    open: { y: 11, rotate: 17, transition: { duration: duration.halves } },
  }
  const label = {
    closed: { opacity: 1 },
    open: { opacity: 0, transition: { duration: duration.label } },
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-0 -top-2.5 h-[58px] w-[58px] rotate-[10deg] min-[741px]:-top-5 min-[741px]:h-[76px] min-[741px]:w-[76px]"
    >
      <m.span
        initial={false}
        animate={open}
        variants={top}
        className={HALF}
        style={{ clipPath: 'inset(0% 0% 50% 0%)' }}
      >
        <span className={HALF} style={AMBER_FIELD} />
        <DoodleSeal className="absolute inset-0 h-full w-full text-ink" />
      </m.span>
      <m.span
        initial={false}
        animate={open}
        variants={bottom}
        className={HALF}
        style={{ clipPath: 'inset(50% 0% 0% 0%)' }}
      >
        <span className={HALF} style={AMBER_FIELD} />
        <DoodleSeal className="absolute inset-0 h-full w-full text-ink" />
      </m.span>
      <m.span
        initial={false}
        animate={open}
        variants={label}
        className="absolute inset-0 grid place-items-center font-display text-sm [font-weight:560] text-ink min-[741px]:text-[17px]"
      >
        31.12
      </m.span>
    </div>
  )
}

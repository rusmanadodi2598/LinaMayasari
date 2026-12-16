/**
 * @file      src/sections/Letter.tsx
 * @for       Menampilkan panel surat sebagai kertas yang dibuka dan ditutup.
 * @uses      React, Motion, src/content/card.ts, src/hooks/useLetterOpening.ts
 * @reason    Memberi momen baca yang tenang dengan segel yang terbuka.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     section
 * @stability experimental
 * @since     2026-12-06
 */
import { m, useReducedMotion } from 'motion/react'
import type { RefObject } from 'react'
import { SceneSeam } from '../components/SceneSeam'
import { card } from '../content/card'
import { useLetterOpening } from '../hooks/useLetterOpening'
import { LETTER_CLOSE_MS, LETTER_OPEN_MS } from '../lib/letter'

type Props = {
  isOpen: boolean
  sectionRef: RefObject<HTMLElement | null>
}

const OPEN_S = LETTER_OPEN_MS / 1000
const CLOSE_S = LETTER_CLOSE_MS / 1000

export function Letter({ isOpen, sectionRef }: Props) {
  const reduced = useReducedMotion() === true
  const { hidden } = useLetterOpening(isOpen, reduced)
  const open = isOpen ? 'open' : 'closed'

  const cardShadow = {
    closed: { boxShadow: '0 -2px 28px 0 rgba(10,16,28,0)' },
    open: { boxShadow: '0 -2px 28px 0 rgba(10,16,28,0.22)' },
  }

  const paper = {
    closed: {
      clipPath: 'inset(0% 0% 100% 0%)',
      y: 14,
      transition: { duration: reduced ? 0 : CLOSE_S, ease: [0.4, 0, 1, 1] as const },
    },
    open: {
      clipPath: 'inset(0% 0% 0% 0%)',
      y: 0,
      transition: { duration: reduced ? 0 : OPEN_S, ease: [0.22, 1, 0.36, 1] as const },
    },
  }

  const sealTop = {
    closed: { y: 0, rotate: 0 },
    open: { y: -11, rotate: -17, transition: { duration: reduced ? 0 : 0.42 } },
  }

  const sealBottom = {
    closed: { y: 0, rotate: 0 },
    open: { y: 11, rotate: 17, transition: { duration: reduced ? 0 : 0.42 } },
  }

  const sealLabel = {
    closed: { opacity: 1 },
    open: { opacity: 0, transition: { duration: reduced ? 0 : 0.22 } },
  }

  const body = {
    closed: { opacity: 0, y: 8 },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduced ? 0 : 0.5,
        delay: reduced ? 0 : 0.1,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  }

  return (
    <section
      id="surat"
      ref={sectionRef}
      hidden={hidden}
      tabIndex={-1}
      aria-labelledby="letter-title"
      className="relative border-y border-amber/20 bg-ivory text-ink"
    >
      <SceneSeam edge="top" tone="shade" />
      <SceneSeam edge="bottom" tone="shade" />
      <m.div
        initial={false}
        animate={open}
        variants={cardShadow}
        className="relative z-10 mx-auto max-w-2xl"
      >
        <m.div
          initial={false}
          animate={open}
          variants={paper}
          className="relative origin-top px-6 py-16 sm:px-10 sm:py-24"
        >
          <div className="paper-grain" aria-hidden="true" />
          <div className="relative z-10">
            <div className="relative h-12 w-12" aria-hidden="true">
              <m.span
                variants={sealTop}
                className="absolute inset-0 rounded-full bg-amber"
                style={{ clipPath: 'inset(0% 0% 50% 0%)' }}
              />
              <m.span
                variants={sealBottom}
                className="absolute inset-0 rounded-full bg-amber"
                style={{ clipPath: 'inset(50% 0% 0% 0%)' }}
              />
              <m.span
                variants={sealLabel}
                className="absolute inset-0 flex items-center justify-center font-display text-xs text-ink"
              >
                31.12
              </m.span>
            </div>

            <m.div initial={false} animate={open} variants={body}>
              <h2
                id="letter-title"
                className="mt-8 font-display text-4xl leading-tight sm:text-5xl"
              >
                {card.greeting}
              </h2>
              <div className="mt-8 space-y-5 text-base leading-relaxed text-ink/80">
                {card.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <p className="mt-12 font-display text-xl">{card.sender}</p>
            </m.div>
          </div>
        </m.div>
      </m.div>
    </section>
  )
}

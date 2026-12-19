/**
 * @file      src/sections/Letter.tsx
 * @for       Menampilkan panel surat malam yang dibuka dan ditutup.
 * @uses      React, Motion, src/content/card.ts, src/hooks/useLetterOpening.ts, src/components/LetterFrame.tsx, src/components/LetterSeal.tsx, src/components/SenderSignature.tsx, src/components/doodle/*
 * @reason    Memberi momen baca yang tenang dengan segel yang terbuka.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     section
 * @stability experimental
 * @since     2026-12-06
 */
import { m, useReducedMotion } from 'motion/react'
import type { RefObject } from 'react'
import { DoodleHatch } from '../components/doodle/DoodleHatch'
import { DoodleHighlight } from '../components/doodle/DoodleHighlight'
import { DoodleNumber } from '../components/doodle/DoodleNumber'
import { DoodlePostlines } from '../components/doodle/DoodlePostlines'
import { DoodlePostmark } from '../components/doodle/DoodlePostmark'
import { DoodleSpark } from '../components/doodle/DoodleSpark'
import { DoodleStar } from '../components/doodle/DoodleStar'
import { DoodleUnderline } from '../components/doodle/DoodleUnderline'
import { EnvelopeFlap } from '../components/EnvelopeFlap'
import { LetterFrame } from '../components/LetterFrame'
import { LetterSeal } from '../components/LetterSeal'
import { SceneSeam } from '../components/SceneSeam'
import { SenderSignature } from '../components/SenderSignature'
import { card } from '../content/card'
import { useLetterOpening } from '../hooks/useLetterOpening'
import { LETTER_CLOSE_MS, LETTER_FLAP_MS, LETTER_OPEN_MS } from '../lib/letter'
import { revealDelay } from '../lib/reveal'

type Props = {
  isOpen: boolean
  sectionRef: RefObject<HTMLElement | null>
}

const OPEN_S = LETTER_OPEN_MS / 1000
const CLOSE_S = LETTER_CLOSE_MS / 1000
const FLAP_S = LETTER_FLAP_MS / 1000
const FLAP_MS = LETTER_FLAP_MS

function renderLead(paragraph: string, highlight: string) {
  const at = highlight ? paragraph.indexOf(highlight) : -1
  const drop = (
    <span className="letter-drop relative float-left mt-1.5 mr-3 font-display text-[62px] leading-[0.86] font-medium text-amber after:pointer-events-none after:absolute after:inset-[-6px_-8px_-4px_-10px] after:-rotate-6 after:rounded-[52%_48%_50%_52%/48%_52%_49%_51%] after:border-[1.8px] after:border-amber after:opacity-85 after:content-['']">
      {paragraph.charAt(0)}
    </span>
  )
  if (at < 1) {
    return (
      <>
        {drop}
        {paragraph.slice(1)}
      </>
    )
  }
  return (
    <>
      {drop}
      {paragraph.slice(1, at)}
      <DoodleHighlight>{highlight}</DoodleHighlight>
      {paragraph.slice(at + highlight.length)}
    </>
  )
}

export function Letter({ isOpen, sectionRef }: Props) {
  const reduced = useReducedMotion() === true
  const { hidden } = useLetterOpening(isOpen, reduced)
  const open = isOpen ? 'open' : 'closed'

  const cardShadow = {
    closed: {
      boxShadow: '0 -2px 28px 0 rgba(10,16,28,0)',
      transition: { duration: reduced ? 0 : CLOSE_S },
    },
    open: {
      boxShadow: '0 -2px 28px 0 rgba(10,16,28,0.22)',
      transition: { duration: reduced ? 0 : OPEN_S, delay: reduced ? 0 : FLAP_S },
    },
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
      transition: {
        duration: reduced ? 0 : OPEN_S,
        delay: reduced ? 0 : FLAP_S,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  }

  const body = {
    closed: { opacity: 0, y: 8 },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduced ? 0 : 0.5,
        delay: reduced ? 0 : FLAP_S + 0.1,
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
      className="relative scroll-mt-24 border-y border-ivory/10 bg-ink text-ivory"
    >
      <SceneSeam edge="top" tone="warm" />
      <SceneSeam edge="bottom" tone="warm" />
      <m.div
        initial={false}
        animate={open}
        variants={cardShadow}
        className="relative z-10 mx-auto max-w-2xl"
      >
        <EnvelopeFlap open={open} reduced={reduced} />
        <DoodleHatch className="absolute top-[46%] -left-20 hidden w-[112px] rotate-[-5deg] text-amber opacity-70 min-[1024px]:block" />
        <DoodlePostmark className="postmark-stamp absolute -top-14 right-3 w-[98px] rotate-[-8deg] text-amber opacity-85 md:-top-20 md:-right-5 md:w-[152px]" />
        <DoodlePostlines className="pointer-events-none absolute -top-5 right-[112px] hidden w-[64px] rotate-[3deg] text-amber opacity-60 md:block md:right-[164px] md:w-[74px]" />
        <m.div
          initial={false}
          animate={open}
          variants={paper}
          className="relative origin-top px-6 py-16 sm:px-10 sm:py-24"
        >
          <div
            className="pointer-events-none absolute inset-3 sm:inset-5"
            style={revealDelay(FLAP_MS)}
          >
            <LetterFrame className="reveal h-full w-full text-ivory/30" />
          </div>
          <div className="relative z-10">
            <div
              aria-hidden="true"
              className="reveal pointer-events-none absolute left-5 top-5 flex items-start gap-1.5 sm:left-7 sm:top-7"
              style={revealDelay(FLAP_MS + 80)}
            >
              <DoodleStar filled className="w-5 text-amber sm:w-6" />
              <DoodleStar className="mt-4 w-3 text-ivory/70" />
            </div>
            <LetterSeal open={open} reduced={reduced} />

            <m.div initial={false} animate={open} variants={body}>
              <div
                className="reveal flex w-fit items-center gap-5 pt-16 sm:pt-20"
                style={revealDelay(FLAP_MS + 120)}
              >
                <span className="hidden min-[480px]:inline-flex">
                  <DoodleNumber value="02" />
                </span>
                <div className="flex w-fit flex-col">
                  <h2
                    id="letter-title"
                    className="font-display text-4xl italic leading-tight sm:text-5xl"
                  >
                    {card.greeting}
                  </h2>
                  <DoodleUnderline className="reveal wipe [--reveal-delay:520ms] -mt-1 block h-4 w-full text-ivory" />
                </div>
              </div>
              <div className="mt-8 space-y-5 text-base leading-relaxed text-ivory/80">
                {card.paragraphs.map((paragraph, index) => (
                  <p
                    key={paragraph}
                    className="reveal"
                    style={revealDelay(FLAP_MS + 260 + index * 90)}
                  >
                    {index === 0 ? renderLead(paragraph, card.letterHighlight) : paragraph}
                  </p>
                ))}
              </div>
              <SenderSignature
                name={card.sender}
                note={card.notes.letterNote}
                delay={FLAP_MS + 760}
              />
            </m.div>
            <DoodleSpark className="reveal draw [--reveal-delay:760ms] absolute bottom-6 right-5 w-[88px] text-ivory/60 sm:bottom-8 sm:right-8" />
          </div>
        </m.div>
      </m.div>
    </section>
  )
}

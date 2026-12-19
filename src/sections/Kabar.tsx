/**
 * @file      src/sections/Kabar.tsx
 * @for       Menanyakan satu kabar dengan tiga kartu doodle dan satu pesan.
 * @uses      React, Motion, src/components/SceneSeam.tsx, src/components/doodle/DoodleFrame.tsx, src/components/doodle/DoodleIcon.tsx, src/components/doodle/DoodleSpark.tsx, src/components/doodle/DoodleStar.tsx, src/components/doodle/DoodleTape.tsx, src/components/doodle/DoodleUnderline.tsx, src/content/card.ts, src/lib/persist.ts
 * @reason    Memberi satu momen interaktif yang tenang sebelum lilin.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     section
 * @stability experimental
 * @since     2026-12-08
 */
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { DoodleFrame } from '../components/doodle/DoodleFrame'
import { DoodleHighlight } from '../components/doodle/DoodleHighlight'
import { DoodleIcon, type DoodleIconName } from '../components/doodle/DoodleIcon'
import { DoodleNumber } from '../components/doodle/DoodleNumber'
import { DoodleSpark } from '../components/doodle/DoodleSpark'
import { DoodleStar } from '../components/doodle/DoodleStar'
import { DoodleTape } from '../components/doodle/DoodleTape'
import { DoodleUnderline } from '../components/doodle/DoodleUnderline'
import { SceneSeam } from '../components/SceneSeam'
import { card } from '../content/card'
import { clearKabarChoice, loadKabarChoice, saveKabarChoice } from '../lib/persist'
import { revealDelay } from '../lib/reveal'

type Props = {
  isOpen: boolean
}

const CHOICE_IDS = card.kabar.choices.map((choice) => choice.id)

const CHOICE_ICON: Record<string, DoodleIconName> = {
  ketenangan: 'calm',
  keberanian: 'courage',
  keberuntungan: 'luck',
}

const CHOICE_BASE =
  "group relative inline-flex min-h-[52px] cursor-pointer items-center gap-2.5 rounded-[10px_13px_11px_12px/12px_10px_13px_11px] border-2 bg-ivory px-4 py-2.5 text-[15px] font-semibold text-ink shadow-sticker-amber transition-[border-color,transform] before:pointer-events-none before:absolute before:inset-[-6px_-5px_-4px_-6px] before:-rotate-[0.9deg] before:rounded-[14px_16px_13px_15px/15px_13px_16px_14px] before:border-[1.5px] before:border-ivory/40 before:content-[''] hover:-rotate-[0.6deg] active:scale-[0.97]"

function renderQuestion(question: string, highlight?: string) {
  const at = highlight ? question.indexOf(highlight) : -1
  if (!highlight || at < 0) return question
  return (
    <>
      {question.slice(0, at)}
      <DoodleHighlight>{highlight}</DoodleHighlight>
      {question.slice(at + highlight.length)}
    </>
  )
}

export function Kabar({ isOpen }: Props) {
  const [selected, setSelected] = useState<string | null>(() => loadKabarChoice(CHOICE_IDS))
  const reduced = useReducedMotion() === true
  const firstChoiceRef = useRef<HTMLButtonElement>(null)
  const refocusRef = useRef(false)
  const active = card.kabar.choices.find((choice) => choice.id === selected) ?? null
  const visibleChoices = selected
    ? card.kabar.choices.filter((choice) => choice.id === selected)
    : card.kabar.choices

  useEffect(() => {
    if (selected === null && refocusRef.current) {
      refocusRef.current = false
      firstChoiceRef.current?.focus()
    }
  }, [selected])

  function choose(id: string) {
    setSelected(id)
    saveKabarChoice(id)
  }

  function resetChoice() {
    refocusRef.current = true
    setSelected(null)
    clearKabarChoice()
  }

  return (
    <section
      id="kabar"
      hidden={!isOpen}
      aria-labelledby="kabar-title"
      className="relative bg-ink px-4 pb-20 sm:px-10 sm:pb-28"
    >
      <SceneSeam edge="top" tone="warm" />
      <div className="relative mx-auto w-full max-w-2xl pt-8 sm:pt-12">
        <DoodleFrame className="reveal absolute inset-0 h-full w-full text-ivory/20" />
        <div className="relative flex flex-col items-center px-5 py-10 text-center sm:px-10 sm:py-12">
          <DoodleSpark className="reveal draw w-[72px] text-amber sm:w-[90px]" />
          <div className="mt-5 flex items-center gap-2.5">
            <span className="hidden min-[480px]:inline-flex">
              <DoodleNumber value="04" />
            </span>
            <DoodleStar
              filled
              className="reveal [--reveal-delay:160ms] hidden w-4 text-amber sm:block"
            />
            <div className="reveal flex w-fit flex-col items-center" style={revealDelay(80)}>
              <h2
                id="kabar-title"
                className="font-display text-[clamp(1.9rem,4vw,3rem)] leading-[1.15] tracking-[-0.04em] text-ivory"
              >
                Satu <em className="text-amber">kabar</em>
              </h2>
              <DoodleUnderline className="reveal wipe [--reveal-delay:200ms] -mt-1 block h-3 w-full text-amber/80" />
            </div>
            <DoodleStar className="reveal [--reveal-delay:240ms] hidden w-3.5 text-ivory/70 sm:block" />
          </div>

          <p
            className="reveal mt-5 max-w-[38ch] text-balance font-display text-[clamp(1.3rem,2.6vw,1.6rem)] italic leading-[1.3] text-ivory/90"
            style={revealDelay(140)}
          >
            {renderQuestion(card.kabar.question, card.kabar.questionHighlight)}
          </p>

          <div
            id="kabar-choices"
            className="reveal mt-8 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-5"
            style={revealDelay(220)}
          >
            <AnimatePresence initial={false}>
              {visibleChoices.map((choice, index) => {
                const isActive = choice.id === selected
                const icon = CHOICE_ICON[choice.id]
                return (
                  <m.button
                    key={choice.id}
                    ref={index === 0 ? firstChoiceRef : undefined}
                    type="button"
                    onClick={() => choose(choice.id)}
                    aria-pressed={isActive}
                    initial={reduced ? false : { opacity: 0, scale: 0.9, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.7, y: 8 }}
                    transition={{ duration: reduced ? 0 : 0.22, ease: 'easeOut' }}
                    className={`${CHOICE_BASE} ${
                      isActive ? 'stamp-in border-ink' : 'border-ink/40 hover:border-ink'
                    }`}
                  >
                    {isActive ? (
                      <DoodleTape className="absolute -top-3 left-1/2 w-11 -translate-x-1/2 -rotate-[3deg] text-amber" />
                    ) : null}
                    {icon ? (
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                          isActive
                            ? 'border-ink bg-amber text-ink'
                            : 'border-ink/35 text-ink/70 group-hover:border-ink group-hover:text-ink'
                        }`}
                      >
                        <DoodleIcon name={icon} className="h-[22px] w-[22px]" />
                      </span>
                    ) : null}
                    <span className="relative">
                      {choice.label}
                      {isActive ? (
                        <DoodleUnderline className="absolute -bottom-1.5 left-1/2 h-2 w-[105%] -translate-x-1/2 text-ink" />
                      ) : null}
                    </span>
                  </m.button>
                )
              })}
            </AnimatePresence>
          </div>

          <div aria-live="polite" className="w-full">
            {active ? (
              <p
                key={active.id}
                className="kabar-reveal mx-auto mt-8 max-w-[42ch] text-balance font-display text-[23px] italic leading-[1.45] text-ivory"
              >
                {active.message}
              </p>
            ) : null}
          </div>

          {selected ? (
            <button
              type="button"
              onClick={resetChoice}
              className="rise-in mt-4 inline-flex min-h-11 cursor-pointer items-center px-3 text-sm text-ivory/85 underline decoration-dotted underline-offset-4 transition-colors hover:text-amber active:translate-y-px"
            >
              Ganti pilihan
            </button>
          ) : null}
        </div>
      </div>
    </section>
  )
}

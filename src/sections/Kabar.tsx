/**
 * @file      src/sections/Kabar.tsx
 * @for       Menanyakan satu kabar dengan tiga pilihan doodle dan satu pesan.
 * @uses      React, src/components/SceneSeam.tsx, src/components/doodle/DoodleSpark.tsx, src/components/doodle/DoodleUnderline.tsx, src/content/card.ts, src/lib/persist.ts
 * @reason    Memberi satu momen interaktif yang tenang sebelum lilin.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     section
 * @stability experimental
 * @since     2026-12-08
 */
import { useState } from 'react'
import { SceneSeam } from '../components/SceneSeam'
import { DoodleSpark } from '../components/doodle/DoodleSpark'
import { DoodleUnderline } from '../components/doodle/DoodleUnderline'
import { card } from '../content/card'
import { loadKabarChoice, saveKabarChoice } from '../lib/persist'

type Props = {
  isOpen: boolean
}

const CHOICE_IDS = card.kabar.choices.map((choice) => choice.id)

const CHOICE_BASE =
  'relative inline-flex min-h-11 cursor-pointer items-center justify-center rounded-[13px_16px_14px_11px/16px_11px_15px_12px] border px-5 py-2.5 text-[15px] font-medium transition-[color,border-color,box-shadow]'

export function Kabar({ isOpen }: Props) {
  const [selected, setSelected] = useState<string | null>(() => loadKabarChoice(CHOICE_IDS))
  const active = card.kabar.choices.find((choice) => choice.id === selected) ?? null

  function choose(id: string) {
    setSelected(id)
    saveKabarChoice(id)
  }

  return (
    <section
      id="kabar"
      hidden={!isOpen}
      aria-labelledby="kabar-title"
      className="relative bg-ink px-6 pb-20 sm:px-10 sm:pb-28"
    >
      <SceneSeam edge="top" tone="warm" />
      <div className="relative mx-auto flex max-w-xl flex-col items-center pt-12 text-center sm:pt-16">
        <DoodleSpark className="w-[76px] text-amber sm:w-[90px]" />
        <h2
          id="kabar-title"
          className="mt-6 font-display text-[clamp(1.9rem,4vw,3rem)] leading-[1.15] tracking-[-0.04em] text-ivory"
        >
          Satu <em className="text-amber">kabar</em>
        </h2>
        <p className="mt-4 max-w-[42ch] text-[17px] leading-[1.6] text-ivory/90 sm:text-lg">
          {card.kabar.question}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3.5">
          {card.kabar.choices.map((choice) => {
            const isActive = choice.id === selected
            return (
              <button
                key={choice.id}
                type="button"
                onClick={() => choose(choice.id)}
                aria-pressed={isActive}
                className={`${CHOICE_BASE} ${
                  isActive
                    ? 'border-amber text-amber'
                    : 'border-ivory/35 text-ivory hover:border-amber hover:text-amber hover:shadow-[inset_0_0_0_1px_currentColor]'
                }`}
              >
                {choice.label}
                {isActive ? (
                  <DoodleUnderline className="absolute -bottom-0.5 left-1/2 h-2.5 w-[70%] -translate-x-1/2 text-amber" />
                ) : null}
              </button>
            )
          })}
        </div>

        <div aria-live="polite" className="w-full">
          {active ? (
            <p
              key={active.id}
              className="kabar-reveal mx-auto mt-[30px] max-w-[42ch] text-balance font-display text-[23px] italic leading-[1.45] text-ivory"
            >
              {active.message}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  )
}

/**
 * @file      src/sections/Kabar.tsx
 * @for       Menanyakan satu kabar dengan tiga pilihan dan satu pesan.
 * @uses      React, src/components/SceneSeam.tsx, src/content/card.ts
 * @reason    Memberi satu momen interaktif yang tenang sebelum lilin.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     section
 * @stability experimental
 * @since     2026-12-08
 */
import { useState } from 'react'
import { SceneSeam } from '../components/SceneSeam'
import { card } from '../content/card'
import { loadKabarChoice, saveKabarChoice } from '../lib/persist'

type Props = {
  isOpen: boolean
}

const CHOICE_IDS = card.kabar.choices.map((choice) => choice.id)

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
      <div className="relative mx-auto max-w-xl border-t border-ivory/10 pt-12 text-center sm:pt-16">
        <h2 id="kabar-title" className="font-display text-3xl text-ivory sm:text-4xl">
          Satu kabar
        </h2>
        <p className="mt-6 text-balance font-display text-xl leading-snug text-ivory sm:text-2xl">
          {card.kabar.question}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {card.kabar.choices.map((choice) => {
            const isActive = choice.id === selected
            return (
              <button
                key={choice.id}
                type="button"
                onClick={() => choose(choice.id)}
                aria-pressed={isActive}
                className={`min-h-11 cursor-pointer border px-5 py-2 text-sm transition-[color,border-color,background-color] ${
                  isActive
                    ? 'border-amber bg-amber/10 text-amber'
                    : 'border-ivory/30 text-ivory hover:border-amber hover:text-amber'
                }`}
              >
                {choice.label}
              </button>
            )
          })}
        </div>

        <div aria-live="polite" className="mt-8 min-h-24">
          {active ? (
            <p
              key={active.id}
              className="kabar-reveal mx-auto max-w-md text-balance text-base leading-relaxed text-ivory/90"
            >
              {active.message}
            </p>
          ) : (
            <p className="mx-auto max-w-md text-sm text-muted">{card.kabar.hint}</p>
          )}
        </div>
      </div>
    </section>
  )
}

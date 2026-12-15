/**
 * @file      src/sections/Photos.tsx
 * @for       Menampilkan korsel foto kenangan setelah surat.
 * @uses      React, src/content/card.ts, src/components/PhotoCarousel.tsx
 * @reason    Memberi ruang pada foto asli dengan ritme sampul game.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     section
 * @stability experimental
 * @since     2026-12-06
 */
import { PhotoCarousel } from '../components/PhotoCarousel'
import { SceneSeam } from '../components/SceneSeam'
import { card } from '../content/card'

type Props = {
  isOpen: boolean
}

export function Photos({ isOpen }: Props) {
  return (
    <section
      id="foto"
      hidden={!isOpen}
      aria-labelledby="photos-title"
      className="relative bg-ink px-6 pb-20 sm:px-10 sm:pb-28"
    >
      <SceneSeam edge="top" tone="ivory" />
      <div className="mx-auto max-w-5xl border-t border-ivory/10 pt-12 sm:pt-16">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 id="photos-title" className="font-display text-3xl text-ivory sm:text-4xl">
            Foto kenangan
          </h2>
          <p className="text-sm text-muted">Geser atau pakai panah.</p>
        </div>
      </div>

      <PhotoCarousel photos={card.photos} />
    </section>
  )
}

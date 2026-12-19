/**
 * @file      src/sections/Photos.tsx
 * @for       Menampilkan korsel foto kenangan setelah surat.
 * @uses      React, src/content/card.ts, src/components/PhotoCarousel.tsx
 * @reason    Memberi ruang pada foto asli dengan ritme galeri doodle.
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
      <div className="mx-auto w-full max-w-[1220px] pt-10 sm:pt-14">
        <PhotoCarousel photos={card.photos} />
      </div>
    </section>
  )
}

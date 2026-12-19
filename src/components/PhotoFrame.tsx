/**
 * @file      src/components/PhotoFrame.tsx
 * @for       Menampilkan satu foto kenangan atau placeholder-nya dalam bingkai kertas.
 * @uses      React, src/content/types.ts, src/components/doodle/DoodleTape.tsx
 * @reason    Menjaga bingkai, caption, dan fallback foto konsisten dengan gaya doodle.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-06
 */
import { useState } from 'react'
import type { Photo } from '../content/types'
import { DoodleTape, type TapeVariant } from './doodle/DoodleTape'

type Props = {
  photo: Photo
  index: number
}

const TAPE_VARIANTS: TapeVariant[] = ['amber-stripe', 'muted-dots', 'ivory-line']
const TAPE_ROTATIONS = ['-rotate-[6deg]', 'rotate-[4deg]', '-rotate-[2deg]']

export function PhotoFrame({ photo, index }: Props) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const label = `[FOTO ${index + 1}]`
  const variant = TAPE_VARIANTS[index % TAPE_VARIANTS.length]
  const rotation = TAPE_ROTATIONS[index % TAPE_ROTATIONS.length]

  return (
    <figure className="relative flex h-full flex-col bg-ivory px-3.5 pt-3.5 pb-[52px] text-ink shadow-sticker">
      <DoodleTape
        variant={variant}
        className={`absolute -top-[15px] left-1/2 w-[104px] max-w-[42%] -translate-x-1/2 ${rotation} text-amber`}
      />
      <div className="aspect-[4/5] shrink-0 overflow-hidden bg-ink-2">
        {photo.src !== null && !failed ? (
          <img
            src={photo.src}
            width={photo.width}
            height={photo.height}
            alt={photo.alt}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover transition-opacity duration-500 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ) : (
          <div className="flex h-full items-center justify-center px-4">
            <span className="text-center font-display text-lg text-muted">{label}</span>
          </div>
        )}
      </div>
      {photo.src !== null && !failed ? (
        photo.caption || photo.dateLabel ? (
          <figcaption className="px-1.5 pt-3 text-[15px] leading-normal text-ink/70">
            {photo.caption ? <span className="block">{photo.caption}</span> : null}
            {photo.dateLabel ? (
              <span className="mt-2 block text-center font-hand text-xl leading-none text-ink/70">
                {photo.dateLabel}
              </span>
            ) : null}
          </figcaption>
        ) : null
      ) : (
        <figcaption className="px-1.5 pt-3 text-[15px] leading-normal text-ink/70">
          {`[CAPTION ${index + 1}]`}
        </figcaption>
      )}
    </figure>
  )
}

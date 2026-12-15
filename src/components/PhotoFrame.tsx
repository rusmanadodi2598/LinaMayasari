/**
 * @file      src/components/PhotoFrame.tsx
 * @for       Menampilkan satu foto kenangan atau placeholder-nya.
 * @uses      React, src/content/types.ts
 * @reason    Menjaga bingkai, caption, dan fallback foto konsisten.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-06
 */
import { useState } from 'react'
import type { Photo } from '../content/types'

type Props = {
  photo: Photo
  index: number
}

export function PhotoFrame({ photo, index }: Props) {
  const [failed, setFailed] = useState(false)
  const label = `[FOTO ${index + 1}]`

  return (
    <figure className="flex h-full flex-col bg-ivory p-2 pb-3 text-ink">
      <div className="aspect-[4/5] shrink-0 overflow-hidden bg-ink-2">
        {photo.src !== null && !failed ? (
          <img
            src={photo.src}
            width={photo.width}
            height={photo.height}
            alt={photo.alt}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center px-4">
            <span className="text-center font-display text-lg text-muted">{label}</span>
          </div>
        )}
      </div>
      {photo.src !== null && !failed ? (
        photo.caption ? (
          <figcaption className="px-1 pt-3 text-sm leading-relaxed text-ink/70">
            {photo.caption}
          </figcaption>
        ) : null
      ) : (
        <figcaption className="px-1 pt-3 text-sm leading-relaxed text-ink/70">
          {`[CAPTION ${index + 1}]`}
        </figcaption>
      )}
    </figure>
  )
}

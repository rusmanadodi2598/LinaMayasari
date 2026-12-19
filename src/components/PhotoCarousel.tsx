/**
 * @file      src/components/PhotoCarousel.tsx
 * @for       Menampilkan foto sebagai korsel grid dengan panah di baris judul.
 * @uses      React, src/components/PhotoFrame.tsx, src/components/doodle/DoodleArrow.tsx, src/content/types.ts
 * @reason    Memberi ritme galeri doodle: judul italic amber dan tiga bingkai per layar.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-07
 */
import { type CSSProperties, useEffect, useRef, useState } from 'react'
import type { Photo } from '../content/types'
import { useActivePhoto } from '../hooks/useActivePhoto'
import { revealDelay } from '../lib/reveal'
import { DoodleArrow } from './doodle/DoodleArrow'
import { DoodleNumber } from './doodle/DoodleNumber'
import { PhotoFrame } from './PhotoFrame'

type Props = {
  photos: Photo[]
}

const TILTS = ['-2.6deg', '1.8deg', '-1.1deg', '2.2deg', '-1.8deg']

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function PhotoCarousel({ photos }: Props) {
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(photos.length > 1)
  const trackRef = useRef<HTMLUListElement>(null)
  const activeIndex = useActivePhoto(trackRef, photos.length)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    function updateArrows() {
      const element = trackRef.current
      if (!element) return

      const maxScroll = element.scrollWidth - element.clientWidth
      setCanPrev(element.scrollLeft > 1)
      setCanNext(element.scrollLeft < maxScroll - 1)
    }

    updateArrows()
    track.addEventListener('scroll', updateArrows, { passive: true })
    const observer = new ResizeObserver(updateArrows)
    observer.observe(track)

    return () => {
      track.removeEventListener('scroll', updateArrows)
      observer.disconnect()
    }
  }, [])

  function scrollByPage(direction: 1 | -1) {
    const track = trackRef.current
    if (!track) return

    const styles = window.getComputedStyle(track)
    const paddingLeft = Number.parseFloat(styles.paddingLeft)
    const paddingRight = Number.parseFloat(styles.paddingRight)
    const page = track.clientWidth - paddingLeft - paddingRight
    const maxScroll = track.scrollWidth - track.clientWidth
    const target = Math.max(0, Math.min(maxScroll, track.scrollLeft + direction * page))

    track.scrollTo({ left: target, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }

  const arrowClass =
    'group flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-ivory/40 text-ivory transition-[color,border-color] hover:border-amber hover:text-amber active:translate-y-px disabled:pointer-events-none disabled:opacity-30'

  return (
    <div className="photo-carousel relative">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div className="flex items-center gap-5">
          <span className="hidden min-[480px]:inline-flex">
            <DoodleNumber value="03" />
          </span>
          <h2
            id="photos-title"
            className="reveal font-display text-[clamp(1.9rem,4vw,3rem)] leading-[1.15] tracking-[-0.04em] text-ivory"
          >
            Foto <em className="text-amber">kenangan</em>
          </h2>
        </div>
        {photos.length > 1 ? (
          <div className="photo-arrows ml-auto flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollByPage(-1)}
              disabled={!canPrev}
              aria-label="Foto sebelumnya"
              aria-controls="galeri-foto"
              className={arrowClass}
            >
              <DoodleArrow className="h-5 w-6 -scale-x-100 transition-transform duration-200 group-hover:-translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByPage(1)}
              disabled={!canNext}
              aria-label="Foto berikutnya"
              aria-controls="galeri-foto"
              className={arrowClass}
            >
              <DoodleArrow className="h-5 w-6 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        ) : null}
      </div>

      {photos.length === 0 ? (
        <p className="mt-8 text-sm text-muted">Belum ada foto untuk ditampilkan.</p>
      ) : (
        <section aria-roledescription="carousel" aria-label="Galeri foto kenangan">
          <ul id="galeri-foto" ref={trackRef} className="photo-track list-none">
            {photos.map((photo, index) => (
              <li
                key={photo.id}
                aria-roledescription="slide"
                aria-label={`Foto ${index + 1} dari ${photos.length}`}
                className={`photo-card reveal rotate-[var(--tilt)] transition-transform duration-300 ease-out hover:-translate-y-1 hover:rotate-0 ${
                  index === activeIndex ? 'photo-card--drift' : ''
                }`}
                style={
                  {
                    ...revealDelay(index * 70),
                    '--tilt': TILTS[index % TILTS.length],
                  } as CSSProperties
                }
              >
                <PhotoFrame photo={photo} index={index} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

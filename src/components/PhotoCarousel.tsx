/**
 * @file      src/components/PhotoCarousel.tsx
 * @for       Menampilkan foto sebagai baris korsel dengan panah di tepi layar.
 * @uses      React, src/components/PhotoFrame.tsx, src/content/types.ts
 * @reason    Memberi ritme sampul game pada foto tanpa kehilangan kontrol keyboard.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-07
 */
import { useEffect, useRef, useState } from 'react'
import type { Photo } from '../content/types'
import { useActivePhoto } from '../hooks/useActivePhoto'
import { PhotoFrame } from './PhotoFrame'

type Props = {
  photos: Photo[]
}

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

  if (photos.length === 0) {
    return <p className="mt-8 text-sm text-muted">Belum ada foto untuk ditampilkan.</p>
  }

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

  return (
    <div className="photo-carousel relative mt-8">
      <section aria-roledescription="carousel" aria-label="Galeri foto kenangan">
        <ul
          id="galeri-foto"
          ref={trackRef}
          className="photo-track flex list-none gap-4 overflow-x-auto pt-2 pb-6"
        >
          {photos.map((photo, index) => (
            <li
              key={photo.id}
              aria-roledescription="slide"
              aria-label={`Foto ${index + 1} dari ${photos.length}`}
              className={`photo-card shrink-0 transition-transform duration-300 ease-out hover:-translate-y-1 ${
                index === activeIndex ? 'photo-card--drift' : ''
              }`}
            >
              <PhotoFrame photo={photo} index={index} />
            </li>
          ))}
        </ul>
      </section>

      {photos.length > 1 ? (
        <div className="pointer-events-none absolute -left-6 -right-6 top-2 bottom-6 z-10 flex items-center justify-between sm:-left-10 sm:-right-10">
          <button
            type="button"
            onClick={() => scrollByPage(-1)}
            disabled={!canPrev}
            aria-label="Foto sebelumnya"
            aria-controls="galeri-foto"
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center border border-ivory/30 bg-ink/85 text-ivory shadow-[0_12px_30px_-12px_rgba(0,0,0,0.9)] transition-[color,border-color,opacity] hover:border-amber hover:text-amber disabled:pointer-events-none disabled:opacity-30"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M15 5 8 12l7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollByPage(1)}
            disabled={!canNext}
            aria-label="Foto berikutnya"
            aria-controls="galeri-foto"
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center border border-ivory/30 bg-ink/85 text-ivory shadow-[0_12px_30px_-12px_rgba(0,0,0,0.9)] transition-[color,border-color,opacity] hover:border-amber hover:text-amber disabled:pointer-events-none disabled:opacity-30"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="m9 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      ) : null}
    </div>
  )
}

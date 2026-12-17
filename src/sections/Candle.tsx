/**
 * @file      src/sections/Candle.tsx
 * @for       Menampilkan lilin dan pesan penutup setelah ditiup.
 * @uses      React, canvas-confetti, src/content/card.ts
 * @reason    Menutup kartu dengan satu aksi dan satu momen perayaan.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     section
 * @stability experimental
 * @since     2026-12-06
 */
import confetti from 'canvas-confetti'
import { useRef, useState } from 'react'
import { SceneSeam } from '../components/SceneSeam'
import { card } from '../content/card'
import { useBlowGesture } from '../hooks/useBlowGesture'

type Props = {
  isOpen: boolean
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function Candle({ isOpen }: Props) {
  const [isBlown, setIsBlown] = useState(false)
  const hasCelebrated = useRef(false)
  const figureRef = useRef<HTMLDivElement>(null)

  useBlowGesture(figureRef, !isBlown, handleBlow)

  function handleBlow() {
    if (isBlown) {
      setIsBlown(false)
      return
    }

    setIsBlown(true)

    if (hasCelebrated.current) return
    hasCelebrated.current = true

    if (prefersReducedMotion()) return

    void confetti({
      particleCount: 90,
      spread: 65,
      startVelocity: 34,
      gravity: 0.9,
      ticks: 180,
      origin: { x: 0.5, y: 0.62 },
      colors: ['#E7B45C', '#F4EBDD', '#B9C1D0'],
      disableForReducedMotion: true,
      zIndex: 60,
    })
  }

  return (
    <section
      id="lilin"
      hidden={!isOpen}
      aria-labelledby="candle-title"
      className="relative overflow-hidden bg-ink px-6 pb-24 pt-8 sm:px-10 sm:pb-32"
    >
      <SceneSeam edge="top" tone="warm" />
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto h-64 w-64 -translate-y-1/2 rounded-full bg-amber/5 blur-3xl"
        aria-hidden="true"
      />
      <div aria-hidden="true" className={`candle-warmth ${isBlown ? 'candle-warmth--off' : ''}`} />
      <div className="relative mx-auto flex max-w-xl flex-col items-center border-t border-ivory/10 pt-16 text-center sm:pt-24">
        <h2 id="candle-title" className="font-display text-3xl text-ivory sm:text-4xl">
          Satu cahaya terakhir
        </h2>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
          Satu tiupan kecil untuk menutup tahun.
        </p>

        <div
          ref={figureRef}
          className={`relative mt-16 flex flex-col items-center ${isBlown ? '' : 'touch-none'}`}
          aria-hidden="true"
        >
          <div className="relative h-56 aspect-[48/220] sm:h-64">
            <div
              className={`absolute -bottom-2 left-1/2 h-10 w-40 -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(231,180,92,0.28),transparent_70%)] blur-xl transition-opacity duration-500 ${
                isBlown ? 'opacity-30' : 'opacity-100'
              }`}
            />

            <svg viewBox="0 0 48 220" className="relative h-full w-full" aria-hidden="true">
              <defs>
                <linearGradient id="candle-wax" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0%" stopColor="#F8F1E6" />
                  <stop offset="48%" stopColor="#F4EBDD" />
                  <stop offset="100%" stopColor="#D9CDB9" />
                </linearGradient>
                <linearGradient id="candle-top" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#FFF8EC" />
                  <stop offset="100%" stopColor="#E7D8C3" />
                </linearGradient>
              </defs>

              <path
                d="M16 24C16 16 32 16 32 24L32.5 186C32.5 196 15.5 196 15.5 186Z"
                fill="url(#candle-wax)"
              />
              <ellipse cx="24" cy="24" rx="8" ry="3.2" fill="url(#candle-top)" />
              <ellipse cx="24" cy="24" rx="4.6" ry="1.7" fill="#E7B45C" opacity="0.28" />
              <path
                d="M17.5 31C14.8 42 16.4 50 18.2 58C19.2 49 18.4 40 19.4 32Z"
                fill="#F8F1E6"
                opacity="0.9"
              />
              <path
                d="M30.8 35C32.6 45 31.4 53 30.2 60C29.4 52 30 44 29.6 36Z"
                fill="#E5D6C1"
                opacity="0.85"
              />
              <path d="M20 32V180" stroke="#FFF8EC" strokeWidth="1.2" opacity="0.35" />
              <path d="M30 34V184" stroke="#B9A98F" strokeWidth="1" opacity="0.25" />
              <path
                d="M24 22C24 18 23 15 24 10"
                stroke="#3A2A1A"
                strokeWidth="1.4"
                strokeLinecap="round"
                fill="none"
              />
            </svg>

            <div
              className={`absolute -top-10 left-1/2 -translate-x-1/2 transition-[opacity,transform] duration-300 ease-out ${
                isBlown ? 'translate-y-2 scale-y-50 opacity-0' : 'opacity-100'
              }`}
            >
              <div className="absolute -inset-8 animate-glow-breathe rounded-full bg-amber/20 blur-2xl" />
              <div className="beat-scale">
                <div className="origin-bottom animate-flame-sway">
                  <svg
                    viewBox="0 0 24 40"
                    className="h-14 w-8 origin-bottom animate-flame-flicker"
                    aria-hidden="true"
                  >
                    <defs>
                      <radialGradient id="flame-fill" cx="50%" cy="72%" r="62%">
                        <stop offset="0%" stopColor="#FFF3D6" />
                        <stop offset="48%" stopColor="#E7B45C" />
                        <stop offset="100%" stopColor="#C97A2B" />
                      </radialGradient>
                    </defs>
                    <path
                      d="M12 0C13.8 7.2 20.5 12.4 21.6 21.8C22.8 31.6 18.2 40 12 40C5.8 40 1.2 32.2 2.4 22.6C3.4 14.4 8.8 10.4 10.4 4.8C10.8 3.2 11.2 1.6 12 0Z"
                      fill="url(#flame-fill)"
                    />
                    <ellipse
                      cx="12"
                      cy="31"
                      rx="4"
                      ry="7"
                      fill="#FFF3D6"
                      opacity="0.55"
                      className="flame-core"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {isBlown ? (
              <div className="pointer-events-none absolute -top-14 left-1/2 -translate-x-1/2">
                <svg
                  viewBox="0 0 40 64"
                  className="h-16 w-10 animate-smoke blur-[1px]"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="smoke-wisp" x1="0" x2="0" y1="1" y2="0">
                      <stop offset="0%" stopColor="#F4EBDD" stopOpacity="0.55" />
                      <stop offset="100%" stopColor="#F4EBDD" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M20 62C13 52 27 44 20 34C14 25 25 17 20 6"
                    stroke="url(#smoke-wisp)"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M24 60C30 51 21 43 27 33C32 25 23 17 27 8"
                    stroke="url(#smoke-wisp)"
                    strokeWidth="1"
                    strokeLinecap="round"
                    opacity="0.6"
                  />
                  <path
                    d="M16 58C10 49 19 42 13 32"
                    stroke="url(#smoke-wisp)"
                    strokeWidth="0.8"
                    strokeLinecap="round"
                    opacity="0.45"
                  />
                </svg>
              </div>
            ) : null}
          </div>

          <p className="mt-4 font-display text-xs text-amber">31.12</p>
        </div>

        {!isBlown ? (
          <p className="mt-5 text-xs text-muted">Seret ke atas di api untuk meniup.</p>
        ) : null}
        <button
          type="button"
          onClick={handleBlow}
          className="mt-10 min-h-11 cursor-pointer border border-ivory/40 px-6 py-3 text-sm text-ivory transition-[color,border-color] hover:border-amber hover:text-amber"
        >
          {isBlown ? 'Nyalakan lagi' : 'Tiup lilin'}
        </button>

        <div aria-live="polite" className="mt-8 min-h-24 max-w-md">
          {isBlown ? (
            <p className="text-balance font-display text-2xl leading-snug text-ivory">
              {card.closing}
            </p>
          ) : (
            <p className="text-sm text-muted">Pesan penutup akan muncul setelah lilin ditiup.</p>
          )}
        </div>
      </div>
    </section>
  )
}

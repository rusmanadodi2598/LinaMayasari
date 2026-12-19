/**
 * @file      src/sections/Candle.tsx
 * @for       Menampilkan lilin doodle dan pesan penutup setelah ditiup.
 * @uses      React, canvas-confetti, src/components/CandleDoodle.tsx, src/components/SceneSeam.tsx, src/components/doodle/DoodleFrame.tsx, src/components/doodle/DoodleSeal.tsx, src/components/doodle/DoodleSpark.tsx, src/components/doodle/DoodleStar.tsx, src/components/doodle/DoodleUnderline.tsx, src/components/doodle/doodleButton.ts, src/content/card.ts, src/hooks/useBlowGesture.ts
 * @reason    Menutup kartu dengan satu aksi dan satu momen perayaan.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     section
 * @stability experimental
 * @since     2026-12-06
 */
import confetti from 'canvas-confetti'
import { useRef, useState } from 'react'
import { CandleDoodle } from '../components/CandleDoodle'
import { DoodleFrame } from '../components/doodle/DoodleFrame'
import { DoodleNumber } from '../components/doodle/DoodleNumber'
import { DoodleSeal } from '../components/doodle/DoodleSeal'
import { DoodleSpark } from '../components/doodle/DoodleSpark'
import { DoodleStar } from '../components/doodle/DoodleStar'
import { DoodleUnderline } from '../components/doodle/DoodleUnderline'
import { DOODLE_PRIMARY_BUTTON } from '../components/doodle/doodleButton'
import { SceneSeam } from '../components/SceneSeam'
import { card } from '../content/card'
import { useBlowGesture } from '../hooks/useBlowGesture'
import { revealDelay } from '../lib/reveal'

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
      className="relative overflow-hidden bg-ink px-4 pb-20 sm:px-10 sm:pb-28"
    >
      <SceneSeam edge="top" tone="warm" />
      <div aria-hidden="true" className={`candle-warmth ${isBlown ? 'candle-warmth--off' : ''}`} />
      <div className="relative mx-auto w-full max-w-2xl pt-8 sm:pt-12">
        <DoodleFrame className="reveal absolute inset-0 h-full w-full text-ivory/20" />
        <div className="relative flex flex-col items-center px-5 py-10 text-center sm:px-10 sm:py-12">
          <DoodleSpark className="reveal draw w-[72px] text-amber sm:w-[90px]" />
          <div className="mt-5 flex items-center gap-2.5">
            <span className="hidden min-[480px]:inline-flex">
              <DoodleNumber value="05" />
            </span>
            <DoodleStar
              filled
              className="reveal [--reveal-delay:160ms] hidden w-4 text-amber sm:block"
            />
            <div className="reveal flex w-fit flex-col items-center" style={revealDelay(80)}>
              <h2
                id="candle-title"
                className="font-display text-[clamp(1.9rem,4vw,3rem)] leading-[1.15] tracking-[-0.04em] text-ivory"
              >
                Satu cahaya <em className="text-amber">terakhir</em>
              </h2>
              <DoodleUnderline className="reveal wipe [--reveal-delay:200ms] -mt-1 block h-3 w-full text-amber/80" />
            </div>
            <DoodleStar className="reveal [--reveal-delay:240ms] hidden w-3.5 text-ivory/70 sm:block" />
          </div>
          <p
            className="reveal mt-4 max-w-sm text-balance text-[15px] leading-relaxed text-muted"
            style={revealDelay(140)}
          >
            Satu tiupan kecil untuk menutup tahun.
          </p>

          <div
            ref={figureRef}
            className={`reveal relative mt-8 flex flex-col items-center ${isBlown ? '' : 'touch-none'}`}
            style={revealDelay(180)}
            aria-hidden="true"
          >
            <div className="relative w-[min(70vw,230px)]">
              <div
                className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                  isBlown ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <div className="absolute top-[24%] left-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 animate-glow-breathe rounded-full bg-amber/20 blur-2xl" />
              </div>
              <div
                className={`pointer-events-none absolute -bottom-2 left-1/2 h-10 w-40 -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(231,180,92,0.28),transparent_70%)] blur-xl transition-opacity duration-500 ${
                  isBlown ? 'opacity-30' : 'opacity-100'
                }`}
              />
              <CandleDoodle isBlown={isBlown} className="relative h-auto w-full overflow-visible" />
            </div>

            <div
              className="reveal draw relative mt-2 h-14 w-14 rotate-[8deg]"
              style={revealDelay(320)}
            >
              <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle,var(--color-amber)_76%,transparent_78%)]" />
              <DoodleSeal className="absolute inset-0 h-full w-full text-ink" />
              <span className="absolute inset-0 grid place-items-center font-display text-[11px] [font-weight:560] text-ink">
                31.12
              </span>
            </div>
          </div>

          {!isBlown ? (
            <p className="mt-4 text-xs text-muted">Seret ke atas di api untuk meniup.</p>
          ) : null}
          <button type="button" onClick={handleBlow} className={`mt-8 ${DOODLE_PRIMARY_BUTTON}`}>
            {isBlown ? 'Nyalakan lagi' : 'Tiup lilin'}
          </button>

          <div aria-live="polite" className="mt-8 min-h-24 w-full max-w-md">
            {isBlown ? (
              <p className="rise-in mx-auto max-w-[42ch] text-balance font-display text-[23px] italic leading-[1.45] text-ivory">
                {card.closing}
              </p>
            ) : (
              <p className="text-sm text-muted">Pesan penutup akan muncul setelah lilin ditiup.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

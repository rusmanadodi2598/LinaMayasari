/**
 * @file      src/sections/Hero.tsx
 * @for       Menyusun scene langit malam, tanggal, dan status waktu.
 * @uses      React, Motion, src/components/BirthdayStatus.tsx, src/components/MusicControl.tsx, src/lib/date.ts
 * @reason    Menjadi pembuka kartu dan tempat aksi utama sebelum surat.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     section
 * @stability experimental
 * @since     2026-12-06
 */
import { m, useReducedMotion } from 'motion/react'
import type { RefObject } from 'react'
import { BirthdayStatus } from '../components/BirthdayStatus'
import { MusicControl } from '../components/MusicControl'
import { SceneSeam } from '../components/SceneSeam'
import type { BirthdayPhase, Countdown } from '../lib/date'
import type { UnlockMode } from '../lib/unlock'

type Props = {
  phase: BirthdayPhase
  countdown: Countdown
  unlockMode: UnlockMode
  isLetterOpen: boolean
  onToggleLetter: () => void
  buttonRef: RefObject<HTMLButtonElement | null>
}

function getFooterText(phase: BirthdayPhase): string {
  if (phase === 'before') return '31 Desember 2026, 00:00 WIB.'
  if (phase === 'today') return 'Hari ini. Surat dan foto sudah terbuka.'
  return 'Arsip 31 Desember 2026.'
}

export function Hero({
  phase,
  countdown,
  unlockMode,
  isLetterOpen,
  onToggleLetter,
  buttonRef,
}: Props) {
  const reduced = useReducedMotion() === true
  const showMeteor = unlockMode !== 'idle' && !reduced
  const animateDate = unlockMode !== 'idle' && !reduced

  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden px-6 py-10 sm:px-10 lg:px-16">
      <SceneSeam edge="bottom" tone="ivory" />
      {showMeteor ? (
        <div
          className="unlock-meteor pointer-events-none absolute top-[18%] left-0 z-0 h-px w-32 bg-gradient-to-r from-transparent via-amber/50 to-ivory/90"
          aria-hidden="true"
        >
          <span className="absolute -top-px -right-px h-1 w-1 rounded-full bg-ivory" />
        </div>
      ) : null}

      <header className="relative z-10 flex items-start justify-between gap-4">
        <p className="text-sm text-muted">Kartu untuk Lina</p>
        <MusicControl />
      </header>

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center py-16">
        <m.h1
          key={unlockMode}
          initial={animateDate ? { opacity: 0, y: 28 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(5rem,26vw,15rem)] leading-[0.78] tracking-[-0.08em] text-ivory"
        >
          <span aria-hidden="true">
            31
            <m.span
              className="inline-block origin-bottom text-amber"
              animate={animateDate ? { scale: [1, 1.6, 1] } : undefined}
              transition={{ duration: 0.6, delay: 0.35, ease: 'easeInOut' }}
            >
              .
            </m.span>
            12
          </span>
          <span className="sr-only">31 Desember 2026</span>
        </m.h1>
        <p className="mt-8 max-w-lg text-balance font-display text-[clamp(1.5rem,3.2vw,2rem)] leading-[1.15] text-ivory/90">
          Hari terakhir tahun ini adalah hari ulang tahunnya.
        </p>
        <BirthdayStatus
          phase={phase}
          countdown={countdown}
          unlockMode={unlockMode}
          isLetterOpen={isLetterOpen}
          onToggleLetter={onToggleLetter}
          buttonRef={buttonRef}
        />
      </div>

      <footer className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="h-px w-16 bg-amber/70" aria-hidden="true" />
        <p className="max-w-[16rem] text-sm leading-relaxed text-muted sm:text-right">
          {getFooterText(phase)}
        </p>
      </footer>
    </section>
  )
}

/**
 * @file      src/components/BirthdayStatus.tsx
 * @for       Menampilkan countdown, pesan fase, dan tombol surat.
 * @uses      React, Motion, src/components/Countdown.tsx, src/components/doodle/DoodleArrow.tsx, src/lib/date.ts
 * @reason    Menyatukan status waktu dengan satu aksi utama dan sequence kedatangan.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-06
 */
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import type { RefObject } from 'react'
import type { BirthdayPhase, Countdown } from '../lib/date'
import type { UnlockMode } from '../lib/unlock'
import { Countdown as CountdownView } from './Countdown'
import { DoodleArrow } from './doodle/DoodleArrow'

type Props = {
  phase: BirthdayPhase
  countdown: Countdown
  unlockMode: UnlockMode
  isLetterOpen: boolean
  onToggleLetter: () => void
  buttonRef: RefObject<HTMLButtonElement | null>
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } },
}

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' as const } },
}

const PRIMARY_BUTTON =
  "relative inline-flex min-h-[53px] cursor-pointer items-center justify-center gap-5 rounded-[12px_14px_13px_10px/13px_10px_14px_12px] border border-ivory bg-ivory px-6 py-3 text-[17px] font-medium text-ink transition-colors after:pointer-events-none after:absolute after:inset-[3px_-4px_-5px_3px] after:-rotate-[0.7deg] after:rounded-[inherit] after:border-[1.5px] after:border-ivory after:content-[''] hover:border-amber hover:bg-amber hover:after:border-amber"

export function BirthdayStatus({
  phase,
  countdown,
  unlockMode,
  isLetterOpen,
  onToggleLetter,
  buttonRef,
}: Props) {
  const reduced = useReducedMotion() === true
  const message =
    phase === 'today'
      ? 'Hari ini, 31 Desember 2026.'
      : '31 Desember 2026 sudah lewat. Suratnya tetap di sini.'

  return (
    <div>
      <AnimatePresence mode="wait">
        {phase === 'before' ? (
          <m.div
            key="countdown"
            exit={reduced ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <CountdownView value={countdown} />
            <p className="mt-6 text-sm text-muted">
              Surat terbuka pada 31 Desember 2026, 00.00 WIB.
            </p>
          </m.div>
        ) : (
          <m.div
            key="today"
            initial={unlockMode === 'idle' || reduced ? false : 'hidden'}
            animate="show"
            variants={container}
          >
            <m.p
              variants={item}
              className="max-w-md text-balance font-display text-2xl leading-snug text-ivory"
            >
              {message}
            </m.p>
            <m.div variants={item} className="mt-6">
              <button
                ref={buttonRef}
                type="button"
                className={PRIMARY_BUTTON}
                aria-expanded={isLetterOpen}
                aria-controls="surat"
                onClick={onToggleLetter}
              >
                {isLetterOpen ? 'Tutup surat' : 'Buka surat'}
                <DoodleArrow
                  className={`w-7 transition-transform ${isLetterOpen ? '-rotate-90' : ''}`}
                />
              </button>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}

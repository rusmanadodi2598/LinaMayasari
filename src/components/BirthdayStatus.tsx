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
import { card } from '../content/card'
import type { BirthdayPhase, Countdown } from '../lib/date'
import type { UnlockMode } from '../lib/unlock'
import { Countdown as CountdownView } from './Countdown'
import { DoodleArrow } from './doodle/DoodleArrow'
import { DOODLE_PRIMARY_BUTTON } from './doodle/doodleButton'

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
            <m.div variants={item} className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <button
                ref={buttonRef}
                type="button"
                className={`${DOODLE_PRIMARY_BUTTON} group`}
                aria-expanded={isLetterOpen}
                aria-controls="surat"
                onClick={onToggleLetter}
              >
                {isLetterOpen ? 'Tutup surat' : 'Buka surat'}
                <DoodleArrow
                  className={`w-7 transition-transform ${
                    isLetterOpen
                      ? '-rotate-90 group-hover:-translate-y-0.5'
                      : 'group-hover:translate-x-1'
                  }`}
                />
              </button>
              <span
                aria-hidden="true"
                className="-rotate-[3deg] font-hand text-[27px] leading-none font-medium text-amber"
              >
                {card.notes.openHint}
              </span>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}

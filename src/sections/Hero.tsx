/**
 * @file      src/sections/Hero.tsx
 * @for       Menyusun scene langit malam, tanggal, dan status waktu.
 * @uses      React, Motion, src/components/BirthdayStatus.tsx, src/components/MusicControl.tsx, src/components/HeroDoodle.tsx, src/components/doodle/*, src/content/card.ts, src/lib/date.ts
 * @reason    Menjadi pembuka kartu dan tempat aksi utama sebelum surat.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     section
 * @stability experimental
 * @since     2026-12-06
 */
import { m, useReducedMotion } from 'motion/react'
import type { RefObject } from 'react'
import { BirthdayStatus } from '../components/BirthdayStatus'
import { DoodleEnvelope } from '../components/doodle/DoodleEnvelope'
import { DoodleHatch } from '../components/doodle/DoodleHatch'
import { DoodleOval } from '../components/doodle/DoodleOval'
import { DoodleStar } from '../components/doodle/DoodleStar'
import { HeroDoodle } from '../components/HeroDoodle'
import { MusicControl } from '../components/MusicControl'
import { SceneSeam } from '../components/SceneSeam'
import { card } from '../content/card'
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
  if (phase === 'before') return '31 Desember 2026, 00.00 WIB.'
  if (phase === 'today') return 'Surat dan foto sudah terbuka.'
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
    <section className="relative flex min-h-svh flex-col overflow-hidden px-[clamp(20px,6vw,100px)] pt-[clamp(24px,5vh,66px)] pb-[clamp(22px,5.2vh,64px)]">
      <SceneSeam edge="bottom" tone="ivory" />
      {showMeteor ? (
        <div
          className="unlock-meteor pointer-events-none absolute top-[18%] left-0 z-0 h-px w-32 bg-gradient-to-r from-transparent via-amber/50 to-ivory/90"
          aria-hidden="true"
        >
          <span className="absolute -top-px -right-px h-1 w-1 rounded-full bg-ivory" />
        </div>
      ) : null}

      <header className="relative z-10 flex flex-col items-start gap-2 min-[375px]:flex-row min-[375px]:items-center min-[375px]:justify-between min-[741px]:items-start">
        <div className="flex items-center gap-2 font-display text-[17px] tracking-[-0.035em] text-ivory min-[375px]:gap-3 min-[741px]:text-xl">
          <span className="envelope-live inline-flex shrink-0">
            <DoodleEnvelope className="reveal draw w-[31px] min-[375px]:w-[34px] min-[741px]:w-11" />
          </span>
          <span className="reveal [--reveal-delay:160ms]">Kartu untuk {card.recipient}</span>
        </div>
        <MusicControl />
      </header>

      <div className="relative z-10 mx-auto flex w-full max-w-[1180px] flex-1 flex-col-reverse justify-center gap-1.5 py-3 min-[741px]:flex-row min-[741px]:items-center min-[741px]:justify-between min-[741px]:gap-0 min-[741px]:py-12">
        <div className="relative w-full max-w-[395px] pl-[4%] min-[741px]:max-w-none min-[741px]:min-w-0 min-[741px]:flex-1 min-[741px]:pl-[2.6%]">
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 60 100"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            className="reveal [--reveal-delay:420ms] pointer-events-none absolute top-[44%] -left-2 hidden w-[44px] text-amber/80 min-[820px]:block"
          >
            <path d="M34 8C14 30 46 52 20 86M40 20C28 36 50 50 34 70" />
          </svg>
          <DoodleStar className="reveal hero-star-loop [--reveal-delay:300ms] pointer-events-none absolute top-[37%] right-1 hidden w-[30px] text-ivory/75 min-[1024px]:block" />
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 90 20"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.4}
            strokeLinecap="round"
            strokeDasharray="0.1 9"
            className="reveal [--reveal-delay:520ms] pointer-events-none absolute bottom-[9%] left-[3%] hidden w-[86px] text-muted/70 min-[820px]:block"
          >
            <path d="M4 12Q44 2 86 10" />
          </svg>
          <m.h1
            key={unlockMode}
            initial={animateDate ? { opacity: 0, y: 28 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-baseline font-display text-[clamp(5.6rem,26vw,8.25rem)] leading-none tracking-[-0.068em] text-ivory [font-weight:430] min-[741px]:text-[clamp(6.9rem,15.1vw,12.9rem)]"
          >
            <span aria-hidden="true" className="relative mr-[0.157em] inline-block">
              31
              <DoodleOval
                key={unlockMode}
                className="reveal wipe absolute top-[-8%] left-[-23%] h-[119%] w-[151%] text-amber"
              />
            </span>
            <m.span
              aria-hidden="true"
              className="mx-[0.03em] text-amber"
              animate={animateDate ? { scale: [1, 1.6, 1] } : undefined}
              transition={{ duration: 0.6, delay: 0.35, ease: 'easeInOut' }}
            >
              .
            </m.span>
            <span aria-hidden="true">12</span>
            <span className="sr-only">31 Desember 2026</span>
          </m.h1>
          <p className="reveal [--reveal-delay:220ms] mt-[30px] mb-[25px] max-w-[30ch] text-balance font-display text-[clamp(1.31rem,5.8vw,1.8rem)] leading-[1.25] tracking-[-0.03em] text-ivory/90 min-[741px]:mt-[clamp(34px,4.2vw,64px)] min-[741px]:mb-[clamp(29px,3vw,46px)] min-[741px]:text-[clamp(1.56rem,2.65vw,2.38rem)]">
            Hari terakhir tahun ini adalah <em className="text-amber">hari ulang tahunmu.</em>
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
        <div className="relative ml-[9%] w-[clamp(188px,min(71vw,35svh),325px)] shrink-0 min-[741px]:ml-0 min-[741px]:w-[48%]">
          <span className="reveal [--reveal-delay:440ms] pointer-events-none absolute -bottom-3 -left-10 hidden w-[36%] rotate-[-4deg] min-[820px]:block">
            <DoodleHatch className="w-full text-amber opacity-70" />
          </span>
          <HeroDoodle className="reveal hero-live w-full overflow-visible" />
        </div>
      </div>

      <footer className="relative z-10 flex flex-col items-start gap-1 text-[13px] text-muted min-[375px]:flex-row min-[375px]:items-center min-[375px]:justify-between min-[375px]:gap-4 min-[741px]:text-[15px]">
        <span className="flex items-center gap-2">
          <DoodleStar className="w-[18px] text-amber min-[741px]:w-[21px]" />
          <span role="status">{getFooterText(phase)}</span>
        </span>
      </footer>
    </section>
  )
}

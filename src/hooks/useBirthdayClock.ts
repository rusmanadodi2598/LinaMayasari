/**
 * @file      src/hooks/useBirthdayClock.ts
 * @for       Menyediakan waktu sekarang, fase ulang tahun, dan countdown.
 * @uses      React, src/lib/date.ts, src/lib/preview.ts
 * @reason    Memisahkan tick waktu dari komponen presentasi.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     hook
 * @stability experimental
 * @since     2026-12-06
 */
import { useEffect, useMemo, useState } from 'react'
import { type BirthdayPhase, type Countdown, getBirthdayPhase, getCountdown } from '../lib/date'
import { isPreviewMode } from '../lib/preview'

type BirthdayClock = {
  phase: BirthdayPhase
  countdown: Countdown
}

const PREVIEW_PHASE: BirthdayPhase = 'today'
const EMPTY_COUNTDOWN: Countdown = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  totalMs: 0,
}

function getInitialPreview(): boolean {
  if (typeof window === 'undefined') return false
  return isPreviewMode(window.location.search, import.meta.env.DEV)
}

export function useBirthdayClock(): BirthdayClock {
  const [isPreview] = useState(getInitialPreview)
  const [now, setNow] = useState(() => new Date())

  const phase = useMemo(() => (isPreview ? PREVIEW_PHASE : getBirthdayPhase(now)), [isPreview, now])

  useEffect(() => {
    if (isPreview || phase === 'after') return

    const intervalMs = phase === 'before' ? 1000 : 60_000
    const id = window.setInterval(() => setNow(new Date()), intervalMs)
    return () => window.clearInterval(id)
  }, [isPreview, phase])

  const countdown = useMemo(
    () => (isPreview || phase !== 'before' ? EMPTY_COUNTDOWN : getCountdown(now)),
    [isPreview, now, phase],
  )

  return { phase, countdown }
}

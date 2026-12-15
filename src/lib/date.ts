/**
 * @file      src/lib/date.ts
 * @for       Menghitung fase ulang tahun dan sisa waktu dalam zona Asia/Jakarta.
 * @uses      Date bawaan JavaScript
 * @reason    Logika waktu harus murni, bisa dites, dan tidak bergantung pada React.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     lib
 * @stability experimental
 * @since     2026-12-06
 */

const WIB_OFFSET_HOURS = 7
const SECONDS_PER_DAY = 24 * 60 * 60
const SECONDS_PER_HOUR = 60 * 60
const SECONDS_PER_MINUTE = 60

// 31 Desember 2026 00:00 WIB (UTC+7).
export const BIRTHDAY_START_MS = Date.UTC(2026, 11, 31, -WIB_OFFSET_HOURS)

// 1 Januari 2027 00:00 WIB (UTC+7).
export const BIRTHDAY_END_MS = Date.UTC(2027, 0, 1, -WIB_OFFSET_HOURS)

export type BirthdayPhase = 'before' | 'today' | 'after'

export type Countdown = {
  days: number
  hours: number
  minutes: number
  seconds: number
  totalMs: number
}

export function getBirthdayPhase(now: Date): BirthdayPhase {
  const time = now.getTime()

  if (time < BIRTHDAY_START_MS) return 'before'
  if (time < BIRTHDAY_END_MS) return 'today'
  return 'after'
}

export function getCountdown(now: Date, targetMs = BIRTHDAY_START_MS): Countdown {
  const remainingMs = Math.max(0, targetMs - now.getTime())
  const totalSeconds = Math.ceil(remainingMs / 1000)

  return {
    days: Math.floor(totalSeconds / SECONDS_PER_DAY),
    hours: Math.floor((totalSeconds % SECONDS_PER_DAY) / SECONDS_PER_HOUR),
    minutes: Math.floor((totalSeconds % SECONDS_PER_HOUR) / SECONDS_PER_MINUTE),
    seconds: totalSeconds % SECONDS_PER_MINUTE,
    totalMs: remainingMs,
  }
}

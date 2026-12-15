/**
 * @file      src/lib/date.test.ts
 * @for       Menguji fase ulang tahun dan countdown di batas waktu WIB.
 * @uses      Vitest, src/lib/date.ts
 * @reason    Batas tanggal adalah logika paling rawan di kartu ini.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-06
 */
import { describe, expect, it } from 'vitest'
import { type BirthdayPhase, type Countdown, getBirthdayPhase, getCountdown } from './date'

const phaseCases: [string, string, BirthdayPhase][] = [
  ['sehari sebelum', '2026-12-30T16:59:59.000Z', 'before'],
  ['tepat awal hari', '2026-12-30T17:00:00.000Z', 'today'],
  ['akhir hari ulang tahun', '2026-12-31T16:59:59.000Z', 'today'],
  ['tepat tengah malam berikutnya', '2026-12-31T17:00:00.000Z', 'after'],
  ['setahun setelah', '2028-01-01T00:00:00.000Z', 'after'],
]

const countdownCases: [
  string,
  string,
  Pick<Countdown, 'days' | 'hours' | 'minutes' | 'seconds'>,
][] = [
  ['satu detik', '2026-12-30T16:59:59.000Z', { days: 0, hours: 0, minutes: 0, seconds: 1 }],
  ['satu menit', '2026-12-30T16:59:00.000Z', { days: 0, hours: 0, minutes: 1, seconds: 0 }],
  ['satu jam', '2026-12-30T16:00:00.000Z', { days: 0, hours: 1, minutes: 0, seconds: 0 }],
  ['satu hari', '2026-12-29T17:00:00.000Z', { days: 1, hours: 0, minutes: 0, seconds: 0 }],
  ['campuran', '2026-12-28T15:30:45.000Z', { days: 2, hours: 1, minutes: 29, seconds: 15 }],
  ['sudah lewat', '2027-01-01T00:00:00.000Z', { days: 0, hours: 0, minutes: 0, seconds: 0 }],
]

describe('getBirthdayPhase', () => {
  it.each(phaseCases)('%s', (_label, iso, expected) => {
    expect(getBirthdayPhase(new Date(iso))).toBe(expected)
  })
})

describe('getCountdown', () => {
  it.each(countdownCases)('%s', (_label, iso, expected) => {
    expect(getCountdown(new Date(iso))).toMatchObject(expected)
  })

  it('tepat di target menghasilkan nol', () => {
    expect(getCountdown(new Date('2026-12-30T17:00:00.000Z'))).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalMs: 0,
    })
  })

  it('mengembalikan totalMs nol setelah target', () => {
    expect(getCountdown(new Date('2027-01-01T00:00:00.000Z')).totalMs).toBe(0)
  })
})

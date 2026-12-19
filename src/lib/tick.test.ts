/**
 * @file      src/lib/tick.test.ts
 * @for       Menguji deteksi satuan hitung mundur yang berubah.
 * @uses      Vitest, src/lib/tick.ts
 * @reason    Denyut angka tidak boleh muncul pada render pertama; hanya satuan yang berubah.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-19
 */
import { expect, it } from 'vitest'
import type { Countdown } from './date'
import { changedUnits } from './tick'

type Case = [
  label: string,
  prev: Omit<Countdown, 'totalMs'>,
  next: Omit<Countdown, 'totalMs'>,
  expected: string[],
]

const CASES: Case[] = [
  [
    'nilai sama persis',
    { days: 11, hours: 1, minutes: 13, seconds: 53 },
    { days: 11, hours: 1, minutes: 13, seconds: 53 },
    [],
  ],
  [
    'detik turun satu',
    { days: 11, hours: 1, minutes: 13, seconds: 53 },
    { days: 11, hours: 1, minutes: 13, seconds: 52 },
    ['seconds'],
  ],
  [
    'detik melewati nol dan menit ikut berubah',
    { days: 0, hours: 0, minutes: 5, seconds: 0 },
    { days: 0, hours: 0, minutes: 4, seconds: 59 },
    ['minutes', 'seconds'],
  ],
  [
    'hari berganti ke hari H',
    { days: 1, hours: 0, minutes: 0, seconds: 0 },
    { days: 0, hours: 23, minutes: 59, seconds: 59 },
    ['days', 'hours', 'minutes', 'seconds'],
  ],
]

for (const [label, prev, next, expected] of CASES) {
  it(`${label} → [${expected.join(', ')}]`, () => {
    const changed = changedUnits({ ...prev, totalMs: 1000 }, { ...next, totalMs: 0 })
    expect([...changed]).toEqual(expected)
  })
}

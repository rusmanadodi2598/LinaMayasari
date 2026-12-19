/**
 * @file      src/lib/letter.test.ts
 * @for       Menguji aturan tampil/sembunyi surat saat dibuka dan ditutup.
 * @uses      Vitest, src/lib/letter.ts
 * @reason    Durasi lipat dan jalur reduced motion harus konsisten dengan DESIGN.md.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-07
 */
import { describe, expect, it } from 'vitest'
import {
  isLetterHidden,
  LETTER_CLOSE_MS,
  LETTER_FLAP_MS,
  LETTER_OPEN_MS,
  LETTER_OPEN_TOTAL_MS,
  shouldHoldLetterClose,
} from './letter'

const cases: [string, boolean, boolean, boolean, boolean][] = [
  ['tertutup, tidak melipat, gerak penuh', false, false, false, true],
  ['terbuka, gerak penuh', true, false, false, false],
  ['tertutup saat melipat, gerak penuh', false, true, false, false],
  ['terbuka saat melipat, tidak mungkin tapi aman', true, true, false, false],
  ['tertutup, gerak penuh dikurangi', false, false, true, true],
  ['terbuka, gerak dikurangi', true, false, true, false],
  ['tertutup saat melipat, gerak dikurangi langsung sembunyi', false, true, true, true],
]

describe('isLetterHidden', () => {
  it.each(cases)('%s', (_label, isOpen, closing, reduced, expected) => {
    expect(isLetterHidden(isOpen, closing, reduced)).toBe(expected)
  })
})

const holdCases: [string, boolean, boolean, boolean, boolean][] = [
  ['muat pertama, tertutup, gerak penuh: jangan tahan', false, false, false, false],
  ['baru ditutup dari terbuka, gerak penuh: tahan', true, false, false, true],
  ['baru ditutup dari terbuka, gerak dikurangi: jangan tahan', true, false, true, false],
  ['masih terbuka: jangan tahan', true, true, false, false],
  ['sedang dibuka dari tertutup: jangan tahan', false, true, false, false],
]

describe('shouldHoldLetterClose', () => {
  it.each(holdCases)('%s', (_label, wasOpen, isOpen, reduced, expected) => {
    expect(shouldHoldLetterClose(wasOpen, isOpen, reduced)).toBe(expected)
  })
})

describe('durasi surat', () => {
  it('buka 500 sampai 650 ms', () => {
    expect(LETTER_OPEN_MS).toBeGreaterThanOrEqual(500)
    expect(LETTER_OPEN_MS).toBeLessThanOrEqual(650)
  })

  it('tutup 300 sampai 400 ms dan lebih singkat dari buka', () => {
    expect(LETTER_CLOSE_MS).toBeGreaterThanOrEqual(300)
    expect(LETTER_CLOSE_MS).toBeLessThanOrEqual(400)
    expect(LETTER_CLOSE_MS).toBeLessThan(LETTER_OPEN_MS)
  })

  it('flap amplop 200 sampai 300 ms dan total buka tetap di bawah 1 detik', () => {
    expect(LETTER_FLAP_MS).toBeGreaterThanOrEqual(200)
    expect(LETTER_FLAP_MS).toBeLessThanOrEqual(300)
    expect(LETTER_OPEN_TOTAL_MS).toBe(LETTER_FLAP_MS + LETTER_OPEN_MS)
    expect(LETTER_OPEN_TOTAL_MS).toBeLessThan(1000)
  })
})

/**
 * @file      src/lib/share.test.ts
 * @for       Menguji pemilihan mode berbagi dan pembersihan tautan.
 * @uses      Vitest, src/lib/share.ts
 * @reason    Fallback harus benar agar tidak ada kontrol yang mati.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-17
 */
import { describe, expect, it } from 'vitest'
import { cleanShareUrl, resolveShareMode } from './share'

const modeCases: [string, boolean, boolean, string][] = [
  ['share tersedia dipakai duluan', true, true, 'share'],
  ['share tanpa clipboard tetap share', true, false, 'share'],
  ['tanpa share pakai clipboard', false, true, 'clipboard'],
  ['tanpa share dan clipboard jatuh ke manual', false, false, 'manual'],
]

describe('resolveShareMode', () => {
  it.each(modeCases)('%s', (_label, canShare, canCopy, expected) => {
    expect(resolveShareMode({ canShare, canCopy })).toBe(expected)
  })
})

const urlCases: [string, string, string][] = [
  ['buang query preview', 'https://a.id/?preview=1', 'https://a.id/'],
  ['buang query dan hash', 'https://a.id/kartu?x=1#atas', 'https://a.id/kartu'],
  ['URL bersih tetap', 'https://a.id/', 'https://a.id/'],
  ['input tidak valid dikembalikan', 'bukan-url', 'bukan-url'],
]

describe('cleanShareUrl', () => {
  it.each(urlCases)('%s', (_label, input, expected) => {
    expect(cleanShareUrl(input)).toBe(expected)
  })
})

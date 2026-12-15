/**
 * @file      src/lib/preview.test.ts
 * @for       Menguji pembacaan mode preview dari query string dan mode dev.
 * @uses      Vitest, src/lib/preview.ts
 * @reason    Mode preview dipakai untuk review state hari H.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-06
 */
import { describe, expect, it } from 'vitest'
import { isPreviewMode, isUnlockPreview } from './preview'

const cases: [string, string, boolean, boolean][] = [
  ['dev tanpa param', '', true, true],
  ['dev dengan preview nol', '?preview=0', true, false],
  ['dev dengan preview satu', '?preview=1', true, true],
  ['dev dengan nilai lain', '?preview=ya', true, true],
  ['produksi tanpa param', '', false, false],
  ['produksi dengan preview satu', '?preview=1', false, true],
  ['produksi dengan preview nol', '?preview=0', false, false],
  ['produksi dengan param lain', '?foo=bar', false, false],
]

describe('isPreviewMode', () => {
  it.each(cases)('%s', (_label, search, isDev, expected) => {
    expect(isPreviewMode(search, isDev)).toBe(expected)
  })
})

const unlockCases: [string, string, boolean, boolean][] = [
  ['dev dengan unlock satu', '?unlock=1', true, true],
  ['dev dengan unlock nol', '?unlock=0', true, false],
  ['dev tanpa unlock', '', true, false],
  ['dev dengan unlock lain', '?unlock=ya', true, false],
  ['produksi dengan unlock satu', '?unlock=1', false, false],
  ['produksi tanpa unlock', '', false, false],
]

describe('isUnlockPreview', () => {
  it.each(unlockCases)('%s', (_label, search, isDev, expected) => {
    expect(isUnlockPreview(search, isDev)).toBe(expected)
  })
})

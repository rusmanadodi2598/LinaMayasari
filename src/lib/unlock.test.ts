/**
 * @file      src/lib/unlock.test.ts
 * @for       Menguji pembacaan mode kedatangan dari fase awal dan fase saat ini.
 * @uses      Vitest, src/lib/unlock.ts, src/lib/date.ts
 * @reason    Momen live tidak boleh salah diputar sebagai arrival atau sebaliknya.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-07
 */
import { describe, expect, it } from 'vitest'
import type { BirthdayPhase } from './date'
import { resolveUnlockMode, type UnlockMode } from './unlock'

const cases: [string, BirthdayPhase, BirthdayPhase, UnlockMode][] = [
  ['sebelum ke sebelum', 'before', 'before', 'idle'],
  ['sebelum ke hari H', 'before', 'today', 'live'],
  ['sebelum ke setelah', 'before', 'after', 'idle'],
  ['hari H saat muat', 'today', 'today', 'arrival'],
  ['hari H ke setelah', 'today', 'after', 'idle'],
  ['setelah saat muat', 'after', 'after', 'idle'],
  ['setelah ke hari H', 'after', 'today', 'idle'],
  ['hari H ke sebelum', 'today', 'before', 'idle'],
]

describe('resolveUnlockMode', () => {
  it.each(cases)('%s', (_label, initialPhase, phase, expected) => {
    expect(resolveUnlockMode(initialPhase, phase)).toBe(expected)
  })
})

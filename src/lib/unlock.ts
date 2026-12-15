/**
 * @file      src/lib/unlock.ts
 * @for       Menentukan mode kedatangan berdasarkan fase awal dan fase saat ini.
 * @uses      src/lib/date.ts
 * @reason    Momen live dan arrival harus bisa dibedakan tanpa state React.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     lib
 * @stability experimental
 * @since     2026-12-07
 */
import type { BirthdayPhase } from './date'

export type UnlockMode = 'idle' | 'arrival' | 'live'

export function resolveUnlockMode(initialPhase: BirthdayPhase, phase: BirthdayPhase): UnlockMode {
  if (initialPhase === 'today' && phase === 'today') return 'arrival'
  if (initialPhase === 'before' && phase === 'today') return 'live'
  return 'idle'
}

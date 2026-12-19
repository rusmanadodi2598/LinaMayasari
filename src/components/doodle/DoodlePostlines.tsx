/**
 * @file      src/components/doodle/DoodlePostlines.tsx
 * @for       Menggambar tiga garis gelombang pos.
 * @uses      React, src/components/doodle/types.ts
 * @reason    Garis pos di samping cap pos menyatukan surat dengan suasana kiriman.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-19
 */
import type { DoodleProps } from './types'

export function DoodlePostlines({ className }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 86 46"
      className={`pointer-events-none ${className ?? ''}`}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
    >
      <path d="M2 8q10 -7 20 0t20 0t20 0t20 0M2 22q10 -7 20 0t20 0t20 0t20 0M4 36q10 -7 20 0t20 0t20 0" />
    </svg>
  )
}

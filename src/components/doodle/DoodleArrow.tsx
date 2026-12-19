/**
 * @file      src/components/doodle/DoodleArrow.tsx
 * @for       Menggambar panah kecil untuk tombol aksi utama.
 * @uses      React, tipe DoodleProps
 * @reason    Panah pada tombol dibuat dengan pena, bukan ikon bawaan.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-18
 */
import type { DoodleProps } from './types'

export function DoodleArrow({ className }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 30 24"
      className={`pointer-events-none ${className ?? ''}`}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 13Q13 11 26 12M18 4Q21 8 27 12L18 20" />
    </svg>
  )
}

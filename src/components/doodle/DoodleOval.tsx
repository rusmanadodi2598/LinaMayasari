/**
 * @file      src/components/doodle/DoodleOval.tsx
 * @for       Menggambar lingkaran pena di sekeliling angka tanggal.
 * @uses      React, tipe DoodleProps
 * @reason    Satu coretan oval yang sama dipakai sampul dan bagian lain kartu.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-18
 */
import type { DoodleProps } from './types'

export function DoodleOval({ className }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 250 207"
      preserveAspectRatio="none"
      className={`pointer-events-none ${className ?? ''}`}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        vectorEffect="non-scaling-stroke"
        d="M183 15C118 -8 7 24 6 114C5 188 113 225 198 179C261 145 261 49 190 20Q155 6 114 14M24 148Q41 178 85 191"
      />
    </svg>
  )
}

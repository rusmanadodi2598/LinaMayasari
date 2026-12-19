/**
 * @file      src/components/doodle/DoodleUnderline.tsx
 * @for       Menggambar garis bawah tulisan tangan.
 * @uses      React, tipe DoodleProps
 * @reason    Menandai nama pengirim dan pilihan Kabar tanpa menggarisbawahi paragraf.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-18
 */
import type { DoodleProps } from './types'

export function DoodleUnderline({ className }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 180 16"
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
      <path vectorEffect="non-scaling-stroke" d="M3 12Q76 -1 176 6M29 13Q68 8 126 9" />
    </svg>
  )
}

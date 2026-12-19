/**
 * @file      src/components/doodle/DoodleFrame.tsx
 * @for       Menggambar bingkai sketsa persegi di sekeliling sebuah blok.
 * @uses      React, tipe DoodleProps
 * @reason    Bingkai doodle yang direntangkan mengikuti blok, tidak memotong isi.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-19
 */
import type { DoodleProps } from './types'

export function DoodleFrame({ className }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 100 100"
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
        d="M4 8C28 3 70 2 96 6C99 32 99 68 96 95C72 98 30 98 4 94C1 68 1 34 3 8Q3 4 9 5"
      />
      <path
        vectorEffect="non-scaling-stroke"
        d="M8 12Q50 8 92 10M92 90Q50 94 8 91"
        strokeWidth={1.5}
      />
    </svg>
  )
}

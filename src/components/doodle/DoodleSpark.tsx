/**
 * @file      src/components/doodle/DoodleSpark.tsx
 * @for       Menggambar bintang kecil di antara dua guratan pendek.
 * @uses      React, tipe DoodleProps
 * @reason    Penanda kecil di atas judul scene agar ritme gambar tetap sama.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-18
 */
import type { DoodleProps } from './types'

export function DoodleSpark({ className }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 106 28"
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
        className="doodle-line"
        pathLength={1}
        d="M2 15Q14 13 35 15M71 14L103 12"
        strokeWidth={1.5}
      />
      <g className="spark-core">
        <path
          className="doodle-line"
          pathLength={1}
          d="M53 3Q53.9 13 63.4 14Q53.9 15 53 25Q52.1 15 42.6 14Q52.1 13 53 3Z"
        />
      </g>
    </svg>
  )
}

/**
 * @file      src/components/doodle/DoodleStar.tsx
 * @for       Menggambar bintang empat ujung bergaya pena.
 * @uses      React, tipe DoodleProps
 * @reason    Bintang kecil di sampul dan penanda di antara dua scene.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-18
 */
import type { DoodleProps } from './types'

type Props = DoodleProps & {
  filled?: boolean
}

export function DoodleStar({ className, filled = false }: Props) {
  return (
    <svg
      viewBox="0 0 32 34"
      className={`pointer-events-none ${className ?? ''}`}
      aria-hidden="true"
      focusable="false"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path className="star-core" d="M16 1Q17 15 31 16Q17 17 16 33Q15 17 1 16Q15 15 16 1Z" />
    </svg>
  )
}

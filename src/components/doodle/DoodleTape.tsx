/**
 * @file      src/components/doodle/DoodleTape.tsx
 * @for       Menggambar selotip kertas bergerigi untuk menempelkan kartu dan foto.
 * @uses      React (useId), tipe DoodleProps, token warna dari src/index.css
 * @reason    Selotip adalah perekat visual utama gaya buku sketsa; tiga motif memberi variasi tanpa biji acak.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-18
 */
import { useId } from 'react'
import type { DoodleProps } from './types'

export type TapeVariant = 'amber-stripe' | 'muted-dots' | 'ivory-line'

type Props = DoodleProps & {
  variant?: TapeVariant
}

const TAPE_SHAPE = 'M2 2L98 1L95 6L99 10L96 15L99 20L96 25L2 27L5 21L1 16L5 11L1 7Z'

export function DoodleTape({ className, variant = 'amber-stripe' }: Props) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')

  return (
    <svg
      viewBox="0 0 100 28"
      className={`tape-settle pointer-events-none ${className ?? ''}`}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {variant === 'amber-stripe' ? (
        <>
          <path d={TAPE_SHAPE} fill="currentColor" stroke="none" />
          <path
            d="M10 7L90 6M16 21L90 19"
            stroke="var(--color-ink)"
            strokeWidth={1}
            opacity={0.25}
          />
        </>
      ) : null}
      {variant === 'muted-dots' ? (
        <>
          <defs>
            <pattern id={id} width="10" height="10" patternUnits="userSpaceOnUse">
              <rect width="10" height="10" fill="var(--color-muted)" />
              <circle cx="5" cy="5" r="1.7" fill="var(--color-ivory)" />
            </pattern>
          </defs>
          <path d={TAPE_SHAPE} fill={`url(#${id})`} stroke="none" />
          <path d={TAPE_SHAPE} stroke="var(--color-ink)" strokeOpacity={0.4} strokeWidth={1.4} />
        </>
      ) : null}
      {variant === 'ivory-line' ? (
        <>
          <path d={TAPE_SHAPE} fill="var(--color-ivory)" stroke="none" />
          <path
            d="M4 8L100 7M4 23L100 22"
            stroke="var(--color-muted)"
            strokeWidth={1.6}
            strokeDasharray="5 4"
          />
          <path d={TAPE_SHAPE} stroke="var(--color-ink)" strokeOpacity={0.35} strokeWidth={1.4} />
        </>
      ) : null}
    </svg>
  )
}

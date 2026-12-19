/**
 * @file      src/components/doodle/DoodleHighlight.tsx
 * @for       Menyorot frasa pendek dengan blok stabilo amber.
 * @uses      React, src/components/doodle/types.ts
 * @reason    Coretan stabilo bergaya buku sketsa dengan teks ink yang tetap terbaca.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-19
 */
import type { ReactNode } from 'react'
import type { DoodleProps } from './types'

type Props = DoodleProps & {
  children: ReactNode
}

export function DoodleHighlight({ children, className }: Props) {
  return (
    <span
      className={`doodle-highlight inline-block -rotate-1 px-[9px] pt-px pb-0.5 font-semibold text-ink [clip-path:polygon(0_14%,99%_2%,100%_86%,2%_98%)] ${
        className ?? ''
      }`}
    >
      {children}
    </span>
  )
}

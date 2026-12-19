/**
 * @file      src/hooks/useLetterOpening.ts
 * @for       Menahan panel surat sesaat saat ditutup agar lipatannya selesai.
 * @uses      React, src/lib/letter.ts
 * @reason    Menjaga atribut hidden sambil memberi ruang animasi tutup.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     hook
 * @stability experimental
 * @since     2026-12-07
 */
import { useEffect, useState } from 'react'
import { isLetterHidden, LETTER_CLOSE_MS, shouldHoldLetterClose } from '../lib/letter'

type LetterOpening = {
  hidden: boolean
}

export function useLetterOpening(isOpen: boolean, reduced: boolean): LetterOpening {
  const [state, setState] = useState({ prevOpen: isOpen, closing: false })

  // Tahanan diturunkan saat render ketika isOpen berubah, bukan di effect:
  // surat yang baru ditutup tidak sempat hilang satu frame lalu muncul lagi
  // untuk melipat, dan muat pertama (prevOpen false) tidak pernah menahan.
  if (state.prevOpen !== isOpen) {
    setState({ prevOpen: isOpen, closing: shouldHoldLetterClose(state.prevOpen, isOpen, reduced) })
  }

  useEffect(() => {
    if (!state.closing) return

    const id = window.setTimeout(() => {
      setState((current) => ({ ...current, closing: false }))
    }, LETTER_CLOSE_MS)
    return () => window.clearTimeout(id)
  }, [state.closing])

  return { hidden: isLetterHidden(isOpen, state.closing, reduced) }
}

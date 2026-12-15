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
import { isLetterHidden, LETTER_CLOSE_MS } from '../lib/letter'

type LetterOpening = {
  hidden: boolean
}

export function useLetterOpening(isOpen: boolean, reduced: boolean): LetterOpening {
  const [closing, setClosing] = useState(false)

  useEffect(() => {
    if (isOpen || reduced) {
      setClosing(false)
      return
    }

    setClosing(true)
    const id = window.setTimeout(() => setClosing(false), LETTER_CLOSE_MS)
    return () => window.clearTimeout(id)
  }, [isOpen, reduced])

  return { hidden: isLetterHidden(isOpen, closing, reduced) }
}

/**
 * @file      src/hooks/useActivePhoto.ts
 * @for       Melacak indeks foto paling terlihat di dalam track korsel.
 * @uses      React, src/lib/active.ts
 * @reason    Drift hanya boleh hidup di satu foto aktif, bukan semua kartu.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     hook
 * @stability experimental
 * @since     2026-12-17
 */

import type { RefObject } from 'react'
import { useEffect, useRef, useState } from 'react'
import { pickMostVisible } from '../lib/active'

const THRESHOLDS = [0, 0.25, 0.5, 0.75, 1]

export function useActivePhoto(ref: RefObject<HTMLElement | null>, count: number): number {
  const [active, setActive] = useState(0)
  const ratiosRef = useRef<number[]>([])

  useEffect(() => {
    const track = ref.current
    if (!track || count === 0 || typeof IntersectionObserver === 'undefined') {
      ratiosRef.current = []
      setActive(0)
      return
    }

    ratiosRef.current = new Array<number>(count).fill(0)

    const observer = new IntersectionObserver(
      (entries) => {
        const children = Array.from(track.children)
        for (const entry of entries) {
          const index = children.indexOf(entry.target)
          if (index >= 0 && index < count) ratiosRef.current[index] = entry.intersectionRatio
        }
        setActive(pickMostVisible(ratiosRef.current))
      },
      { root: track, threshold: THRESHOLDS },
    )

    for (const child of Array.from(track.children)) observer.observe(child)

    return () => observer.disconnect()
  }, [ref, count])

  return active
}

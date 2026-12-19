/**
 * @file      src/hooks/useBlowGesture.ts
 * @for       Memasang gestur geser ke atas pada satu elemen dan memicu tiup lilin.
 * @uses      React, src/lib/blow.ts
 * @reason    Gestur pointer menambah rasa fisik; tombol tetap kontrol aksesibel.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     hook
 * @stability experimental
 * @since     2026-12-17
 */

import type { RefObject } from 'react'
import { useEffect, useRef } from 'react'
import type { SwipeSample } from '../lib/blow'
import { classifyBlowGesture } from '../lib/blow'

export function useBlowGesture(
  ref: RefObject<HTMLElement | null>,
  enabled: boolean,
  onBlow: () => void,
): void {
  const startRef = useRef<SwipeSample | null>(null)
  const onBlowRef = useRef(onBlow)

  useEffect(() => {
    onBlowRef.current = onBlow
  }, [onBlow])

  useEffect(() => {
    const element = ref.current
    if (!element || !enabled) return

    function handleDown(event: PointerEvent): void {
      startRef.current = { x: event.clientX, y: event.clientY, t: performance.now() }
    }

    function handleUp(event: PointerEvent): void {
      const start = startRef.current
      startRef.current = null
      if (!start) return

      const end: SwipeSample = { x: event.clientX, y: event.clientY, t: performance.now() }
      if (classifyBlowGesture([start, end])) onBlowRef.current()
    }

    function handleCancel(): void {
      startRef.current = null
    }

    element.addEventListener('pointerdown', handleDown)
    element.addEventListener('pointerup', handleUp)
    element.addEventListener('pointercancel', handleCancel)

    return () => {
      element.removeEventListener('pointerdown', handleDown)
      element.removeEventListener('pointerup', handleUp)
      element.removeEventListener('pointercancel', handleCancel)
      startRef.current = null
    }
  }, [ref, enabled])
}

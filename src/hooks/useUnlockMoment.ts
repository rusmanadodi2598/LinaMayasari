/**
 * @file      src/hooks/useUnlockMoment.ts
 * @for       Menyediakan mode kedatangan dan fase efektif untuk sequence hero.
 * @uses      React, src/lib/unlock.ts, src/lib/date.ts
 * @reason    Transisi live, arrival, dan replay dev butuh satu sumber state.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     hook
 * @stability experimental
 * @since     2026-12-07
 */
import { useEffect, useRef, useState } from 'react'
import type { BirthdayPhase } from '../lib/date'
import { resolveUnlockMode, type UnlockMode } from '../lib/unlock'

type UnlockMoment = {
  mode: UnlockMode
  phase: BirthdayPhase
}

const REPLAY_PREROLL_MS = 800

export function useUnlockMoment(phase: BirthdayPhase, replay: boolean): UnlockMoment {
  const initialPhase = useRef(phase).current
  const [isPreroll, setIsPreroll] = useState(replay)
  const [replayMode, setReplayMode] = useState<UnlockMode>('idle')

  useEffect(() => {
    if (!replay) return

    const id = window.setTimeout(() => {
      setIsPreroll(false)
      setReplayMode('live')
    }, REPLAY_PREROLL_MS)

    return () => window.clearTimeout(id)
  }, [replay])

  const mode: UnlockMode = isPreroll
    ? 'idle'
    : replayMode !== 'idle'
      ? replayMode
      : resolveUnlockMode(initialPhase, phase)

  return { mode, phase: isPreroll ? 'before' : phase }
}

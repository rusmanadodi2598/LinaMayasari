/**
 * @file      src/App.tsx
 * @for       Menyusun seluruh scene kartu dan state waktunya.
 * @uses      React, src/sections/Hero.tsx, src/sections/Letter.tsx, src/sections/Photos.tsx, src/sections/Kabar.tsx, src/sections/Candle.tsx, src/sections/WaReply.tsx, src/hooks/AudioProvider.tsx, src/hooks/useBirthdayClock.ts
 * @reason    Menjadi composition root untuk pengalaman kartu.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     app
 * @stability experimental
 * @since     2026-12-06
 */
import { useEffect, useRef, useState } from 'react'
import { AudioProvider } from './hooks/AudioProvider'
import { useBirthdayClock } from './hooks/useBirthdayClock'
import { useRevealObserver } from './hooks/useRevealObserver'
import { useUnlockMoment } from './hooks/useUnlockMoment'
import type { Countdown } from './lib/date'
import { isUnlockPreview } from './lib/preview'
import { Candle } from './sections/Candle'
import { Hero } from './sections/Hero'
import { Kabar } from './sections/Kabar'
import { Letter } from './sections/Letter'
import { Photos } from './sections/Photos'
import { WaReply } from './sections/WaReply'

const EMPTY_COUNTDOWN: Countdown = { days: 0, hours: 0, minutes: 0, seconds: 0, totalMs: 0 }

function getInitialReplay(): boolean {
  if (typeof window === 'undefined') return false
  return isUnlockPreview(window.location.search, import.meta.env.DEV)
}

function Card() {
  useRevealObserver()
  const { phase, countdown } = useBirthdayClock()
  const [replayUnlock] = useState(getInitialReplay)
  const { mode: unlockMode, phase: effectivePhase } = useUnlockMoment(phase, replayUnlock)
  const [isLetterOpen, setIsLetterOpen] = useState(false)
  const letterRef = useRef<HTMLElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isLetterOpen) return
    letterRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
    letterRef.current?.focus({ preventScroll: true })
  }, [isLetterOpen])

  function toggleLetter() {
    if (isLetterOpen) {
      setIsLetterOpen(false)
      buttonRef.current?.focus()
      return
    }
    setIsLetterOpen(true)
  }

  return (
    <main className="relative">
      <Hero
        phase={effectivePhase}
        countdown={replayUnlock && unlockMode === 'idle' ? EMPTY_COUNTDOWN : countdown}
        unlockMode={unlockMode}
        isLetterOpen={isLetterOpen}
        onToggleLetter={toggleLetter}
        buttonRef={buttonRef}
      />
      <Letter isOpen={isLetterOpen} sectionRef={letterRef} />
      <Photos isOpen={isLetterOpen} />
      <Kabar isOpen={isLetterOpen} />
      <Candle isOpen={isLetterOpen} />
      <WaReply isOpen={isLetterOpen} />
    </main>
  )
}

function App() {
  return (
    <AudioProvider>
      <Card />
    </AudioProvider>
  )
}

export default App

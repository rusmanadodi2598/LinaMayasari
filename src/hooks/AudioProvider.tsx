/**
 * @file      src/hooks/AudioProvider.tsx
 * @for       Memutar musik kartu sebagai satu sumber audio dan mengukur energi lagunya.
 * @uses      React, src/lib/autoplay.ts, src/lib/beat.ts, src/content/card.ts
 * @reason    Autoplay pada gesture pertama dan gerak beat butuh satu engine audio bersama.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     hook
 * @stability experimental
 * @since     2026-12-08
 */

import type { ReactNode } from 'react'
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { card } from '../content/card'
import { armAutoplay } from '../lib/autoplay'
import { bandLevels } from '../lib/bands'
import { nextBeatLevel, rmsFromTimeDomain } from '../lib/beat'

export type AudioEngine = {
  isPlaying: boolean
  hasError: boolean
  play: () => void
  pause: () => void
}

const AudioEngineContext = createContext<AudioEngine | null>(null)

// AudioContext dan graph diancang sebagai singleton modul:
// createMediaElementSource hanya boleh dipanggil sekali per elemen audio,
// jadi reuse graph tetap valid saat React StrictMode mem-mount ulang efek.
const BEAT_FFT = 1024
const VIS_COUNT = 5
const VIS_VARS = ['--vis-0', '--vis-1', '--vis-2', '--vis-3', '--vis-4']
let sharedContext: AudioContext | null = null
let sharedAnalyser: AnalyserNode | null = null

const NOOP: AudioEngine = {
  isPlaying: false,
  hasError: false,
  play: () => undefined,
  pause: () => undefined,
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function ensureGraph(audio: HTMLAudioElement): void {
  if (sharedContext) {
    void sharedContext.resume()
    return
  }
  const Ctor =
    window.AudioContext ??
    (window as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctor) return

  const context = new Ctor()
  const source = context.createMediaElementSource(audio)
  const analyser = context.createAnalyser()
  analyser.fftSize = BEAT_FFT
  source.connect(analyser)
  analyser.connect(context.destination)
  sharedContext = context
  sharedAnalyser = analyser
  void context.resume()
}

export function AudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const rafRef = useRef<number | null>(null)
  const playRef = useRef(false)
  const levelRef = useRef(0)
  const samplesRef = useRef<Float32Array<ArrayBuffer> | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasError, setHasError] = useState(false)
  const track = card.music

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    levelRef.current = 0
    document.documentElement.style.setProperty('--beat', '0')
    for (let i = 0; i < VIS_COUNT; i += 1) {
      document.documentElement.style.setProperty(VIS_VARS[i], '0')
    }
  }, [])

  const startLoop = useCallback(() => {
    if (rafRef.current !== null) return
    if (prefersReducedMotion()) return
    const analyser = sharedAnalyser
    if (!analyser) return
    const data = new Float32Array(analyser.fftSize)
    const freq = new Uint8Array(analyser.frequencyBinCount)
    samplesRef.current = data

    function tick(): void {
      const current = sharedAnalyser
      if (!current) return
      current.getFloatTimeDomainData(data)
      levelRef.current = nextBeatLevel(levelRef.current, rmsFromTimeDomain(data))
      document.documentElement.style.setProperty('--beat', levelRef.current.toFixed(3))
      current.getByteFrequencyData(freq)
      const levels = bandLevels(freq, VIS_COUNT)
      for (let i = 0; i < VIS_COUNT; i += 1) {
        document.documentElement.style.setProperty(VIS_VARS[i], String(levels[i] ?? 0))
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
  }, [])

  const play = useCallback(() => {
    const audio = audioRef.current
    if (!audio || playRef.current || !audio.paused) return
    playRef.current = true
    setHasError(false)
    ensureGraph(audio)
    audio
      .play()
      .then(() => {
        playRef.current = false
      })
      .catch((error: unknown) => {
        playRef.current = false
        // AbortError berarti permintaan play dipotong (mis. gesture berikutnya), bukan error nyata.
        if (error instanceof DOMException && error.name === 'AbortError') return
        setIsPlaying(false)
        setHasError(true)
      })
  }, [])

  const pause = useCallback(() => {
    audioRef.current?.pause()
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const onPlay = () => {
      playRef.current = false
      setIsPlaying(true)
      // Bila context sempat tertahan saat play diminta, coba lanjutkan sekali lagi.
      if (sharedContext && sharedContext.state === 'suspended') {
        void sharedContext.resume()
      }
      startLoop()
    }
    const onPause = () => {
      playRef.current = false
      setIsPlaying(false)
      stopLoop()
    }
    const onError = () => {
      playRef.current = false
      setIsPlaying(false)
      setHasError(true)
      stopLoop()
    }
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('error', onError)
    return () => {
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('error', onError)
      stopLoop()
    }
  }, [startLoop, stopLoop])

  useEffect(() => {
    function onVisibility(): void {
      const audio = audioRef.current
      if (!audio) return
      if (document.hidden) stopLoop()
      else if (!audio.paused) startLoop()
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [startLoop, stopLoop])

  useEffect(() => {
    if (!track) return
    return armAutoplay(window, () => {
      const audio = audioRef.current
      if (audio?.paused) play()
    })
  }, [play])

  useEffect(() => () => stopLoop(), [stopLoop])

  const value = useMemo<AudioEngine>(
    () => ({ isPlaying, hasError, play, pause }),
    [isPlaying, hasError, play, pause],
  )

  if (!track) {
    return <AudioEngineContext.Provider value={NOOP}>{children}</AudioEngineContext.Provider>
  }

  return (
    <AudioEngineContext.Provider value={value}>
      {/* biome-ignore lint/a11y/useMediaCaption: Musik dekoratif, tanpa dialog atau informasi yang perlu ditranskrip. */}
      <audio ref={audioRef} src={track.src} preload="none" loop />
      {children}
    </AudioEngineContext.Provider>
  )
}

export function useAudioEngine(): AudioEngine {
  const value = useContext(AudioEngineContext)
  if (!value) {
    throw new Error('useAudioEngine harus dipakai di dalam AudioProvider')
  }
  return value
}

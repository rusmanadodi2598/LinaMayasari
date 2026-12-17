/**
 * @file      src/components/MusicControl.tsx
 * @for       Memutar dan menjeda musik kartu, dengan visualizer pita frekuensi.
 * @uses      React, Motion, src/hooks/AudioProvider.tsx, src/content/card.ts
 * @reason    Memberi kontrol musik yang jelas, bisa dihentikan, dan terasa hidup.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-06
 */
import { useReducedMotion } from 'motion/react'
import { card } from '../content/card'
import { useAudioEngine } from '../hooks/AudioProvider'

const BARS = ['--vis-0', '--vis-1', '--vis-2', '--vis-3', '--vis-4']

export function MusicControl() {
  const { isPlaying, hasError, play, pause } = useAudioEngine()
  const reduced = useReducedMotion() === true
  const track = card.music

  if (!track) return null

  const label = isPlaying ? 'Jeda musik' : 'Putar musik'
  const accessibleLabel = track.artist
    ? `${label}: ${track.title} oleh ${track.artist}`
    : `${label}: ${track.title}`
  const showBars = isPlaying && !reduced

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        onClick={() => (isPlaying ? pause() : play())}
        aria-label={accessibleLabel}
        className="flex min-h-11 cursor-pointer items-center gap-2 border border-ivory/25 px-3 py-2 text-sm text-muted transition-[color,border-color] hover:border-amber hover:text-amber"
      >
        {isPlaying ? (
          <span className="h-1.5 w-1.5 rounded-full bg-amber" aria-hidden="true" />
        ) : null}
        {label}
      </button>
      {showBars ? (
        <div className="vis-bars flex h-5 items-end gap-1" aria-hidden="true">
          {BARS.map((variable) => (
            <span
              key={variable}
              className="vis-bar w-1 bg-amber/70"
              style={{ height: `calc(3px + var(${variable}, 0) * 16px)` }}
            />
          ))}
        </div>
      ) : null}
      {hasError ? (
        <p role="status" className="text-xs text-muted">
          Musik tidak bisa diputar.
        </p>
      ) : null}
    </div>
  )
}

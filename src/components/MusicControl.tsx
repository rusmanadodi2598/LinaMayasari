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
const IDLE_HEIGHTS = [7, 14, 20, 12, 5]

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
        className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-[40px] border border-ivory/40 px-3.5 py-2 text-[13px] text-ivory transition-[color,border-color] hover:border-amber hover:text-amber active:translate-y-px min-[741px]:text-sm"
      >
        <span className="flex h-5 items-center gap-[3px]" aria-hidden="true">
          {BARS.map((variable, index) => (
            <span
              key={variable}
              className="vis-bar w-[2.3px] rounded-full bg-amber"
              style={{
                height: showBars
                  ? `calc(4px + var(${variable}, 0) * 16px)`
                  : `${IDLE_HEIGHTS[index]}px`,
              }}
            />
          ))}
        </span>
        {label}
      </button>
      {hasError ? (
        <p role="status" className="text-xs text-muted">
          Musik tidak bisa diputar.
        </p>
      ) : null}
    </div>
  )
}

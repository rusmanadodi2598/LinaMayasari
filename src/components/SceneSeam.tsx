/**
 * @file      src/components/SceneSeam.tsx
 * @for       Menyambung suhu warna di batas atas atau bawah sebuah scene.
 * @uses      React, token dari src/index.css
 * @reason    Transisi gradient 96 px tanpa parallax atau loop warna.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-07
 */
type Tone = 'warm' | 'ivory' | 'shade'

const TINT: Record<Tone, string> = {
  warm: 'from-amber/10',
  ivory: 'from-ivory/10',
  shade: 'from-ink/15',
}

const DIRECTION: Record<'top' | 'bottom', string> = {
  top: 'bg-gradient-to-b',
  bottom: 'bg-gradient-to-t',
}

const PLACEMENT: Record<'top' | 'bottom', string> = {
  top: 'top-0',
  bottom: 'bottom-0',
}

type Props = {
  edge: 'top' | 'bottom'
  tone: Tone
}

export function SceneSeam({ edge, tone }: Props) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 z-0 h-24 ${PLACEMENT[edge]} ${DIRECTION[edge]} ${TINT[tone]} to-transparent`}
    />
  )
}

/**
 * @file      src/lib/reveal.test.ts
 * @for       Menguji variabel CSS penunda animasi reveal.
 * @uses      Vitest, src/lib/reveal.ts
 * @reason    Delay masuk dan goresan bergantung pada nama variabel yang konsisten dengan motion.css.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-19
 */
import { describe, expect, it } from 'vitest'
import { drawDelay, revealDelay } from './reveal'

describe('reveal', () => {
  it('revealDelay menghasilkan variabel --reveal-delay dalam milidetik', () => {
    expect(revealDelay(120)).toEqual({ '--reveal-delay': '120ms' })
  })

  it('drawDelay menghasilkan variabel --draw-delay dalam detik', () => {
    expect(drawDelay(0.4)).toEqual({ '--draw-delay': '0.4s' })
  })
})

/**
 * @file      src/components/PhotoFrame.test.tsx
 * @for       Menguji bingkai polaroid: selotip bervariasi, bayangan stiker, caption, dan stempel tanggal.
 * @uses      Vitest, react-dom/server, src/components/PhotoFrame.tsx
 * @reason    Menjaga motif selotip bergantian dan caption tetap rapi dan terbaca.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-19
 */
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import type { Photo } from '../content/types'
import { PhotoFrame } from './PhotoFrame'

const PHOTO: Photo = {
  id: 'foto-1',
  src: '/foto-1.webp',
  width: 480,
  height: 480,
  alt: 'Potret uji',
  caption: 'Caption uji',
  dateLabel: '06 · 12 · 2026',
}

const TAPE_PATH = 'M2 2L98 1'

for (const index of [0, 1, 2]) {
  describe(`PhotoFrame index=${index}`, () => {
    const markup = renderToStaticMarkup(<PhotoFrame photo={PHOTO} index={index} />)

    it('setiap bingkai memakai selotip dengan motif bergantian', () => {
      expect(markup).toContain(TAPE_PATH)
      if (index === 0) expect(markup).not.toContain('<pattern')
      if (index === 1) expect(markup).toContain('<pattern')
      if (index === 2) expect(markup).toContain('stroke-dasharray="5 4"')
    })

    it('figure jadi acuan posisi selotip', () => {
      expect(markup).toContain('relative')
    })
  })
}

describe('PhotoFrame polaroid', () => {
  const markup = renderToStaticMarkup(<PhotoFrame photo={PHOTO} index={0} />)

  it('memakai bingkai polaroid dan bayangan stiker', () => {
    expect(markup).toContain('px-3.5 pt-3.5 pb-[52px]')
    expect(markup).toContain('shadow-sticker')
  })

  it('selotip 104 px di tengah tepi atas dengan rotasi bergantian', () => {
    expect(markup).toContain('-top-[15px]')
    expect(markup).toContain('w-[104px]')
    expect(markup).toContain('left-1/2')
    expect(markup).toContain('-translate-x-1/2')
    expect(markup).toContain('-rotate-[6deg]')
    expect(markup).toContain('text-amber')
  })

  it('dekoratif dan tidak bisa difokus', () => {
    expect(markup).toContain('aria-hidden="true"')
    expect(markup).toContain('focusable="false"')
    expect(markup).toContain('pointer-events-none')
  })

  it('foto muncul dengan pudar halus setelah selesai dimuat (Phase 16)', () => {
    expect(markup).toContain('transition-opacity duration-500')
    expect(markup).toContain('opacity-0')
  })

  it('tidak berisi NaN', () => {
    expect(markup).not.toContain('NaN')
  })
})

const EMPTY: Photo = {
  id: 'foto-2',
  src: null,
  width: null,
  height: null,
  alt: null,
  caption: null,
}

describe('PhotoFrame caption dan tanggal', () => {
  const WITH = renderToStaticMarkup(<PhotoFrame photo={PHOTO} index={0} />)
  const WITHOUT = renderToStaticMarkup(<PhotoFrame photo={EMPTY} index={1} />)
  const NO_TEXT = renderToStaticMarkup(
    <PhotoFrame photo={{ ...PHOTO, caption: null, dateLabel: undefined }} index={2} />,
  )

  it('caption asli dan placeholder memakai 15 px dengan line-height 1,5', () => {
    for (const markup of [WITH, WITHOUT]) {
      expect(markup).toContain('text-[15px]')
      expect(markup).toContain('leading-normal')
      expect(markup).not.toContain('leading-relaxed')
    }
  })

  it('stempel tanggal memakai tulisan tangan di bawah caption', () => {
    expect(WITH).toContain('font-hand')
    expect(WITH).toContain('06 · 12 · 2026')
    expect(WITH.indexOf('06 · 12 · 2026')).toBeGreaterThan(WITH.indexOf('Caption uji'))
  })

  it('foto tanpa caption dan tanpa tanggal tidak merender figcaption', () => {
    expect(NO_TEXT).not.toContain('<figcaption')
  })
})

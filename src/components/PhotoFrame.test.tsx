/**
 * @file      src/components/PhotoFrame.test.tsx
 * @for       Menguji bingkai foto: selotip bingkai pertama dan caption.
 * @uses      Vitest, react-dom/server, src/components/PhotoFrame.tsx
 * @reason    Menjaga selotip hanya di bingkai pertama dan caption tetap rapi.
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
}

const TAPE_PATH = 'M2 2L98 1'

for (const index of [0, 1, 2]) {
  describe(`PhotoFrame index=${index}`, () => {
    const markup = renderToStaticMarkup(<PhotoFrame photo={PHOTO} index={index} />)

    it('hanya bingkai pertama memakai selotip', () => {
      expect(markup.includes(TAPE_PATH)).toBe(index === 0)
    })

    it('figure jadi acuan posisi selotip', () => {
      expect(markup).toContain('relative')
    })
  })
}

describe('PhotoFrame selotip', () => {
  const markup = renderToStaticMarkup(<PhotoFrame photo={PHOTO} index={0} />)

  it('dekoratif dan tidak bisa difokus', () => {
    expect(markup).toContain('aria-hidden="true"')
    expect(markup).toContain('focusable="false"')
    expect(markup).toContain('pointer-events-none')
  })

  it('di tepi kiri atas bingkai dengan pena ivory', () => {
    expect(markup).toContain('-top-6')
    expect(markup).toContain('left-6')
    expect(markup).toContain('text-ivory')
  })

  it('tidak berisi NaN', () => {
    expect(markup).not.toContain('NaN')
  })
})

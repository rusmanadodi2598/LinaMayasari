/**
 * @file      src/components/PhotoCarousel.test.tsx
 * @for       Menguji korsel foto: panah doodle, keadaan kosong, dan ruang selotip.
 * @uses      Vitest, react-dom/server, src/components/PhotoCarousel.tsx
 * @reason    Menjaga navigasi tetap jelas dan panah doodle tidak menyerupai aksen bebas.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-19
 */
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import type { Photo } from '../content/types'
import { PhotoCarousel } from './PhotoCarousel'

function makePhoto(id: string): Photo {
  return {
    id,
    src: `/${id}.webp`,
    width: 480,
    height: 480,
    alt: `Foto ${id}`,
    caption: `Caption ${id}`,
  }
}

const ARROW_PATH = 'M2 13Q13 11 26 12'
const OLD_CHEVRON = 'M15 5 8 12l7 7'

describe('PhotoCarousel dengan beberapa foto', () => {
  const markup = renderToStaticMarkup(<PhotoCarousel photos={[makePhoto('a'), makePhoto('b')]} />)

  it('memakai panah doodle, bukan chevron geometris', () => {
    expect(markup.match(new RegExp(ARROW_PATH, 'g'))?.length).toBe(2)
    expect(markup).not.toContain(OLD_CHEVRON)
  })

  it('panah kiri dicerminkan', () => {
    expect(markup).toContain('-scale-x-100')
  })

  it('kontainer panah memakai kelas photo-arrows dan tombol tetap 44 px', () => {
    expect(markup).toContain('photo-arrows')
    expect(markup).toContain('h-11 w-11')
    expect(markup).toContain('border-ivory/40')
    expect(markup).toContain('aria-label="Foto sebelumnya"')
    expect(markup).toContain('aria-label="Foto berikutnya"')
  })

  it('track memberi ruang untuk selotip dan korsel tetap dekat judul', () => {
    expect(markup).toContain('pt-8')
    expect(markup).toContain('mt-4')
    expect(markup).not.toContain('top-2')
  })

  it('tidak berisi NaN', () => {
    expect(markup).not.toContain('NaN')
  })
})

describe('PhotoCarousel dengan satu foto', () => {
  const markup = renderToStaticMarkup(<PhotoCarousel photos={[makePhoto('a')]} />)

  it('tidak menampilkan tombol panah', () => {
    expect(markup).not.toContain('photo-arrows')
    expect(markup).not.toContain('Foto berikutnya')
  })
})

describe('PhotoCarousel tanpa foto', () => {
  const markup = renderToStaticMarkup(<PhotoCarousel photos={[]} />)

  it('menampilkan keadaan kosong', () => {
    expect(markup).toContain('Belum ada foto untuk ditampilkan.')
    expect(markup).not.toContain('photo-arrows')
  })
})

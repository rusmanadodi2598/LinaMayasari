/**
 * @file      src/components/PhotoCarousel.test.tsx
 * @for       Menguji galeri foto: judul doodle, panah doodle, dan keadaan kosong.
 * @uses      Vitest, react-dom/server, src/components/PhotoCarousel.tsx
 * @reason    Menjaga judul, navigasi, dan keadaan kosong tetap jelas dan dekoratif.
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

  it('judul memakai kata kenangan italic amber', () => {
    expect(markup).toContain('id="photos-title"')
    expect(markup).toContain('Foto <em class="text-amber">kenangan</em>')
  })

  it('memakai panah doodle, bukan chevron geometris', () => {
    expect(markup.match(new RegExp(ARROW_PATH, 'g'))?.length).toBe(2)
    expect(markup).not.toContain(OLD_CHEVRON)
  })

  it('panah kiri dicerminkan', () => {
    expect(markup).toContain('-scale-x-100')
  })

  it('panah berada di baris judul dalam tombol bundar 44 px', () => {
    expect(markup).toContain('photo-arrows')
    expect(markup).toContain('rounded-full')
    expect(markup).toContain('h-11 w-11')
    expect(markup).toContain('border-ivory/40')
    expect(markup).toContain('aria-label="Foto sebelumnya"')
    expect(markup).toContain('aria-label="Foto berikutnya"')
  })

  it('track memakai kelas photo-track', () => {
    expect(markup).toContain('photo-track')
  })

  it('judul diawali nomor section tulisan tangan 03', () => {
    expect(markup).toContain('>03<')
  })

  it('kartu miring bergantian lewat --tilt dan hover menegakkan kartu', () => {
    const tilted = renderToStaticMarkup(
      <PhotoCarousel photos={[makePhoto('a'), makePhoto('b'), makePhoto('c')]} />,
    )
    expect(tilted).toContain('--tilt:-2.6deg')
    expect(tilted).toContain('--tilt:1.8deg')
    expect(tilted).toContain('rotate-[var(--tilt)]')
    expect(tilted).toContain('hover:rotate-0')
    expect(tilted).toContain('hover:-translate-y-1')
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

  it('menampilkan keadaan kosong dengan judul tetap ada', () => {
    expect(markup).toContain('Belum ada foto untuk ditampilkan.')
    expect(markup).toContain('id="photos-title"')
    expect(markup).not.toContain('photo-arrows')
  })
})

/**
 * @file      src/components/doodle/doodle.test.tsx
 * @for       Menguji atribut dasar semua komponen doodle primitif.
 * @uses      Vitest, react-dom/server, komponen di src/components/doodle/
 * @reason    Gambar dekoratif harus konsisten: tersembunyi, memakai currentColor, dan aman dirender.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-18
 */
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { DoodleArrow } from './DoodleArrow'
import { DoodleEnvelope } from './DoodleEnvelope'
import { DoodleFrame } from './DoodleFrame'
import { DoodleHatch } from './DoodleHatch'
import { DoodleHighlight } from './DoodleHighlight'
import { DoodleIcon } from './DoodleIcon'
import { DoodleNumber } from './DoodleNumber'
import { DoodleOval } from './DoodleOval'
import { DoodlePostlines } from './DoodlePostlines'
import { DoodlePostmark } from './DoodlePostmark'
import { DoodleSeal } from './DoodleSeal'
import { DoodleSpark } from './DoodleSpark'
import { DoodleStar } from './DoodleStar'
import { DoodleTape } from './DoodleTape'
import { DoodleUnderline } from './DoodleUnderline'

type Case = [name: string, build: (className?: string) => ReactElement]

const CASES: Case[] = [
  ['DoodleArrow', (className) => <DoodleArrow className={className} />],
  ['DoodleEnvelope', (className) => <DoodleEnvelope className={className} />],
  ['DoodleFrame', (className) => <DoodleFrame className={className} />],
  ['DoodleOval', (className) => <DoodleOval className={className} />],
  ['DoodleSeal', (className) => <DoodleSeal className={className} />],
  ['DoodleSpark', (className) => <DoodleSpark className={className} />],
  ['DoodleStar', (className) => <DoodleStar className={className} />],
  ['DoodleTape', (className) => <DoodleTape className={className} />],
  ['DoodleUnderline', (className) => <DoodleUnderline className={className} />],
]

const render = (element: ReactElement) => renderToStaticMarkup(element)

for (const [name, build] of CASES) {
  describe(name, () => {
    const markup = render(build())

    it('dirender sebagai svg', () => {
      expect(markup.startsWith('<svg')).toBe(true)
    })

    it('tersembunyi dari pembaca layar dan tidak bisa difokus', () => {
      expect(markup).toContain('aria-hidden="true"')
      expect(markup).toContain('focusable="false"')
    })

    it('memakai currentColor dengan ujung dan sambungan bulat', () => {
      expect(markup).toContain('stroke="currentColor"')
      expect(markup).toContain('stroke-linecap="round"')
      expect(markup).toContain('stroke-linejoin="round"')
    })

    it('memiliki path dan tidak berisi NaN', () => {
      expect(markup).toContain('<path')
      expect(markup).not.toContain('NaN')
    })

    it('menambah className dari pemanggil tanpa menghapus pointer-events-none', () => {
      const withClass = render(build('size-6 text-amber'))
      expect(withClass).toContain('pointer-events-none')
      expect(withClass).toContain('size-6 text-amber')
    })
  })
}

describe('variasi props', () => {
  it('DoodleStar kosong memakai garis tanpa isi', () => {
    expect(render(<DoodleStar />)).toContain('fill="none"')
  })

  it('DoodleStar filled memakai currentColor sebagai isi', () => {
    expect(render(<DoodleStar filled />)).toContain('fill="currentColor"')
  })

  it('DoodleOval melebar mengikuti wadah tanpa menebalkan garis', () => {
    const markup = render(<DoodleOval />)
    expect(markup).toContain('preserveAspectRatio="none"')
    expect(markup).toContain('vector-effect="non-scaling-stroke"')
  })

  it('DoodleUnderline mempertahankan tebal garis saat dilebarkan', () => {
    expect(render(<DoodleUnderline />)).toContain('vector-effect="non-scaling-stroke"')
  })

  it('DoodleEnvelope memberi warna amber pada hati', () => {
    expect(render(<DoodleEnvelope />)).toContain('text-amber')
  })

  it('DoodleEnvelope menandai hati amber untuk denyut loop', () => {
    expect(render(<DoodleEnvelope />)).toContain('class="envelope-heart text-amber"')
  })

  it('DoodleEnvelope menandai badan amplop untuk animasi goyang', () => {
    expect(render(<DoodleEnvelope />)).toContain('class="envelope-body"')
  })

  it('DoodleTape berisi goresan tipis berlubang', () => {
    const markup = render(<DoodleTape />)
    expect(markup).toContain('opacity="0.25"')
    expect(markup).toContain('var(--color-ink)')
  })
})

describe('DoodleIcon', () => {
  const ICONS: [name: 'calm' | 'courage' | 'luck', path: string][] = [
    ['calm', 'M20 4.5C11.5 3.5 4.5 10 5.5 17.5'],
    ['courage', 'M19 4L8 18L14.5 18L12 28'],
    ['luck', 'M16 15C11 11 11 5 16 3.5'],
  ]

  for (const [name, path] of ICONS) {
    it(`${name} menggambar path pena yang dekoratif`, () => {
      const markup = render(<DoodleIcon name={name} className="h-5 w-5" />)
      expect(markup.startsWith('<svg')).toBe(true)
      expect(markup).toContain('aria-hidden="true"')
      expect(markup).toContain('stroke="currentColor"')
      expect(markup).toContain(path)
      expect(markup).toContain('h-5 w-5')
      expect(markup).not.toContain('NaN')
    })
  }
})

describe('goresan pena (Phase 13)', () => {
  const DRAW_CASES: [name: string, build: () => ReactElement, path: string][] = [
    ['DoodleSpark', () => <DoodleSpark />, 'M2 15Q14 13 35 15M71 14L103 12'],
    ['DoodleEnvelope', () => <DoodleEnvelope />, 'M5 9Q19 7 46 9'],
    ['DoodleSeal', () => <DoodleSeal />, 'M51 5C21 2 4 28 6 53'],
  ]

  for (const [name, build, path] of DRAW_CASES) {
    it(`${name} menandai path luar sebagai doodle-line dengan pathLength 1`, () => {
      const markup = render(build())
      expect(markup).toContain('class="doodle-line"')
      expect(markup).toMatch(/pathLength="1"|pathlength="1"/)
      expect(markup).toContain(path)
    })
  }

  it('DoodleFrame dan DoodleUnderline tidak memakai dash karena non-scaling-stroke', () => {
    expect(render(<DoodleFrame />)).not.toContain('doodle-line')
    expect(render(<DoodleUnderline />)).not.toContain('doodle-line')
  })
})

describe('primitif doodle lanjutan (Phase 15)', () => {
  it('DoodleHighlight menyorot frasa dengan blok amber dan teks ink', () => {
    const markup = render(<DoodleHighlight>hari itu</DoodleHighlight>)
    expect(markup.startsWith('<span')).toBe(true)
    expect(markup).toContain('doodle-highlight')
    expect(markup).toContain('text-ink')
    expect(markup).toContain('clip-path')
    expect(markup).toContain('hari itu')
  })

  it('DoodlePostmark menggambar cap pos dengan teks tanggal netral', () => {
    const markup = render(<DoodlePostmark />)
    expect(markup.startsWith('<svg')).toBe(true)
    expect(markup).toContain('KARTU ULANG TAHUN')
    expect(markup).toContain('31 · 12 · 2026')
    expect(markup).toContain('00.00')
    expect(markup).toContain('WIB')
    expect(markup).toContain('textPath')
    expect(markup).toContain('aria-hidden="true"')
    expect(markup).not.toContain('JAKARTA')
  })

  it('DoodlePostlines menggambar tiga gelombang', () => {
    const markup = render(<DoodlePostlines />)
    expect(markup.startsWith('<svg')).toBe(true)
    expect(markup).toContain('M2 8q10 -7 20 0t20 0t20 0t20 0')
    expect(markup).toContain('aria-hidden="true"')
  })

  it('DoodleHatch memakai pattern diagonal untuk tone amber dan ivory', () => {
    const amber = render(<DoodleHatch />)
    expect(amber).toContain('<pattern')
    expect(amber).toContain('rotate(34)')
    expect(amber).toContain('var(--color-amber)')
    expect(amber).not.toContain('NaN')
    expect(render(<DoodleHatch tone="ivory" />)).toContain('var(--color-ivory)')
  })

  it('DoodleNumber menampilkan nomor tulisan tangan tersembunyi dari pembaca layar', () => {
    const markup = render(<DoodleNumber value="04" />)
    expect(markup.startsWith('<span')).toBe(true)
    expect(markup).toContain('aria-hidden="true"')
    expect(markup).toContain('font-hand')
    expect(markup).toContain('>04<')
    expect(markup).toContain('M51 5C21 2 4 28 6 53')
  })
})

describe('DoodleTape varian', () => {
  it('default tetap selotip amber tanpa pattern', () => {
    const markup = render(<DoodleTape />)
    expect(markup).toContain('fill="currentColor"')
    expect(markup).toContain('M10 7L90 6M16 21L90 19')
    expect(markup).not.toContain('<pattern')
  })

  it('muted-dots memakai pola titik muted dan ivory', () => {
    const markup = render(<DoodleTape variant="muted-dots" />)
    expect(markup).toContain('<pattern')
    expect(markup).toContain('var(--color-muted)')
    expect(markup).toContain('<circle')
  })

  it('ivory-line memakai garis putus-putus', () => {
    const markup = render(<DoodleTape variant="ivory-line" />)
    expect(markup).toContain('fill="var(--color-ivory)"')
    expect(markup).toContain('stroke-dasharray="5 4"')
  })
})

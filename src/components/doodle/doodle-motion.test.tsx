/**
 * @file      src/components/doodle/doodle-motion.test.tsx
 * @for       Menguji penanda gerak pada komponen doodle primitif (Phase 16).
 * @uses      Vitest, react-dom/server, komponen di src/components/doodle/
 * @reason    Kelas penanda gerak dipakai CSS, jadi nama dan atributnya harus terkunci tes.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-19
 */
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { DoodleHighlight } from './DoodleHighlight'
import { DoodleIcon } from './DoodleIcon'
import { DoodleNumber } from './DoodleNumber'
import { DoodleSpark } from './DoodleSpark'
import { DoodleStar } from './DoodleStar'
import { DoodleTape } from './DoodleTape'

const render = (element: ReactElement) => renderToStaticMarkup(element)

describe('gerak lanjutan doodle (Phase 16)', () => {
  it('DoodleStar menandai inti bintang untuk kelap-kelip', () => {
    expect(render(<DoodleStar />)).toContain('class="star-core"')
  })

  it('DoodleSpark membungkus inti bintang dalam spark-core', () => {
    const markup = render(<DoodleSpark />)
    expect(markup).toContain('<g class="spark-core">')
    expect(markup).toContain('doodle-line')
    expect(markup).toMatch(/pathLength="1"|pathlength="1"/)
  })

  it('DoodleIcon membawa nama ikon untuk reaksi hover', () => {
    for (const name of ['calm', 'courage', 'luck'] as const) {
      const markup = render(<DoodleIcon name={name} />)
      expect(markup).toContain('doodle-icon')
      expect(markup).toContain(`data-icon="${name}"`)
    }
  })

  it('DoodleNumber menggores lingkarannya lewat reveal draw', () => {
    const markup = render(<DoodleNumber value="04" />)
    expect(markup).toContain('reveal draw')
    expect(markup).toContain('class="doodle-line"')
    expect(markup).toMatch(/pathLength="1"|pathlength="1"/)
  })

  it('DoodleTape memakai tape-settle saat menempel', () => {
    expect(render(<DoodleTape />)).toContain('tape-settle')
  })

  it('DoodleHighlight memakai kelas sapuan stabilo tanpa bg-amber', () => {
    const markup = render(<DoodleHighlight>hari itu</DoodleHighlight>)
    expect(markup).toContain('doodle-highlight')
    expect(markup).not.toContain('bg-amber')
  })
})

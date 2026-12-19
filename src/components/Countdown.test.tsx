/**
 * @file      src/components/Countdown.test.tsx
 * @for       Menguji tampilan hitung mundur dan denyut angka yang berubah.
 * @uses      Vitest, react-dom/server, ./Countdown
 * @reason    Angka memakai dua digit, label waktu terbaca, dan kelas tick hanya menandai angka.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-19
 */
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Countdown } from './Countdown'

type Value = { days: number; hours: number; minutes: number; seconds: number }

const CASES: [label: string, value: Value, digits: string[]][] = [
  ['semua nol', { days: 0, hours: 0, minutes: 0, seconds: 0 }, ['00', '00', '00', '00']],
  ['sisa satu hari', { days: 1, hours: 2, minutes: 3, seconds: 4 }, ['01', '02', '03', '04']],
  ['nilai ekstrem 99', { days: 99, hours: 99, minutes: 99, seconds: 99 }, ['99', '99', '99', '99']],
]

for (const [label, value, digits] of CASES) {
  describe(`Countdown ${label}`, () => {
    const markup = renderToStaticMarkup(<Countdown value={{ ...value, totalMs: 0 }} />)

    it('memakai role timer tanpa live region berisik', () => {
      expect(markup).toContain('role="timer"')
      expect(markup).toContain('aria-live="off"')
    })

    it('memberi label lengkap untuk pembaca layar', () => {
      const aria = `Menghitung mundur ke 31 Desember 2026: ${value.days} hari, ${value.hours} jam, ${value.minutes} menit, ${value.seconds} detik.`
      expect(markup).toContain(`aria-label="${aria}"`)
    })

    it('menampilkan empat angka dua digit tanpa denyut pada render pertama', () => {
      expect(markup).not.toContain('countdown-tick')
      expect(markup.match(/tabular-nums/g)?.length).toBe(4)
      for (const digit of digits) expect(markup).toContain(`>${digit}<`)
      for (const unit of ['hari', 'jam', 'menit', 'detik']) expect(markup).toContain(`>${unit}<`)
    })
  })
}

describe('Countdown tanpa NaN', () => {
  it('nilai di atas dua digit tetap tidak menghasilkan NaN', () => {
    const markup = renderToStaticMarkup(
      <Countdown value={{ days: 999, hours: 0, minutes: 59, seconds: 59, totalMs: 0 }} />,
    )
    expect(markup).not.toContain('NaN')
  })
})

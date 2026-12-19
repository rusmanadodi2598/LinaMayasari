/**
 * @file      src/components/EnvelopeFlap.tsx
 * @for       Menampilkan amplop kecil yang bibirnya terbuka sebelum kertas surat naik.
 * @uses      React, Motion, src/lib/letter.ts
 * @reason    Membuka surat terasa seperti membuka amplop sungguhan.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-19
 */
import { m } from 'motion/react'
import { useEffect, useState } from 'react'

export type EnvelopeFlapProps = {
  open: 'open' | 'closed'
  reduced: boolean
}

export function EnvelopeFlap({ open, reduced }: EnvelopeFlapProps) {
  // Surat baru tampil dari display:none saat dibuka; transisi CSS hanya
  // berjalan bila kelas --open ditambahkan setelah bingkai pertama tergambar.
  const [flapOpen, setFlapOpen] = useState(open === 'open')

  useEffect(() => {
    if (open !== 'open') {
      setFlapOpen(false)
      return
    }
    let second = 0
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setFlapOpen(true))
    })
    return () => {
      cancelAnimationFrame(first)
      cancelAnimationFrame(second)
    }
  }, [open])

  const wrap = {
    closed: { opacity: 1, transition: { duration: reduced ? 0 : 0.12 } },
    open: {
      opacity: 0,
      transition: { duration: reduced ? 0 : 0.22, delay: reduced ? 0 : 0.34 },
    },
  }

  return (
    <m.div
      initial={false}
      animate={open}
      variants={wrap}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-1/2 z-20 w-[118px] -translate-x-1/2 -translate-y-[56%] text-ivory sm:w-[140px]"
    >
      <svg
        viewBox="0 0 140 110"
        className="h-auto w-full"
        aria-hidden="true"
        focusable="false"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 30Q70 26 128 30L130 92Q70 97 10 92Z" fill="var(--color-ink-2)" />
        <g className={`envelope-flap ${flapOpen ? 'envelope-flap--open' : ''}`}>
          <path d="M12 30Q70 27 128 30L73 62Q70 65 67 62Z" fill="var(--color-ink-2)" />
        </g>
        <path
          d="M70 46Q60 37 66 35Q69 34 70 38Q76 32 78 38Q79 43 70 46Z"
          fill="var(--color-amber)"
          stroke="none"
        />
      </svg>
    </m.div>
  )
}

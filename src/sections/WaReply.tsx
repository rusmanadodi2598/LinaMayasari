/**
 * @file      src/sections/WaReply.tsx
 * @for       Menutup kartu dengan tautan membalas lewat WhatsApp.
 * @uses      React, src/components/SceneSeam.tsx, src/content/card.ts, src/lib/wa.ts
 * @reason    Membuka satu jalur komunikasi dua arah dari penerima ke pengirim.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     section
 * @stability experimental
 * @since     2026-12-08
 */
import { SceneSeam } from '../components/SceneSeam'
import { card } from '../content/card'
import { toWhatsAppUrl } from '../lib/wa'

type Props = {
  isOpen: boolean
}

export function WaReply({ isOpen }: Props) {
  const href = toWhatsAppUrl(card.reply.whatsappNumber, card.reply.prefilledText)

  return (
    <section
      id="balas"
      hidden={!isOpen}
      aria-labelledby="balas-title"
      className="relative bg-ink px-6 pb-24 pt-8 text-center sm:px-10 sm:pb-32"
    >
      <SceneSeam edge="top" tone="warm" />
      <div className="relative mx-auto max-w-xl border-t border-ivory/10 pt-12">
        <h2 id="balas-title" className="font-display text-2xl text-ivory sm:text-3xl">
          Balas ke Dodi
        </h2>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-11 items-center justify-center border border-ivory/40 px-6 py-3 text-sm text-ivory transition-[color,border-color] hover:border-amber hover:text-amber"
        >
          {card.reply.label}
        </a>
        <p className="mt-3 text-xs text-muted">{card.reply.note}</p>
      </div>
    </section>
  )
}

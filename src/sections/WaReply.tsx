/**
 * @file      src/sections/WaReply.tsx
 * @for       Menutup kartu dengan balasan personal dan tombol bagikan.
 * @uses      React, src/components/SceneSeam.tsx, src/content/card.ts, src/lib/{wa,share,persist}.ts
 * @reason    Membuka jalur dua arah (penerima ke pengirim) dan membagikan kartu.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     section
 * @stability experimental
 * @since     2026-12-08
 */
import { type ChangeEvent, useState } from 'react'
import { SceneSeam } from '../components/SceneSeam'
import { card } from '../content/card'
import { loadBalasDraft, saveBalasDraft } from '../lib/persist'
import { cleanShareUrl, resolveShareMode } from '../lib/share'
import { composeReply, toWhatsAppUrl } from '../lib/wa'

type Props = {
  isOpen: boolean
}

type Feedback = 'idle' | 'copied' | 'manual'

function isAbort(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError'
}

export function WaReply({ isOpen }: Props) {
  const { reply } = card
  const [draft, setDraft] = useState(() => loadBalasDraft())
  const [feedback, setFeedback] = useState<Feedback>('idle')
  const [manualUrl, setManualUrl] = useState('')

  const maxLen = reply.prefilledText.length + reply.draft.maxLength
  const finalText = composeReply(reply.prefilledText, draft, maxLen)
  const href = toWhatsAppUrl(reply.whatsappNumber, finalText)

  function onChange(event: ChangeEvent<HTMLTextAreaElement>): void {
    const value = event.target.value.slice(0, reply.draft.maxLength)
    setDraft(value)
    saveBalasDraft(value)
  }

  function showManual(url: string): void {
    setManualUrl(url)
    setFeedback('manual')
  }

  async function onShare(): Promise<void> {
    const url = cleanShareUrl(window.location.href)
    const mode = resolveShareMode({
      canShare: typeof navigator.share === 'function',
      canCopy: typeof navigator.clipboard?.writeText === 'function',
    })

    if (mode === 'share') {
      try {
        await navigator.share({ text: reply.share.shareText, url })
        return
      } catch (error) {
        if (isAbort(error)) return
        showManual(url)
        return
      }
    }

    if (mode === 'clipboard') {
      try {
        await navigator.clipboard.writeText(url)
        setFeedback('copied')
        return
      } catch {
        showManual(url)
        return
      }
    }

    showManual(url)
  }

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

        <div className="mt-8 text-left">
          <label htmlFor="balas-draft" className="block text-sm text-ivory">
            {reply.draft.label}
          </label>
          <p id="balas-draft-hint" className="mt-1 text-xs text-muted">
            {reply.draft.hint}
          </p>
          <textarea
            id="balas-draft"
            value={draft}
            onChange={onChange}
            maxLength={reply.draft.maxLength}
            rows={3}
            placeholder={reply.draft.placeholder}
            aria-describedby="balas-draft-hint"
            className="mt-3 w-full resize-y border border-ivory/25 bg-transparent px-3 py-3 text-sm text-ivory placeholder:text-muted/70 focus:border-amber focus:outline-none"
          />
          <p className="mt-1 text-right text-xs text-muted" aria-hidden="true">
            {draft.length}/{reply.draft.maxLength}
          </p>
        </div>

        <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center border border-ivory/40 px-6 py-3 text-sm text-ivory transition-[color,border-color] hover:border-amber hover:text-amber focus-visible:border-amber focus-visible:text-amber"
          >
            {reply.label}
          </a>
          <button
            type="button"
            onClick={onShare}
            className="inline-flex min-h-11 items-center justify-center border border-ivory/25 px-6 py-3 text-sm text-muted transition-[color,border-color] hover:border-amber hover:text-amber focus-visible:border-amber focus-visible:text-amber"
          >
            {reply.share.label}
          </button>
        </div>

        <p className="mt-3 text-xs text-muted">{reply.note}</p>

        <div aria-live="polite" className="mt-4 text-sm text-amber">
          {feedback === 'copied' ? <p>{reply.share.copied}</p> : null}
          {feedback === 'manual' ? (
            <div className="mx-auto max-w-sm text-left">
              <p>
                {reply.share.failed} {reply.share.manualHint}
              </p>
              <input
                readOnly
                value={manualUrl}
                aria-label={reply.share.manualHint}
                onFocus={(event) => event.currentTarget.select()}
                className="mt-2 w-full border border-ivory/25 bg-transparent px-3 py-2 text-center text-xs text-ivory"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}

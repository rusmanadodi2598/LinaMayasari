/**
 * @file      src/sections/WaReply.tsx
 * @for       Menutup kartu dengan balasan personal bergaya doodle dan tombol bagikan.
 * @uses      React, src/components/SceneSeam.tsx, src/components/doodle/*, src/content/card.ts, src/lib/{wa,share,persist}.ts
 * @reason    Membuka jalur dua arah (penerima ke pengirim) dan membagikan kartu.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     section
 * @stability experimental
 * @since     2026-12-08
 */
import { type ChangeEvent, useState } from 'react'
import { DoodleArrow } from '../components/doodle/DoodleArrow'
import { DoodleEnvelope } from '../components/doodle/DoodleEnvelope'
import { DoodleFrame } from '../components/doodle/DoodleFrame'
import { DoodleNumber } from '../components/doodle/DoodleNumber'
import { DoodleSpark } from '../components/doodle/DoodleSpark'
import { DoodleStar } from '../components/doodle/DoodleStar'
import { DoodleTape } from '../components/doodle/DoodleTape'
import { DoodleUnderline } from '../components/doodle/DoodleUnderline'
import { DOODLE_PRIMARY_BUTTON } from '../components/doodle/doodleButton'
import { SceneSeam } from '../components/SceneSeam'
import { card } from '../content/card'
import { loadBalasDraft, saveBalasDraft } from '../lib/persist'
import { revealDelay } from '../lib/reveal'
import { cleanShareUrl, resolveShareMode } from '../lib/share'
import { composeReply, toWhatsAppUrl } from '../lib/wa'

type Props = {
  isOpen: boolean
}

type Feedback = 'idle' | 'copied' | 'manual'

function isAbort(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError'
}

const SECONDARY_BUTTON =
  'inline-flex min-h-[53px] cursor-pointer items-center justify-center rounded-[12px_14px_13px_10px/13px_10px_14px_12px] border border-ivory/45 px-6 py-3 text-[15px] font-medium text-ivory transition-[color,border-color,box-shadow] hover:border-amber hover:text-amber hover:shadow-[inset_0_0_0_1px_currentColor] active:translate-y-px active:border-amber active:text-amber'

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
      className="relative bg-ink px-4 pb-20 text-center sm:px-10 sm:pb-28"
    >
      <SceneSeam edge="top" tone="warm" />
      <div className="relative mx-auto w-full max-w-2xl pt-8 sm:pt-12">
        <DoodleFrame className="reveal absolute inset-0 h-full w-full text-ivory/20" />
        <div className="relative flex flex-col items-center px-5 py-10 text-center sm:px-10 sm:py-12">
          <span className="envelope-live inline-flex">
            <DoodleEnvelope className="reveal draw w-16 text-ivory sm:w-[72px]" />
          </span>

          <div className="mt-5 flex items-center gap-2.5">
            <span className="hidden min-[480px]:inline-flex">
              <DoodleNumber value="06" />
            </span>
            <DoodleStar
              filled
              className="reveal [--reveal-delay:160ms] hidden w-4 text-amber sm:block"
            />
            <div className="reveal flex w-fit flex-col items-center" style={revealDelay(80)}>
              <h2
                id="balas-title"
                className="font-display text-[clamp(1.9rem,4vw,3rem)] leading-[1.15] tracking-[-0.04em] text-ivory"
              >
                Balas ke <em className="text-amber">Dodi</em>
              </h2>
              <DoodleUnderline className="reveal wipe [--reveal-delay:200ms] -mt-1 block h-3 w-full text-amber/80" />
            </div>
            <DoodleStar className="reveal [--reveal-delay:240ms] hidden w-3.5 text-ivory/70 sm:block" />
          </div>

          <div className="reveal mt-8 w-full text-left" style={revealDelay(140)}>
            <div className="relative rounded-[14px_16px_13px_15px/15px_13px_16px_14px] border-2 border-ivory/40 bg-ink-2 px-4 pt-4 pb-2.5 sm:px-5 sm:pt-5">
              <DoodleTape className="absolute -top-3 left-7 z-10 w-12 -rotate-[5deg] text-amber" />
              <label htmlFor="balas-draft" className="block text-sm font-medium text-ivory">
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
                rows={4}
                placeholder={reply.draft.placeholder}
                aria-describedby="balas-draft-hint"
                className="mt-3 block w-full resize-y rounded-[8px_10px_9px_11px/10px_9px_11px_8px] border border-ivory/40 bg-ink px-3 py-2.5 text-base leading-relaxed text-ivory placeholder:text-muted/70 focus:border-amber"
              />
              <p className="mt-1.5 text-right text-xs text-muted" aria-hidden="true">
                {draft.length}/{reply.draft.maxLength}
              </p>
            </div>
          </div>

          <div
            className="reveal mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center sm:justify-center"
            style={revealDelay(200)}
          >
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${DOODLE_PRIMARY_BUTTON} group text-center`}
            >
              {reply.label}
              <DoodleArrow className="w-7 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <button type="button" onClick={onShare} className={SECONDARY_BUTTON}>
              {reply.share.label}
            </button>
          </div>

          <p className="mt-4 text-[13px] text-muted">{reply.note}</p>

          <div aria-live="polite" className="mt-4 w-full text-sm text-amber">
            {feedback === 'copied' ? <p className="rise-in">{reply.share.copied}</p> : null}
            {feedback === 'manual' ? (
              <div className="rise-in mx-auto max-w-sm text-left">
                <p>
                  {reply.share.failed} {reply.share.manualHint}
                </p>
                <input
                  readOnly
                  value={manualUrl}
                  aria-label={reply.share.manualHint}
                  onFocus={(event) => event.currentTarget.select()}
                  className="mt-2 min-h-11 w-full rounded-[8px_10px_9px_11px/10px_9px_11px_8px] border border-ivory/40 bg-ink-2 px-3 py-2 text-center text-base text-ivory"
                />
              </div>
            ) : null}
          </div>

          <DoodleSpark className="reveal draw mt-10 w-[72px] text-amber" />
        </div>
      </div>
    </section>
  )
}

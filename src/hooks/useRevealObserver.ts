/**
 * @file      src/hooks/useRevealObserver.ts
 * @for       Menandai elemen .reveal yang masuk viewport agar animasinya jalan sekali.
 * @uses      React, IntersectionObserver, MutationObserver
 * @reason    Garis pena digambar ulang saat bloknya benar-benar terlihat, termasuk node yang baru dipasang.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     hook
 * @stability experimental
 * @since     2026-12-19
 */
import { useEffect } from 'react'

const SELECTOR = '.reveal'
/** Atribut penanda, bukan kelas: React bisa menulis ulang className kartu yang dinamis. */
const REVEALED = 'data-revealed'

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function revealAll(root: ParentNode): void {
  if (root instanceof Element && root.matches(SELECTOR)) root.setAttribute(REVEALED, '')
  const nodes = root.querySelectorAll?.<HTMLElement>(SELECTOR) ?? []
  for (const node of nodes) node.setAttribute(REVEALED, '')
}

export function useRevealObserver(): void {
  useEffect(() => {
    const reduced = prefersReducedMotion() || typeof IntersectionObserver === 'undefined'

    if (reduced) {
      revealAll(document)
      const mutation = new MutationObserver((records) => {
        for (const record of records) {
          for (const node of record.addedNodes) {
            if (node instanceof Element) revealAll(node)
          }
        }
      })
      mutation.observe(document.body, { childList: true, subtree: true })
      return () => mutation.disconnect()
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.setAttribute(REVEALED, '')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )

    const observeAll = (root: ParentNode): void => {
      if (root instanceof Element && root.matches(SELECTOR)) observer.observe(root)
      const nodes = root.querySelectorAll?.<HTMLElement>(SELECTOR) ?? []
      for (const node of nodes) observer.observe(node)
    }

    observeAll(document)

    const mutation = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node instanceof Element) observeAll(node)
        }
      }
    })
    mutation.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutation.disconnect()
    }
  }, [])
}

/**
 * @file      src/lib/share.ts
 * @for       Menentukan mode berbagi dan merapikan tautan yang dibagikan.
 * @uses      TypeScript
 * @reason    Share, clipboard, dan fallback manual harus dipilih tanpa React.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     lib
 * @stability experimental
 * @since     2026-12-17
 */

export type ShareMode = 'share' | 'clipboard' | 'manual'

export type ShareEnv = {
  canShare: boolean
  canCopy: boolean
}

/**
 * Memilih cara berbagi: Web Share dulu, lalu clipboard, lalu manual.
 */
export function resolveShareMode(env: ShareEnv): ShareMode {
  if (env.canShare) return 'share'
  if (env.canCopy) return 'clipboard'
  return 'manual'
}

/**
 * Merapikan tautan untuk dibagikan: buang query (?preview) dan hash.
 * Input yang tidak valid dikembalikan apa adanya.
 */
export function cleanShareUrl(href: string): string {
  try {
    const url = new URL(href)
    url.search = ''
    url.hash = ''
    return url.toString()
  } catch {
    return href
  }
}

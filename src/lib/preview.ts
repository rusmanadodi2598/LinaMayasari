/**
 * @file      src/lib/preview.ts
 * @for       Menentukan apakah halaman tampil dalam state hari H untuk review.
 * @uses      URLSearchParams
 * @reason    Review state hari H tanpa mengubah jam sistem atau tanggal rilis.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     lib
 * @stability experimental
 * @since     2026-12-06
 */
export function isPreviewMode(search: string, isDev: boolean): boolean {
  const value = new URLSearchParams(search).get('preview')

  if (value === '1') return true
  if (value === '0') return false
  return isDev
}

export function isUnlockPreview(search: string, isDev: boolean): boolean {
  if (!isDev) return false
  return new URLSearchParams(search).get('unlock') === '1'
}

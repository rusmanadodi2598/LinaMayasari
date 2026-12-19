/**
 * @file      src/components/LetterFrame.tsx
 * @for       Menggambar bingkai doodle mengelilingi panel surat.
 * @uses      React
 * @reason    Panel surat terasa ditulis tangan tanpa membingkai paragraf.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-19
 */
export function LetterFrame({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`pointer-events-none ${className ?? ''}`}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        vectorEffect="non-scaling-stroke"
        d="M6 10C30 4 70 4 94 7C98 35 98 68 95 93C70 97 30 97 6 93C2 70 2 35 5 9Q5 4 12 5"
      />
      <path
        vectorEffect="non-scaling-stroke"
        d="M9 13Q50 9 91 11M92 89Q50 93 9 90"
        strokeWidth={1.5}
      />
    </svg>
  )
}

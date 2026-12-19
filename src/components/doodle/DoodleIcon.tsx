/**
 * @file      src/components/doodle/DoodleIcon.tsx
 * @for       Menggambar ikon doodle kecil untuk pilihan Kabar.
 * @uses      React
 * @reason    Tiga gambar pena: bulan sabit, kilat, dan semanggi empat daun.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-19
 */
export type DoodleIconName = 'calm' | 'courage' | 'luck'

type Props = {
  name: DoodleIconName
  className?: string
}

export function DoodleIcon({ name, className }: Props) {
  return (
    <svg
      viewBox="0 0 32 32"
      data-icon={name}
      className={`doodle-icon pointer-events-none ${className ?? ''}`}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === 'calm' ? (
        <>
          <path d="M20 4.5C11.5 3.5 4.5 10 5.5 17.5C6.5 25 15.5 28.5 22 25.5C25 24 27 21.5 28 18.5C21.5 21.5 15 17 15 10.5C15 7.5 17 5.5 20 4.5Z" />
          <path
            strokeWidth={1.6}
            d="M24.5 6.5L25.7 10L29 10.8L25.7 11.6L24.5 15L23.3 11.6L20 10.8L23.3 10Z"
          />
        </>
      ) : null}
      {name === 'courage' ? (
        <>
          <path d="M19 4L8 18L14.5 18L12 28L24 14L17 14L19 4Z" />
          <path strokeWidth={1.6} d="M24 5L27 2.5M25 10.5L29 11.5M6.5 25.5L9.5 27" />
        </>
      ) : null}
      {name === 'luck' ? (
        <>
          <path d="M16 15C11 11 11 5 16 3.5C21 5 21 11 16 15Z" />
          <path d="M16 15C11 11 11 5 16 3.5C21 5 21 11 16 15Z" transform="rotate(90 16 16)" />
          <path d="M16 15C11 11 11 5 16 3.5C21 5 21 11 16 15Z" transform="rotate(180 16 16)" />
          <path d="M16 15C11 11 11 5 16 3.5C21 5 21 11 16 15Z" transform="rotate(270 16 16)" />
          <path d="M16 17C16 22 15 26 18 29" />
          <path d="M17.6 23.5C20 22.4 22.2 22.8 23.2 24.8C20.8 26 18.6 25.5 17.6 23.5Z" />
        </>
      ) : null}
    </svg>
  )
}

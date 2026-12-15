/**
 * @file      src/components/ErrorBoundary.tsx
 * @for       Menangkap error render dan menampilkan fallback yang bisa dibaca.
 * @uses      React
 * @reason    Mencegah layar putih total jika satu scene gagal render.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     component
 * @stability experimental
 * @since     2026-12-06
 */
import { Component, type ErrorInfo, type ReactNode } from 'react'

type Props = {
  children: ReactNode
}

type State = {
  hasError: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Render error:', error, info.componentStack)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-svh items-center justify-center px-6">
          <p className="max-w-sm text-center text-sm leading-relaxed text-muted">
            Kartu ini gagal dimuat. Coba muat ulang halaman.
          </p>
        </main>
      )
    }

    return this.props.children
  }
}

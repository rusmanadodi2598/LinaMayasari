/**
 * @file      src/main.tsx
 * @for       Memasang React app dan memuat aset global.
 * @uses      React, ReactDOM, LazyMotion, MotionConfig, @fontsource-variable, src/index.css, ErrorBoundary
 * @reason    Satu entry point untuk bundle client.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     app
 * @stability stable
 * @since     2026-12-06
 */
import '@fontsource-variable/fraunces'
import '@fontsource-variable/fraunces/wght-italic.css'
import '@fontsource-variable/caveat'
import '@fontsource-variable/instrument-sans'
import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { ErrorBoundary } from './components/ErrorBoundary.tsx'
import './index.css'
import './styles/motion.css'
import './styles/motion-advanced.css'
import './styles/motion-hero.css'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element #root not found')
}

createRoot(rootElement).render(
  <StrictMode>
    <ErrorBoundary>
      <LazyMotion features={domAnimation}>
        <MotionConfig reducedMotion="user">
          <App />
        </MotionConfig>
      </LazyMotion>
    </ErrorBoundary>
  </StrictMode>,
)

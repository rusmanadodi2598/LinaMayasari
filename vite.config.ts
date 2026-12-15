/**
 * @file      vite.config.ts
 * @for       Konfigurasi build dan dev server untuk kartu ulang tahun.
 * @uses      @vitejs/plugin-react, @tailwindcss/vite
 * @reason    Menyambungkan React dan Tailwind ke pipeline Vite.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     config
 * @stability stable
 * @since     2026-12-06
 */

import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})

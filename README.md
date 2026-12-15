# Kartu 31 Desember

Kartu ulang tahun personal untuk Lina Mayasari, 31 Desember 2026. Satu halaman statis dengan countdown, surat, foto kenangan, dan satu lilin yang bisa ditiup, dengan musik yang mengikuti beat.

![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C9?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-15-635BFF?style=flat-square)
![canvas-confetti](https://img.shields.io/badge/canvas--confetti-1.9-F59E0B?style=flat-square)
![Biome](https://img.shields.io/badge/Biome-lint-00C5A1?style=flat-square)
![Hosting](https://img.shields.io/badge/Hosting-Static-64748B?style=flat-square)
![Last Commit](https://img.shields.io/github/last-commit/rusmanadodi2598/LinaMayasari?style=flat-square)

## Stack

- Vite 8 + React 19 + TypeScript 7
- Tailwind CSS 4
- Motion
- canvas-confetti
- @fontsource-variable (Fraunces dan Instrument Sans)
- Biome untuk lint dan format
- Static hosting, tanpa backend

## Menjalankan

```bash
npm install
npm run dev
```

Dev server menampilkan state hari H secara default supaya hasil bisa direview. Untuk melihat state waktu asli (countdown dan surat terkunci), buka `?preview=0`. Untuk memutar ulang sequence kedatangan dari countdown nol, buka `?unlock=1` di dev. Build produksi tetap memakai countdown sampai 31 Desember 2026; `?preview=1` di produksi hanya untuk review, dan `?unlock=1` diabaikan.

Build produksi:

```bash
npm run build
npm run preview
```

## Status

Phase 1 sampai Phase 5 selesai secara lokal. Phase 5A (kedatangan, meteor, replay dev), 5B (segel pecah, kertas terangkat, tutup lebih singkat), dan 5C (transisi gradient antar-scene, tepi kertas) selesai. Phase 6 QA di Chrome lulus 22/22 terhadap build produksi: tiga state waktu, click-through semua kontrol, keyboard, reduced motion, tanpa overflow 320 sampai 1440, proxy zoom 200%, tanpa request eksternal, tanpa error console. Build, lint, 66 unit test lulus. Phase 7 (autoplay musik pada gesture pertama dan api berdenyut mengikuti beat) dikerjakan; verifikasi browser langsung masih pending. Uji Safari, Firefox, iOS Safari, Chrome Android, dan deploy eksternal masih pending.

## Dokumen

- `DESIGN.md`: arah visual, palette, tipografi, dials.
- `PRD.md`: scope, state, kebutuhan konten, acceptance criteria.
- `PHASES.md`: fase kerja dan acceptance per fase.
- `AGENTS.md`: aturan wajib untuk agent dan kontributor kode.

## Konten

Teks personal dan foto diisi di `src/content/card.ts`. Surat, penutup, 5 foto, 5 caption, dan musik sudah terisi. File WebP di `public/assets` yang dipakai halaman; JPEG asli disimpan sebagai sumber. Musik ada di `public/music` dan mulai otomatis pada interaksi pertama (klik, ketuk, atau tombol keyboard); tombol Putar / Jeda tetap tersedia. Saat musik berputar, api lilin berdenyut halus mengikuti beat lewat Web Audio API, dan dimatikan saat `prefers-reduced-motion`.

## Deploy

Build statis bisa di-deploy ke Vercel, Netlify, atau GitHub Pages. Preview deploy belum dibuat karena menunggu akun hosting. Kode sumber: `git@github.com:rusmanadodi2598/LinaMayasari.git`.
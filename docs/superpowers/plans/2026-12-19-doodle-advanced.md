# Phase 15: Doodle Lanjutan Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menerapkan lima peningkatan doodle yang sudah disetujui lewat mockup (tulisan tangan, polaroid & selotip bervariasi, cap pos, doodle pengisi, bibir amplop terbuka) sekaligus membersihkan atribusi pengirim menjadi satu (tanda tangan surat).

**Architecture:** Primitif baru di `src/components/doodle/` (`DoodleHighlight`, `DoodlePostmark`, `DoodlePostlines`, `DoodleHatch`, `DoodleNumber`, `DoodleTape` varian). Font `Caveat` dimuat lokal di `src/main.tsx` dan diekspos sebagai `--font-hand` di `@theme`. `Hero`, `Letter`, `SenderSignature`, `PhotoFrame`, `PhotoCarousel`, `Kabar`, `Candle`, `WaReply` memakai primitif itu. Fase flap amplop menambah `EnvelopeFlap` dan konstanta `LETTER_FLAP_MS` di `src/lib/letter.ts`. Konten mendapat field opsional di `src/content/card.ts`.

**Tech Stack:** Vite 8, React 19, TypeScript 7 (strict), Tailwind CSS 4, Motion, Vitest 5, Biome.

**Spec:** `docs/superpowers/specs/2026-12-19-doodle-advanced-design.md`
**Mockup acuan:** `docs/doodle-art/mockup-advanced/index.html`, screenshot `docs/doodle-art/screenshots/advanced-*.png`

## Global Constraints

- Tanpa dependency npm baru selain font (`@fontsource-variable/caveat` atau woff2 lokal dari mockup). JS awal tetap < 150 KB gzip.
- Semua file baru/ubah di bawah 250 baris dengan header lengkap (`@since 2026-12-19` untuk file baru).
- Layer satu arah: `app -> section -> component -> hook/lib`; `component` tidak mengimpor `section`.
- Warna dari token `--color-*`; tanpa hex baru di komponen.
- Doodle baru: `aria-hidden="true"`, `focusable="false"`, `pointer-events-none`, ujung bulat. Anotasi tangan juga `aria-hidden`.
- Kontras: coretan stabilo = ink di atas amber (10,04:1); stempel tanggal = `text-ink/70` di ivory (6,63:1); arsir tidak pernah di belakang teks.
- Gerak baru masuk `@media (prefers-reduced-motion: no-preference)`. Satu loop diam per section tetap.
- Teks cerita, foto, urutan section, dan perilaku kartu (PRD) tidak berubah. Tanpa em dash di copy.
- Dokumen (`DESIGN.md`, `PRD.md`, `PHASES.md`) diperbarui di perubahan yang sama.

## Review Focus

1. **Pengirim satu kali:** hanya `SenderSignature` di surat; footer sampul hanya status tanggal; grep `card.sender` hanya di `Letter.tsx`.
2. **Tulisan tangan tidak menabrak:** label Caveat ≥ 20 px, tidak pernah untuk paragraf/caption panjang; di 320 px semua masih terbaca dan tanpa overflow.
3. **Kartu & polaroid:** rotasi polaroid tidak menambah scroll horizontal; caption panjang tetap sans; selotip tidak menutupi wajah pada foto.
4. **Cap pos:** tidak menutupi segel/judul di 320–1440; teks netral tanpa nama kota; kontras amber di ink ≥ 4,5:1.
5. **Flap:** total buka 840 ms (flap 240 + kertas 600), tutup konsisten, reduced-motion 0 ms; fokus tetap pindah ke `#surat`; tes `letter.test.ts` ikut diperbarui.
6. **Regresi:** seluruh perilaku 12F masih lulus (Kabar pilih/fokus, lilin tiup, balas, bagikan, countdown, tiga state waktu).

## Task 15A: Fondasi primitif dan font tulisan tangan

**Files:** `src/components/doodle/DoodleHighlight.tsx`, `DoodlePostmark.tsx`, `DoodlePostlines.tsx`, `DoodleHatch.tsx`, `DoodleNumber.tsx`, `DoodleTape.tsx` (varian), `src/styles/motion.css` (token shadow & keyframe pola bila perlu), `src/index.css` (`--font-hand`), `src/main.tsx` (muat font), `src/components/doodle/doodle.test.tsx`, `package.json`.

- [x] Muat `@fontsource-variable/caveat` (atau salin woff2 latin dari mockup ke `public/fonts/` bila paket tidak tersedia) dan pastikan `font-family: 'Caveat Variable'` tersedia offline.
- [x] Tambah `--font-hand` di `@theme` dan `--shadow-sticker`, `--shadow-sticker-amber` di `:root`.
- [x] `DoodleHighlight`: span amber + clip-path miring + teks ink; tes render (kelas, clip-path, teks anak, tanpa NaN).
- [x] `DoodlePostmark`: svg 170×170 dengan textPath "KARTU ULANG TAHUN", "31 · 12 · 2026", "00.00" Caveat, "WIB"; props `className`, `label?`; tes path/text; `aria-hidden`.
- [x] `DoodlePostlines`: tiga gelombang; tes.
- [x] `DoodleHatch`: patch arsir `<pattern>` diagonal, props `tone`, `className`, id `useId`; tes pattern & aria.
- [x] `DoodleNumber`: nomor dua digit Caveat dalam dua lingkaran doodle; props `value`, `className`; tes.
- [x] `DoodleTape` varian `amber-stripe` (default, tanpa perubahan visual), `muted-dots`, `ivory-line`; id pola unik `useId`; tes tiap varian (mengandung pattern/titik/garis, default tetap seperti sekarang).
- [x] `npm run lint`, `typecheck`, `test`, `build` lulus.

## Task 15B: Sampul dan surat

**Files:** `src/sections/Hero.tsx`, `src/sections/Letter.tsx`, `src/components/SenderSignature.tsx`, `src/components/SenderSignature.test.tsx`, `src/sections/Letter.test.tsx` (bila ada), `src/content/card.ts` (field `notes`), `src/content/types.ts`.

- [x] Hapus blok kanan footer `Hero` ("Dari {card.sender}"); footer hanya status kiri; `card.recipient` tetap dipakai header.
- [x] `Hero`: doodle margin (`DoodleHatch` di bawah ilustrasi; busur putus-putus kiri, bintang kecil kanan atas, busur titik di bawah tombol), semua `aria-hidden`, disembunyikan < 820 px.
- [x] `Hero`: anotasi tangan `notes.openHint` (default "buka pelan-pelan →") di kanan tombol utama, Caveat 27 px amber, `aria-hidden`; di < 480 px turun ke bawah tombol.
- [x] `Letter`: cap pos `DoodlePostmark` + `DoodlePostlines` di sudut kanan atas panel; ukuran responsive; tidak menutupi segel.
- [x] `Letter`: drop cap paragraf pertama (huruf pertama dirender terpisah, Fraunces 62 px amber, float kiri, ring doodle).
- [x] `Letter`: `DoodleHighlight` pada frasa dari `content` (field `letterHighlight` atau konstanta di content) di paragraf pertama.
- [x] `SenderSignature`: pakai `font-hand` 46 px rotate -2,5° + `DoodleUnderline` amber; tambah catatan tangan `notes.letterNote` (default "dibaca pelan-pelan ya…") di kanan tanda tangan, `aria-hidden`.
- [x] `Letter`: `DoodleHatch` di sudut kiri bawah panel.
- [x] Tes: Hero tidak lagi memuat `card.sender`; `SenderSignature` memuat font-hand; `Letter` memuat cap pos, drop cap, highlight, catatan; tes konten memvalidasi field baru.
- [x] `npm run lint`, `typecheck`, `test`, `build` lulus.

## Task 15C: Foto polaroid, selotip bervariasi, stempel tanggal

**Files:** `src/components/PhotoFrame.tsx`, `src/components/PhotoFrame.test.tsx`, `src/components/PhotoCarousel.tsx`, `src/components/PhotoCarousel.test.tsx`, `src/index.css` (jika perlu), `src/content/card.ts` (`dateLabel`).

- [x] `PhotoFrame`: figure polaroid padding `14px 14px 52px`, `box-shadow: var(--shadow-sticker)`.
- [x] Rotasi per indeks `[-2.6, 1.8, -1.1, 2.2, -1.8]` via `--tilt`; hover rotasi netral 0 + terangkat (tetap di dalam track `overflow-x: auto`).
- [x] `PhotoCarousel`: `DoodleTape` memakai `variant` berurutan `index % 3`, posisi `-top-[15px]`, rotasi selang-seling, lebar 104 × 30; menggantikan tape tunggal amber yang sekarang.
- [x] Stempel tanggal tangan (`dateLabel` dari content, `text-ink/70`, Caveat 20 px) di bawah caption; tidak tampil bila kosong.
- [x] Caption panjang tetap Instrument Sans 15 px; update tes yang menyebut kelas lama (grep test tree untuk string lama sebelum edit).
- [x] `npm run lint`, `typecheck`, `test`, `build` lulus.

## Task 15D: Kabar dan nomor section

**Files:** `src/sections/Kabar.tsx`, `src/sections/Kabar.test.tsx`, `src/sections/Candle.tsx`, `src/sections/WaReply.tsx`, `src/sections/PhotoCarousel.tsx`, `src/content/card.ts` (`questionHighlight`), `src/content/types.ts`.

- [x] `Kabar`: pecah `question` di `questionHighlight` (validasi substring) dan bungkus dengan `DoodleHighlight`.
- [x] `Kabar`: kartu pilihan `box-shadow: var(--shadow-sticker-amber)` + outline sketsa kedua via `::before` (pseudo dekoratif); `stamp-in`, `aria-pressed`, selotip, garis bawah tetap.
- [x] `DoodleNumber` di kiri judul: Surat "02", Foto "03", Kabar "04", Lilin "05", Balasan "06"; disembunyikan < 480 px.
- [x] Tes: highlight dirender sebagai `DoodleHighlight`; kelas shadow & sketsa ada; nomor section ada di tiap section.
- [x] `npm run lint`, `typecheck`, `test`, `build` lulus.

## Task 15E: Gerak bibir amplop

**Files:** `src/components/EnvelopeFlap.tsx` (baru), `src/sections/Letter.tsx`, `src/lib/letter.ts`, `src/lib/letter.test.ts`, `src/styles/motion.css`.

- [ ] `EnvelopeFlap`: svg badan + flap terpisah, isian `ink-2`, garis ivory, hati amber; `aria-hidden`; kelas untuk rotate flap (`transform-box: view-box; transform-origin: 70px 24px`).
- [ ] `src/lib/letter.ts`: `LETTER_FLAP_MS = 240`; total buka `LETTER_OPEN_MS + LETTER_FLAP_MS`; update tes durasi.
- [ ] `Letter`: render flap di atas panel; saat `open` flap berputar -105° dalam 240 ms lalu kertas naik (delay 240 ms); saat tutup kebalikannya; reduced-motion: 0 ms.
- [ ] Fokus pindah ke `#surat` dan `hidden` tetap sesuai `useLetterOpening` (tambah `LETTER_FLAP_MS` bila perlu pada penahan tutup).
- [ ] QA: rekam waktu buka (~840 ms), cek flap tidak menutupi teks setelah terbuka, reduced-motion tanpa flap.
- [ ] `npm run lint`, `typecheck`, `test`, `build` lulus.

## Task 15F: Dokumen dan QA rilis lanjutan

**Files:** `DESIGN.md`, `PRD.md`, `PHASES.md`, `docs/qa/2026-12-19-15f-doodle-advanced.md`.

- [ ] `DESIGN.md`: ganti status "Fase 15 draf" → selesai; tabel Huruf tambah baris Caveat; Interaksi dan gerak tambah flap.
- [ ] `PRD.md`: FR-4 (polaroid), FR-14 (highlight), FR-15/19 (catatan), catatan durasi buka surat.
- [ ] `PHASES.md`: Phase 15 → Selesai, checklist tuntas.
- [ ] QA rilis: lint, typecheck, test, build; browser 320–1440 (overflow 0), tiga state waktu, semua kontrol, aksesibilitas (heading, label, 44 px, fokus), reduced-motion, kontras token + stempel tanggal, font lokal tanpa permintaan eksternal.
- [ ] Tulis laporan QA + antislop Delivery Gate ke `docs/qa/2026-12-19-15f-doodle-advanced.md`.

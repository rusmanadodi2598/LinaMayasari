# PHASES: Kartu Ulang Tahun 31 Desember 2026

**Dokumen induk:** PRD.md
**Arah desain:** DESIGN.md

## Ringkasan fase

| Fase | Fokus | Hasil |
|---|---|---|
| 0 | Arah dan konten | DESIGN.md disetujui, konten asli terkumpul |
| 1 | Scaffold dan design system | Vite + React + TS berjalan, token dan font siap |
| 2 | Mesin waktu dan state | Countdown dan tiga state waktu bekerja |
| 3 | Surat dan foto | Konten personal tampil dan responsif |
| 4 | Lilin, gerak, dan polish | Momen perayaan dan aksesibilitas selesai |
| 5 | Kedatangan, surat, dan suhu halaman | Momen tiba, surat fisik, transisi antar-scene |
| 6 | QA dan rilis | Build, uji, dan deploy |

## Phase 0: Arah dan konten

**Tujuan:** mengunci arah desain dan mengumpulkan semua konten asli sebelum menulis UI final.

**Tugas**

- [ ] Review dan setujui DESIGN.md.
- [ ] Isi nama pengirim.
- [ ] Tulis pesan utama.
- [ ] Kumpulkan 3 sampai 6 foto.
- [ ] Tulis caption foto jika ada.
- [ ] Pilih musik jika ada.
- [ ] Tulis ucapan penutup.
- [ ] Siapkan file foto versi WebP atau AVIF.

**Deliverable**

- DESIGN.md final.
- Folder `content/` berisi teks dan foto asli.
- Daftar aset dengan alt text.

**Acceptance**

- Tidak ada placeholder untuk konten inti.
- Palette, tipografi, dan dials disetujui.
- Semua foto punya izin untuk dipakai.

**Dependensi:** tidak ada.

## Phase 1: Scaffold dan design system

**Tujuan:** menyiapkan proyek Vite yang bersih dan token desain yang sesuai DESIGN.md.

**Tugas**

- [x] Buat proyek Vite + React + TypeScript.
- [x] Pasang Tailwind CSS v4.
- [x] Pasang Motion dan canvas-confetti.
- [x] Pasang @fontsource untuk Fraunces dan Instrument Sans.
- [x] Definisikan token warna, spacing, radius, dan type scale.
- [x] Buat layout dasar dan meta `noindex`.
- [ ] Siapkan deploy preview.

**Deliverable**

- Proyek berjalan dengan `npm run dev`.
- Halaman kosong dengan tipografi dan warna yang benar.
- Preview deploy.

**Acceptance**

- `npm run build` berhasil.
- Tidak ada error console.
- Token sesuai DESIGN.md.
- Font tampil tanpa request ke Google Fonts.
- Layout tidak overflow di 320px.

**Status 2026-12-06:** selesai secara lokal. Build, lint, font, meta, dan viewport 320 sampai 1440 lulus. Deploy preview eksternal menunggu akun hosting.

**Dependensi:** tidak ada untuk scaffold; konten Phase 0 dibutuhkan sebelum Phase 3.

## Phase 2: Mesin waktu dan state

**Tujuan:** membuat logika tanggal yang benar dan tiga state waktu yang jelas.

**Tugas**

- [x] Buat modul tanggal dengan zona Asia/Jakarta.
- [x] Buat countdown hari, jam, menit, detik.
- [x] Buat state sebelum, hari H, dan setelah.
- [x] Buat status terkunci dan tombol buka surat.
- [x] Buat mode preview `?preview=1`, aktif default di dev dan bisa dimatikan dengan `?preview=0`.
- [x] Tulis unit test untuk batas tanggal.
- [x] Pastikan countdown tidak mengganggu screen reader.

**Deliverable**

- Countdown dan state waktu bekerja.
- Unit test lulus.
- Surat bisa dibuka pada hari H.

**Acceptance**

- Batas 2026-12-31 00:00 dan 2027-01-01 00:00 diuji.
- Tidak ada tombol mati.
- Fokus berpindah ke surat setelah dibuka.
- Reduced motion tidak merusak state.

**Status 2026-12-06:** selesai. 24 unit test lulus, tiga state waktu, preview aktif default di dev, fokus surat, dan reduced motion di 320px terverifikasi.

**Dependensi:** Phase 1.

## Phase 3: Surat dan foto

**Tujuan:** menampilkan konten personal dengan tipografi dan layout yang layak.

**Tugas**

- [x] Susun surat dari konten asli.
- [x] Buat panel surat ivory dan segel amber. Panel dasar sudah ada dari Phase 2.
- [x] Buat korsel foto bergaya sampul game dengan panah di tepi layar.
- [x] Tambahkan alt text dan caption. Alt text terisi; caption dibiarkan kosong sampai pengirim menambahkan cerita.
- [x] Optimalkan foto. Lima JPEG dikonversi ke WebP, total 139 KB.
- [x] Tambahkan kontrol musik. Jamrud - Selamat Ulang Tahun, 128 kbps, tanpa autoplay.
- [x] Uji layout dengan 3, 4, 5, dan 6 foto.

**Deliverable**

- Surat final.
- Galeri foto dengan konten asli.
- Kontrol musik jika diperlukan.

**Acceptance**

- Tidak ada placeholder tersisa.
- Foto tidak overflow dan tidak memotong wajah.
- Alt text dan caption benar.
- Musik tidak autoplay dan bisa dihentikan.
- Layout tetap baik di 320px, 768px, dan 1440px.

**Dependensi:** Phase 0 dan Phase 2.

**Status 2026-12-07:** konten inti terisi. Surat 5 paragraf, 5 foto WebP dengan alt text, kalimat penutup, dan musik sudah dipakai. Foto tampil sebagai korsel sampul game 4:5; panah berada di tepi layar dan di tengah tinggi kartu. Layout 3 sampai 6 foto diuji di 320, 375, 768, dan 1440; wajah tidak terpotong pada bingkai 4:5. Musik hanya dimuat setelah tombol putar ditekan. Caption foto terisi (5 caption singkat dari pengirim).

## Phase 4: Lilin, gerak, dan polish

**Tujuan:** menambahkan momen perayaan dan memastikan gerak punya alasan.

**Tugas**

- [x] Buat lilin dan api amber.
- [x] Buat tombol "Tiup lilin" yang bisa diakses.
- [x] Buat satu momen cahaya setelah lilin padam.
- [x] Koreografikan reveal surat dan foto.
- [x] Hormati `prefers-reduced-motion`.
- [x] Audit kontras dengan `contrast-check.py`.
- [x] Rapikan focus state.
- [x] Hapus animasi yang tidak perlu.

**Deliverable**

- Interaksi lilin.
- Motion final.
- Laporan kontras.

**Acceptance**

- Lilin bisa dipakai dengan mouse, sentuhan, dan keyboard.
- Hanya ada satu momen perayaan, tidak ada loop tanpa henti.
- Reduced motion menampilkan semua konten tanpa transform.
- Semua teks lulus WCAG AA.
- Focus indicator terlihat di semua kontrol.

**Dependensi:** Phase 3.

**Status 2026-12-07:** selesai. Lilin SVG, tombol tiup, satu burst confetti, reveal surat dan foto, reduced motion, serta keyboard sudah terverifikasi. Api memakai tiga lapis gerak: sway, flicker, dan core. Asap setelah ditiup memakai tiga untaian melengkung yang naik dan memudar. Kontras amber di ink-2 9.18:1, ivory di ink-2 14.73:1, amber di ink 10.04:1.

## Phase 5: Kedatangan, surat, dan suhu halaman

**Status:** 5A, 5B, dan 5C selesai (Phase 5 selesai). **Tujuan:** memberi momen "tiba" saat countdown berakhir, membuat surat terasa seperti kertas yang dibuka, dan menyambung perpindahan antar-scene tanpa menambah loop dekoratif.

**Ruang lingkup**

- 5A Momen kedatangan.
- 5B Surat sebagai benda.
- 5C Suhu halaman antar-scene.

Di luar lingkup: lightbox foto, tiup dengan mikrofon, dan fitur baru lain di luar paket 1 + 2 + 4.

| Sub-fase | Status |
|---|---|
| 5A Momen kedatangan | Selesai |
| 5B Surat sebagai benda | Selesai |
| 5C Suhu halaman antar-scene | Selesai |

### 5A Momen kedatangan

**Status 2026-12-07:** selesai. State `unlock` ada di `src/hooks/useUnlockMoment.ts` dan dipakai `App.tsx`. Sequence live dan arrival berjalan sekali: countdown keluar 280 ms, tanggal masuk 700 ms, stagger pesan dan tombol 120 ms, meteor 1,4 s, pulse titik amber 0,6 s. Replay dev lewat `?unlock=1` dan mulai dari countdown nol. Terverifikasi di 320 sampai 1440: tidak ada overflow, tidak ada error console, keyboard dan `aria-expanded` benar, reduced motion menampilkan semua state langsung.

**Tugas**

- [x] Tambah state `unlock` yang membedakan `live` dan `arrival`.
- [x] Deteksi transisi fase `before` ke `today` tanpa mengubah logika tanggal di `useBirthdayClock`.
- [x] Animasikan countdown keluar dengan Motion, durasi 280 sampai 320 ms.
- [x] Animasikan tanggal, pesan "Hari ini", dan tombol "Buka surat" masuk dengan stagger 100 sampai 140 ms.
- [x] Tampilkan satu meteor di hero saat `live` dan `arrival`, bukan loop.
- [x] Beri satu pulse pada titik amber di `31.12`.
- [x] Pastikan tombol dan scroll tidak tertahan selama sequence.
- [x] Hormati `prefers-reduced-motion`: semua state langsung tampil.
- [x] Sediakan cara review di dev, misalnya `?unlock=1` atau tombol replay khusus dev.

**Acceptance**

- [x] Transisi live berjalan sekali saat fase berubah.
- [x] Transisi arrival berjalan sekali saat halaman dibuka di hari H.
- [x] Tidak ada error console dan tidak ada hydration warning.
- [x] Fokus tombol dan `aria-expanded` tetap benar.
- [x] Sequence tidak mengulang tanpa aksi pengguna.

### 5B Surat sebagai benda

**Status 2026-12-07:** selesai. Segel `31.12` pecah menjadi dua bagian (atas/bawah) yang berotasi dan terpisah saat dibuka, teks segel memudar. Kertas terangkat dari atas via `clip-path` 0,6 s; `scaleY` tidak dipakai agar huruf Fraunces tidak terdistorsi. Bayangan tepi kertas muncul saat terbuka dan hilang saat ditutup. Teks badan di-reveal sekali, bukan per paragraf. Tutup 0,4 s lebih singkat. Atribut `hidden` tetap menyangga a11y; saat ditutup, panel ditahan sebentar sebelum `hidden` agar lipatan selesai (lihat `src/hooks/useLetterOpening.ts` dan `src/lib/letter.ts`). Terverifikasi: 19/19 click-through lulus di 320, 375, dan 1440; fokus pindah ke surat dan kembali ke tombol; tanpa layout shift pada tombol; reduced motion langsung tampil dan langsung tersembunyi.

**Tugas**

- [x] Pecah segel `31.12` menjadi dua bagian yang bergerak saat surat dibuka.
- [x] Animasikan kertas terbuka dari atas dengan clip-path atau scaleY, 500 sampai 650 ms.
- [x] Tambahkan bayangan tepi kertas saat terbuka dan hilangkan saat ditutup.
- [x] Reveal teks surat satu kali, bukan per paragraf.
- [x] Animasikan tutup surat lebih singkat, 300 sampai 400 ms.
- [x] Jaga `hidden`, `aria-expanded`, dan perpindahan fokus yang sudah ada.
- [x] Hormati `prefers-reduced-motion`: tanpa transform, konten langsung terlihat.

**Acceptance**

- [x] Buka dan tutup bekerja dengan mouse, keyboard, dan sentuhan.
- [x] Tidak ada layout shift yang menggeser tombol.
- [x] Tidak ada konten yang terpotong setelah animasi selesai.
- [x] Fokus kembali ke tombol saat surat ditutup.

### 5C Suhu halaman antar-scene

**Status 2026-12-07:** selesai. `SceneSeam` memberi transisi gradient 96 px di tiga batas (hero ke surat, surat ke foto, foto ke lilin) memakai palette ink/ivory/amber, statis, tanpa parallax atau loop. Panel surat dapat tepi kertas (`border-y border-amber/20`) dan bayangan halus. Kontras teks di area transisi lulus AA. Terverifikasi 320, 375, 768, 1024, dan 1440: tanpa overflow, 5 seam render, reduced motion tetap menampilkan gradient, tanpa error console.

**Tugas**

- [x] Tambahkan transisi gradient 80 sampai 120 px di batas hero ke surat, surat ke foto, dan foto ke lilin.
- [x] Beri tepi kertas dan bayangan halus pada panel surat.
- [x] Cek kontras teks di area transisi dengan `contrast-check.py`.
- [x] Tidak ada parallax atau loop warna.
- [x] Uji 320, 375, 768, 1024, dan 1440.
- [x] Pastikan reduced motion tidak mengubah konten atau warna.

**Acceptance**

- [x] Perpindahan antar-scene terasa menyambung, bukan empat blok terpisah.
- [x] Tidak ada garis warna keras atau pita gradient yang aneh.
- [x] Tidak ada horizontal overflow.
- [x] Semua teks tetap lulus WCAG AA.

**Deliverable**

- Sequence kedatangan yang bisa direview.
- Surat dengan segel dan buka/tutup.
- Transisi antar-section.
- `DESIGN.md`, `PRD.md`, dan `PHASES.md` diperbarui.

**Acceptance phase**

- [x] `npm run lint`, `npm run typecheck`, `npm run test`, dan `npm run build` lulus.
- [x] Layout 320 sampai 1440 tanpa overflow.
- [x] Reduced motion terverifikasi.
- [x] Tidak ada error console.
- [x] Delivery Gate antislop PASS.

**Dependensi:** Phase 3 dan Phase 4.

## Phase 6: QA dan rilis

**Tujuan:** membuktikan halaman bekerja, lalu merilis.

**Status 2026-12-07:** sebagian. QA di Chrome (Chromium) lulus 22/22: tiga state waktu, click-through semua kontrol, keyboard, reduced motion, tanpa overflow 320 sampai 1440, proxy zoom 200%, tanpa request eksternal, tanpa error console. Build produksi ada di `dist/`. Safari, Firefox, iOS Safari, dan Chrome Android belum diuji (browser/perangkat belum tersedia). Deploy menunggu akun hosting.

**Tugas**

- [x] Jalankan build produksi.
- [ ] Uji di Chrome, Safari, Firefox. *(Chrome lulus; Safari dan Firefox butuh browser tambahan.)*
- [ ] Uji di iOS Safari dan Chrome Android. *(Butuh perangkat.)*
- [x] Uji keyboard dari awal sampai akhir.
- [x] Uji tiga state waktu.
- [x] Uji reduced motion.
- [x] Uji 200% zoom.
- [x] Catat click-through setiap kontrol.
- [x] Jalankan Delivery Gate antislop.
- [ ] Deploy dan bagikan tautan. *(Menunggu akun hosting.)*

**Deliverable**

- Build produksi.
- Laporan Delivery Gate.
- Tautan yang bisa dibuka.

**Acceptance**

- Semua AC di PRD lulus.
- Tidak ada error console.
- Tidak ada horizontal overflow.
- Semua kontrol bekerja dan tercatat.
- Delivery Gate PASS.
- Tautan bisa dibuka di ponsel.

**Dependensi:** Phase 5.

## Phase 7: Autoplay musik dan gerak mengikuti beat

**Status 2026-12-08:** kode selesai, verifikasi browser langsung pending. Autoplay pada gesture pertama, engine audio bersama (`src/hooks/AudioProvider.tsx`), dan api berdenyut lewat CSS var `--beat` sudah terpasang. `nextBeatLevel` diuji 14 kasus dan `armAutoplay` 5 kasus; lint, typecheck, test (66), dan build lulus (JS 115.94 KB gzip). Autoplay, denyut api, dan reduced-motion belum diverifikasi di browser otomatis karena Playwright tidak terpasang. Kotak `[ ]` di bawah adalah ceklis review; progres ada di baris status ini.

### Ruang lingkup

- **7A Autoplay musik.** Musik mulai otomatis pada **interaksi pengguna pertama** (klik, ketuk, atau tombol keyboard), bukan saat halaman dimuat. Scroll tidak memicu autoplay karena event `scroll`/`wheel` bukan user-activation trigger di browser. Ini batasan teknis yang jujur: semua browser memblokir autoplay audio yang berbunyi tanpa interaksi, jadi "auto saat load" tidak diandalkan. Semua state (sebelum, hari H, arsip). Tetap dikendalikan tombol Putar / Jeda.
- **7B Gerak mengikuti beat.** Selama musik berputar, **satu aksen ambient (api lilin)** berdenyut halus mengikuti energi lagu, memakai **Web Audio API** (`AudioContext` + `MediaElementSource` + `AnalyserNode`), tanpa dependency baru.

### Keputusan yang sudah disetujui

- Autoplay pada interaksi pertama (semua state).
- Cara "mengikuti beat": live-energy `AnalyserNode` (bukan beat-map precompute, bukan pulse statis).
- Elemen yang berdenyut: **api lilin** (paling natural, sesuai "cahaya lilin").
- Intensitas: halus (scale api maks ~1,16 kali).
- **Loop terbatas** (pengecualian dari "tidak ada loop tanpa henti"): hanya aktif saat musik berputar; berhenti saat jeda; **dimatikan total saat `prefers-reduced-motion`**.
- Titik `31.12` di hero tidak ikut (menghindari bentrok dengan animasi kedatangan dan menjaga satu fokus). Di luar lingkup: glow ke semua elemen, beat-map precompute, mikrofon, dan konfeti berulang.

### Global Constraints (berlaku di semua task)

- Stack: Vite 8 / React 19 / TS strict. Dilarang `any` dan `@ts-ignore`.
- **Tidak menambah dependency npm** (Web Audio API native). JS awal tetap < 150 KB gzip.
- Setiap file source baru/ubah < 250 baris, dengan header wajib.
- Layer satu arah: `app -> section -> component -> hook/lib`. `lib` tanpa React.
- Semua gerakan baru hormati `prefers-reduced-motion`. Tidak ada `outline: none`. Fokus 3:1 (ring amber sudah ada).
- Tidak ada em dash di copy/aria-label baru. Copy menerima memakai Bahasa Indonesia.
- Logika murni di `src/lib` diuji TDD dengan tabel kasus (3 sampai 5 variasi).

### Interface (kontrak antar-task)

- `src/lib/beat.ts`
  - `export function nextBeatLevel(prev: number, rms: number): number` → nilai [0,1].
- `src/hooks/AudioProvider.tsx`
  - `export function AudioProvider({ children }: { children: React.ReactNode })`
  - `export function useAudioEngine(): AudioEngine`
  - `export type AudioEngine = { isPlaying: boolean; hasError: boolean; play(): void; pause(): void }`
  - Level beat diekspos lewat CSS variable `--beat` (0..1) di `document.documentElement` hanya selama musik berputar; consumer memakai `var(--beat, 0)`.
  - Autoplay di-arming otomatis oleh `AudioProvider`, bukan lewat method publik.
- Catatan teknis: `createMediaElementSource` hanya boleh dipanggil **sekali** per elemen audio (brosir melempar error kalau dipanggil dua kali); `AudioContext` bisa `suspended` dan perlu `resume()` pada gesture.

### Task 7.1: Logika beat murni (test-first)

**Files:** Create `src/lib/beat.ts`, Test `src/lib/beat.test.ts`.

- [ ] Tulis test tabel dulu: `nextBeatLevel`.
- [ ] Kasus wajib: `(0, 0) -> 0`; `(0, rms 0.9) -> ≈0.65` (attack, cap ke 1); `(0.65, rms 0.3) -> decay` ke bawah; `(0.5, rms 0.02) -> release` mendekat ke 0; input ekstrem `rms > 1` tetap tertahan di [0,1].
- [ ] Implementasi `nextBeatLevel` (threshold ± 0.04; attack cepat, release lambat; nilai di-clamp [0,1]).
- [ ] `npm run test` lulus; file < 250 baris.

### Task 7.2: Audio engine + autoplay-on-gesture

**Files:** Create `src/hooks/AudioProvider.tsx`, Test `src/hooks/AudioProvider.test.tsx`.

- [ ] Pindahkan elemen `<audio>` ke `AudioProvider` (satu sumber audio; `preload="none"`, `loop`). MusicControl tidak lagi punya audio sendiri.
- [ ] Saat `play()`: buat `AudioContext` + `MediaElementSource` + `AnalyserNode` **sekali** (lazy, `fftSize: 1024`); hubungkan source -> analyser -> destination. `resume()` context.
- [ ] Saat music berputar: loop `requestAnimationFrame` membaca `getFloatTimeDomainData` -> hitung RMS -> `nextBeatLevel` -> tulis `--beat` ke `:root`. Saat `pause()`: batalkan rAF dan set `--beat: 0`.
- [ ] Auto-arm autoplay: provider memasang listener gesture pertama (`click`, `keydown`) sekali; saat event pertama, jika ada `card.music` dan belum playing, panggil `play()`. `pointerdown`/`touchstart` tidak dipakai karena bukan aktivasi audio yang diandalkan semua browser.
- [ ] State `isPlaying` dan `hasError` (dari `onError` audio) diekspos.
- [ ] Jika `prefers-reduced-motion`: tetap putar musik, tapi jangan jalankan rAF / jangan set `--beat` (tetap 0).
- [ ] Test: autoplay terpicu sekali oleh satu gesture dan tidak oleh yang berikutnya; saat disabled tidak terpicu; tidak ada `any`.
- [ ] `npm run typecheck` + `npm run test` lulus.

### Task 7.3: Sambungkan kontrol dan aktifkan autoplay

**Files:** Modify `src/components/MusicControl.tsx`, `src/App.tsx`.

- [ ] `MusicControl` consume `useAudioEngine()`; tombol panggil `play()` / `pause()`; pesan error memakai `hasError`. Simpan look + a11y label yang ada ("Putar musik" / "Jeda musik").
- [ ] `App` dibungkus `<AudioProvider>`; autoplay ter-arming otomatis di dalam provider.
- [ ] Pastikan tombol musik tetap bisa dijangkau keyboard dan tidak ada kontrol mati.
- [ ] `npm run build` lulus; cek console tanpa error saat autoplay terpicu.

### Task 7.4: Api lilin berdenyut mengikuti beat

**Files:** Modify `src/sections/Candle.tsx`, `src/index.css`.

- [ ] Tambah wrapper `beat-scale` di sekeliling elemen api (di atas `animate-flame-sway`, agar tidak bentrok dengan transform animasi).
- [ ] CSS di `src/index.css`, hanya di `@media (prefers-reduced-motion: no-preference)`: `.beat-scale { transform: scale(calc(1 + var(--beat, 0) * 0.16)); }`.
- [ ] Dampak visual: api membesar halus mengikuti beat; saat music berhenti / jeda, kembali normal (`--beat: 0`).
- [ ] (Opsional, tandai kalau mau) beri `opacity` halus pada glow api mengikuti `--beat`.
- [ ] Cek api tetap rapi saat `isBlown` (api tersembunyi, maka tidak ada beat yang terlihat, ini benar).
- [ ] `npm run build` lulus.

### Task 7.5: Reduced-motion, dokumen, dan gate rilis

**Files:** Modify `DESIGN.md`, `PRD.md`, `README.md`, `src/index.css`.

- [ ] Pastikan di `prefers-reduced-motion: reduce`: tidak ada scale/glow beat (karena hanya di media no-preference), semua konten tetap tampil, musik tetap bisa diputar manual.
- [ ] `DESIGN.md`: catat pengecualian "loop terbatas" untuk beat (aktif hanya saat musik, mati di reduced-motion).
- [ ] `PRD.md`: tandai FR-12 dan FR-13 jadi terisi.
- [ ] `README.md`: satu baris menyebut autoplay-on-first-gesture dan gerak beat.
- [ ] Jalankan Delivery Gate: `npm run lint`, `typecheck`, `test`, `build` lulus; cek 320 sampai 1440 tanpa overflow; reduced motion diverifikasi; tanpa error console.

### Acceptance (Phase 7)

- [ ] Musik mulai otomatis pada interaksi pertama (bukan load), di semua state.
- [ ] Tombol Putar / Jeda tetap bekerja dan keyboard-accessible.
- [ ] Saat musik berputar, api lilin berdenyut halus mengikuti beat; saat jeda/mati, berhenti.
- [ ] `prefers-reduced-motion`: tidak ada denyut, konten lengkap, musik masih bisa diputar manual.
- [ ] Tidak ada dependency npm baru; JS tetap < 150 KB gzip.
- [ ] Tidak ada error console; tidak ada horizontal overflow 320 sampai 1440.
- [ ] Delivery Gate antislop PASS.

### Review Fokus (hal yang belum dicover test, paling mungkin bikin masalah)

- `createMediaElementSource` dipanggil dua kali saat StrictMode / remount → guard agar hanya dibuat sekali.
- `AudioContext` masih `suspended` setelah autoplay → `--beat` tak naik; perlu `resume()` pada gesture.
- Autoplay terpicu sebelum `card.music` siap / tanpa file → tidak ada crash, kontrol tetap normal.
- Beat loop jalan terus saat tab `hidden` (rAF) → hentikan rAF saat `visibilitychange` untuk hemat daya.
- StrictMode double-mount hook → listener gesture tidak dobel, rAF tidak dobel.

**Dependensi:** Phase 6 (build produksi) dan audio file yang sudah ada di `public/music`.

## Phase 8: Kabar dan Balan WhatsApp

**Status 2026-12-08:** kode selesai, verifikasi browser pending. Konten `kabar` dan `reply` terisi di `card.ts` (uji 8 kasus), `toWhatsAppUrl` diuji (5 kasus), section `Kabar.tsx` dan `WaReply.tsx` terpasang di `App.tsx` di antara foto dan lilin / paling bawah. Lint, typecheck, test (76), dan build lulus (JS 116.78 KB gzip); kontras tombol dan teks lulus AA.

### Ruang lingkup

- **8A Kabar.** Di antara scene foto dan lilin, satu pertanyaan singkat dengan **tiga pilihan** (Ketenangan, Keberanian, Keberuntungan). Memilih satu menampakkan satu pesan dari pengirim. Semua teks berasal dari pengirim, bukan karangan.
- **8D Balan WhatsApp.** Di paling bawah setelah lilin, satu tombol yang membuka percakapan WhatsApp dengan pengirim (`wa.me/6287792290998`) dengan pesan pre-fill. Terbuka hanya saat diklik.

Di luar lingkup: opsi B (kartu keberuntungan) dan C (bintang kenangan), backend, email, dan animasi dekoratif baru selain reveal pesan.

### Keputusan yang disetujui

- Tiga pilihan: Ketenangan, Keberanian, Keberuntungan; tiap pilihan punya satu pesan.
- Penempatan: Kabar antara foto dan lilin; Balan WA paling bawah.
- Nomor WA: `6287792290998` (dari `087792290998`).
- Teks pilihan dan pesan pre-fill sudah disetujui pengirim.
- Tanpa dependency baru; hormati `prefers-reduced-motion`; satu kolom di 320px; tanpa request pihak ketiga saat halaman dibuka (link WA hanya saat klik).

### Global Constraints (berlaku di semua task)

- Vite 8 / React 19 / TS strict; dilarang `any` dan `@ts-ignore`.
- Tidak menambah dependency npm. JS awal tetap < 150 KB gzip.
- File source < 250 baris, header wajib di tiap file.
- Layer satu arah: `app -> section -> component -> hook/lib`; konten di `src/content`.
- `prefers-reduced-motion` dihormati; keyboard + `aria`; tap target >= 44px; kontras AA.
- Teks penerima Bahasa Indonesia; tanpa em dash; tanpa emoji dekoratif.
- Teks konten dari pengirim; jangan dikarang.

### Interface (kontrak antar-task)

- `src/content/types.ts` tambah:
  - `export type KabarChoice = { id: string; label: string; message: string }`
  - `export type Kabar = { question: string; hint: string; choices: KabarChoice[] }`
  - `export type WaReply = { label: string; note: string; whatsappNumber: string; prefilledText: string }`
  - `CardContent` tambah `kabar: Kabar` dan `reply: WaReply`.
- `src/sections/Kabar.tsx`: section, prop `isOpen: boolean`; render pertanyaan, 3 tombol pilihan, panel pesan.
- `src/sections/WaReply.tsx`: section, prop `isOpen: boolean`; tombol link `wa.me`.

Nilai konten:
- `kabar.question`: "Tahun ke-27 ini, yang mana yang paling kamu harapkan?"
- `kabar.hint`: "Pilih salah satu. Ada kata untukmu."
- Pilihan:
  - Ketenangan -> "Semoga tahun ini kamu punya ruang untuk diam dan menarik napas. Tidak harus selalu kuat; pelan-pelan pun tetap perjalanan."
  - Keberanian -> "Semoga langkah kecil pun terasa berani. Kamu sudah melewati begitu banyak hal, jadi yang satu ini pun pasti bisa."
  - Keberuntungan -> "Semoga hal baik datang tanpa kamu harus terus mencari. Kadang cukup menunggu, sambil tetap berharap."
- `reply.label`: "Kirim pesan balik ke Dodi"
- `reply.note`: "Membuka percakapan WhatsApp dengan Dodi."
- `reply.whatsappNumber`: "6287792290998"
- `reply.prefilledText`: "Hai Dodi, terima kasih untuk kartu ini. Detail-detailnya benar-benar membuatku merasa dipikirkan."

### Task 8.1: Skema konten + test

**Files:** Modify `src/content/types.ts`, `src/content/card.ts`, `src/content/card.test.ts`.

- [ ] Tambah `Kabar`, `KabarChoice`, `WaReply` di `types.ts`; tambahkan `kabar` dan `reply` ke `CardContent`.
- [ ] Isi `kabar` dan `reply` di `card.ts` dengan nilai di atas.
- [ ] Tambah test di `card.test.ts`: `kabar.question`/`hint` tidak kosong; tepat 3 pilihan; tiap `label`+`message` tidak kosong dan `id` unik; `reply.whatsappNumber` hanya angka (`^62\d{7,14}$`); `reply.prefilledText` tidak kosong.
- [ ] `npm run test` lulus.

### Task 8.2: Section Kabar

**Files:** Create `src/sections/Kabar.tsx`, modify `src/index.css` bila perlu.

- [ ] Render heading + `kabar.question`; hint `kabar.hint` tampil saat belum ada pilihan.
- [ ] Tiga tombol dari `kabar.choices` (44px, `aria-pressed`, bisa Tab/Enter/Space). Pilih satu menampakkan `message`-nya di panel.
- [ ] Panel pesan `aria-live="polite"`; transisi fade singkat; di `prefers-reduced-motion` pesan tampil langsung.
- [ ] `hidden={!isOpen}` seperti Candle; satu kolom di 320px tanpa overflow.
- [ ] Header file; < 250 baris.
- [ ] `npm run build` lulus.

### Task 8.3: Section Balan WA

**Files:** Create `src/sections/WaReply.tsx`.

- [ ] Satu tombol `<a>` ke `https://wa.me/${reply.whatsappNumber}?text=${encodeURIComponent(reply.prefilledText)}` dengan `target="_blank"` dan `rel="noopener noreferrer"`.
- [ ] Label `reply.label` + catatan `reply.note` di bawah (teks nyata, bukan dekoratif).
- [ ] Tap target 44px, focus ring amber, kontras AA; `hidden={!isOpen}`.
- [ ] Header file; < 250 baris.
- [ ] `npm run build` lulus.

### Task 8.4: Wiring + transisi

**Files:** Modify `src/App.tsx` (dan `src/components/SceneSeam.tsx` bila perlu).

- [ ] Pasang `<Kabar isOpen={isLetterOpen} />` di antara `Photos` dan `Candle`; `<WaReply isOpen={isLetterOpen} />` setelah `Candle`.
- [ ] Jika batas scene terasa kaku, tambah `SceneSeam` tipis agar menyambung (sesuai Phase 5C), tanpa parallax/loop.
- [ ] `npm run build` lulus.

### Task 8.5: Dokumen + reduced-motion + gate

**Files:** Modify `DESIGN.md`, `PRD.md`, `README.md`, `PHASES.md`.

- [ ] Pastikan reduced-motion: reveal pesan langsung, tanpa transform.
- [ ] `DESIGN.md`: catat scene Kabar dan Balan WA + aturan motion terbatasnya.
- [ ] `PRD.md`: tandai FR-14 dan FR-15 terisi.
- [ ] `README.md`: sebutkan Kabar dan Balan WA.
- [ ] Delivery Gate: `npm run lint`, `typecheck`, `test`, `build` lulus; cek 320 sampai 1440 tanpa overflow; tanpa error console; tanpa request pihak ketiga saat load.

### Acceptance (Phase 8)

- [ ] Kabar menampilkan 3 pilihan; memilih satu menampakkan pesan pengirim yang tepat.
- [ ] Balan WA membuka `wa.me/6287792290998?text=...` saat diklik.
- [ ] Keyboard (Tab/Enter/Space), focus ring, `aria-live`, dan reduced-motion benar.
- [ ] Tidak ada overflow di 320px; tidak ada request pihak ketiga saat halaman dibuka.
- [ ] Tidak ada konten personal yang dikarang (semua teks dari pengirim).
- [ ] Tidak ada dependency baru; JS tetap < 150 KB gzip; Delivery Gate antislop PASS.

### Review Fokus (hal yang belum dicover test, paling mungkin bikin masalah)

- Pesan yang muncul harus cocok dengan pilihan yang diklik (jangan terbalik/bergeser).
- `encodeURIComponent` pada pre-fill WA (spasi dan tanda baca tidak merusak URL).
- Nomor WA dalam format `wa.me` (tanpa `0`, dengan kode negara `62`).
- `hidden`/`isOpen` konsisten: scene tidak muncul dan tidak tersembunyi setengah.
- Reduced motion: reveal tanpa transform, semua tetap lengkap.

**Dependensi:** Phase 7 (pola section + konten) dan teks dari pengirim.

## Phase 9: Tekstur kertas, cahaya lilin, dan pilihan yang diingat

**Status 2026-12-08:** kode selesai, verifikasi browser pending. Tekstur kertas (`.paper-grain` di `Letter.tsx`), cahaya lilin (`.candle-warmth` di `Candle.tsx`), dan `persist.ts` (`loadKabarChoice`/`saveKabarChoice`, diuji 9 kasus, dipakai `Kabar.tsx`) terpasang. Lint, typecheck, test (85), dan build lulus (JS 116.94 KB gzip); grain diposisikan di bawah teks dengan opacity 0.35 sehingga kontras tetap lulus AA.

### Ruang lingkup

- **9B Tekstur kertas** pada panel surat (CSS/SVG, tanpa gambar).
- **9C Cahaya lilin** menghangatkan layar selama lilin menyala, memudar saat ditiup.
- **9D Pilihan Kabar diingat** secara lokal (localStorage, divalidasi).

Di luar lingkup: A (navigasi scene), E (satu bintang di akhir, butuh teks), F (konstelasi), mikrofon, lightbox, dan loop dekoratif.

### Keputusan yang disetujui

- Paket B+C+D; A/E/F ditunda.
- Kertas: overlay grain lewat SVG feTurbulence inline (data URI), opacity rendah, `pointer-events:none`, statis (bukan animasi) sehingga aman untuk reduced-motion.
- Cahaya: overlay radial amber di area section lilin (absolute), opacity rendah, hanya saat `isOpen && !isBlown`; transisi singkat, dan di reduced-motion langsung.
- Ingat pilihan: `localStorage` key `kabar-choice`, divalidasi terhadap id yang dikenal; tanpa network/tracking.
- Tanpa dependency baru.

### Global Constraints (berlaku di semua task)

- Vite 8 / React 19 / TS strict; dilarang `any` dan `@ts-ignore`.
- Tidak menambah dependency npm. JS awal tetap < 150 KB gzip.
- File source < 250 baris, header wajib.
- Layer satu arah: `app -> section -> component -> hook/lib`; konten di `src/content`.
- `prefers-reduced-motion` dihormati; keyboard + `aria`; tap target >= 44px; kontras AA.
- Copy Bahasa Indonesia; tanpa em dash; tanpa emoji dekoratif.
- Konten personal dari pengirim, jangan dikarang.

### Interface (kontrak antar-task)

- `src/lib/persist.ts`:
  - `export const KABAR_STORAGE_KEY = 'kabar-choice'`
  - `export function loadKabarChoice(validIds: readonly string[]): string | null`
  - `export function saveKabarChoice(id: string): void`
- `src/index.css`: `.paper-grain` (overlay grain), `.candle-warmth` (overlay warmth).
- `src/sections/Letter.tsx`: tambah overlay `.paper-grain` pada panel surat.
- `src/sections/Candle.tsx`: tambah overlay `.candle-warmth` yang mengikuti `isBlown`.
- `src/sections/Kabar.tsx`: `selected` diinisialisasi dari `loadKabarChoice(...)`; `saveKabarChoice(id)` saat memilih.

### Task 9.1: Persistensi pilihan Kabar (test-first)

**Files:** Create `src/lib/persist.ts`, `src/lib/persist.test.ts`.

- [ ] Tulis test tabel dulu: id valid -> dikembalikan; id tidak dikenal -> null; key kosong -> null; nilai rusak -> null; `validIds` kosong -> null; `localStorage` melempar -> null (dibungkus try/catch).
- [ ] Implementasi `loadKabarChoice`/`saveKabarChoice` dengan guard `typeof localStorage` dan try/catch.
- [ ] `npm run test` lulus; file < 250 baris.

### Task 9.2: Tekstur kertas pada surat

**Files:** Modify `src/sections/Letter.tsx`, `src/index.css`.

- [ ] Tambah overlay `.paper-grain` (SVG feTurbulence data URI, opacity rendah, `pointer-events:none`, `z-index` di bawah teks).
- [ ] Pastikan teks tetap di atas grain dan kontras AA tidak turun di bawah ambang.
- [ ] `npm run build` lulus.

### Task 9.3: Cahaya lilin menghangatkan layar

**Files:** Modify `src/sections/Candle.tsx`, `src/index.css`.

- [ ] Tambah overlay `.candle-warmth` (fixed, radial amber, opacity rendah, `pointer-events:none`), tampil saat lilin menyala dan memudar saat `isBlown`.
- [ ] Transisi singkat; di `prefers-reduced-motion` tanpa transisi (langsung).
- [ ] Tidak menutupi kontrol (pointer-events none) dan tidak menggeser layout.
- [ ] `npm run build` lulus.

### Task 9.4: Sambungkan persistensi ke Kabar

**Files:** Modify `src/sections/Kabar.tsx`.

- [ ] Inisialisasi `selected` lewat `loadKabarChoice(card.kabar.choices.map(c => c.id))`.
- [ ] Simpan `saveKabarChoice(id)` saat tombol dipilih.
- [ ] Pilihan tersimpan tampil saat halaman dibuka ulang; nilai invalid diabaikan.
- [ ] `npm run build` lulus.

### Task 9.5: Dokumen + reduced-motion + gate

**Files:** Modify `DESIGN.md`, `PRD.md`, `README.md` bila perlu.

- [ ] `DESIGN.md`: catat tekstur kertas, cahaya lilin, dan pilihan yang diingat.
- [ ] `PRD.md`: tandai FR-16, FR-17, FR-18 terisi.
- [ ] Delivery Gate: `lint`, `typecheck`, `test`, `build` lulus; cek 320 sampai 1440 tanpa overflow; reduced-motion diverifikasi; tanpa request eksternal.

### Acceptance (Phase 9)

- [ ] Surat punya grain halus dan teks tetap lulus AA.
- [ ] Saat lilin menyala layar sedikit hangat; saat ditiup memudar; reduced-motion tanpa transisi.
- [ ] Pilihan Kabar tersimpan dan tampil lagi saat dibuka ulang; nilai invalid diabaikan tanpa crash.
- [ ] Tanpa dependency baru; JS < 150 KB gzip; tanpa request eksternal.
- [ ] Keyboard, focus, dan reduced-motion tetap benar; Delivery Gate antislop PASS.

### Review Fokus (paling mungkin bikin masalah)

- `localStorage` melempar (mode privat) -> try/catch, UI tetap jalan.
- Nilai lama/invalid -> tidak crash, fallback ke hint.
- Grain menutupi teks atau menurunkan kontras -> overlay di bawah teks, kontras dicek.
- Overlay warmth menutupi kontrol -> `pointer-events:none`.
- Reduced motion: transisi warmth/grain tidak aneh, konten tetap lengkap.

**Dependensi:** Phase 8 (section Kabar) dan Phase 3 (panel surat).

## Phase 10: Balas dengan pesan sendiri, visualizer musik, dan bagikan kartu

**Status:** Kode selesai. Verifikasi browser (320 sampai 414) selesai untuk fitur baru. Deploy menunggu.

**Tujuan:** Memberi penerima tiga sentuhan akhir kartu: menulis balasan sendiri lalu mengirimkannya, membagikan kartu, dan melihat musik berdenyut lewat visualizer. Semuanya memakai API native tanpa dependency baru.

**Keputusan:** Paket I1 + I2 + I4. I3 (foto Ken Burns) dan I5 (ritual harapan) tidak masuk scope fase ini; dicatat sebagai ide lanjutan.

### Ruang lingkup

- I1: kolom "Tulis pesanmu" (opsional) yang digabung ke prefill WhatsApp; draft disimpan di `localStorage`.
- I4: tombol "Bagikan kartu" dengan Web Share API, fallback clipboard, lalu fallback manual. Tautan yang dibagikan bersih (tanpa `?preview`, tanpa hash).
- I2: visualizer musik lima pita di kontrol musik, memakai `AnalyserNode` yang sudah ada; statis saat `prefers-reduced-motion`.

### Task 10.1: Gabungkan draft ke teks WhatsApp (test-first)

**Files:** Modify `src/lib/wa.ts`, `src/lib/wa.test.ts`.

- [ ] Tulis test tabel `composeReply(prefill, draft, maxLen)`: draft kosong -> prefill; ada draft -> `prefill + "\n\n" + draft`; draft hanya spasi -> prefill; draft terlalu panjang -> dipotong agar total <= maxLen; prefill mendekati maxLen -> draft dipotong ke 0 tanpa error.
- [ ] Implementasi dengan `trim()`, batas `maxLen`, tanpa `any`.
- [ ] `npm run test` lulus.

### Task 10.2: Mode berbagi (test-first)

**Files:** Create `src/lib/share.ts`, `src/lib/share.test.ts`.

- [ ] Tulis test tabel `resolveShareMode`: `canShare` -> `share`; `canCopy` saja -> `clipboard`; keduanya tidak -> `manual`.
- [ ] Tulis test tabel `cleanShareUrl`: `?preview=1` hilang; hash hilang; URL bersih tetap; input tidak valid dikembalikan apa adanya.
- [ ] `npm run test` lulus; file < 250 baris.

### Task 10.3: Level pita visualizer (test-first)

**Files:** Create `src/lib/bands.ts`, `src/lib/bands.test.ts`.

- [ ] Tulis test tabel `bandLevels(data, bands)`: `bands <= 0` -> `[]`; data kosong -> nol; semua 255 -> 1; rata-rata tiap pita; pita terakhir mengambil sisa bin; data lebih pendek dari `bands` tetap panjang `bands`.
- [ ] Normalisasi byte 0-255 ke rentang [0, 1].
- [ ] `npm run test` lulus; file < 250 baris.

### Task 10.4: Simpan draft balasan (test-first)

**Files:** Modify `src/lib/persist.ts`, `src/lib/persist.test.ts`.

- [ ] Tambah `BALAS_DRAFT_KEY = 'balas-draft'`, `loadBalasDraft(storage)`, `saveBalasDraft(text, storage)`.
- [ ] Test tabel: roundtrip; kosong -> `''`; storage melempar -> aman; teks melebihi batas dipotong.
- [ ] `npm run test` lulus.

### Task 10.5: Konten dan tipe

**Files:** Modify `src/content/types.ts`, `src/content/card.ts`.

- [ ] Tambah `ReplyDraft` dan `ReplyShare` pada `WaReply` (label, hint, placeholder, maxLength, label bagikan, umpan balik).
- [ ] Isi copy Bahasa Indonesia, tanpa em dash, tanpa emoji.
- [ ] `satisfies` tetap; build gagal bila field hilang.

### Task 10.6: Visualizer musik

**Files:** Modify `src/hooks/AudioProvider.tsx`, `src/components/MusicControl.tsx`, `src/styles/motion.css`.

- [ ] `AudioProvider` membaca `getByteFrequencyData` di tick yang sama dan menulis `--vis-0` sampai `--vis-4`.
- [ ] Batang hanya tampil saat musik memutar dan bukan reduced-motion; tinggi dari `var(--vis-i)`.
- [ ] Transisi batang hanya di `prefers-reduced-motion: no-preference`.
- [ ] `npm run build` lulus; file < 250 baris.

### Task 10.7: UI balas dan bagikan

**Files:** Modify `src/sections/WaReply.tsx`.

- [ ] `<label>` + `<textarea>` dengan `maxLength`, inisialisasi `loadBalasDraft`, `onChange` -> `saveBalasDraft`.
- [ ] Tautan WA memakai `composeReply`; kosong -> perilaku lama.
- [ ] Tombol "Bagikan kartu": `resolveShareMode` -> share / clipboard / manual; `try/catch` untuk batal share; umpan balik di `aria-live`.
- [ ] Semua kontrol 44 x 44 px, fokus terlihat, tanpa overflow 320 sampai 1440.
- [ ] File < 250 baris; `npm run build` lulus.

### Task 10.8: Dokumen dan gate

**Files:** Modify `DESIGN.md`, `PRD.md`, `PHASES.md`.

- [ ] `DESIGN.md`: catat kolom tulis dan tombol bagikan di panel balas.
- [ ] `PRD.md`: FR-19 dan FR-20 ditandai selesai setelah eksekusi.
- [ ] Delivery Gate: lint, typecheck, test, build lulus; tanpa request eksternal; JS < 150 KB gzip.

### Acceptance (Phase 10)

- [ ] Penerima bisa menulis pesan opsional; pesan ikut terkirim lewat WhatsApp; draft tersimpan saat reload.
- [ ] "Bagikan kartu" berfungsi di HP (share sheet), desktop (salin tautan), dan fallback manual; selalu ada umpan balik.
- [ ] Saat musik memutar, visualizer berdenyut mengikuti lagu; saat jeda atau `prefers-reduced-motion` ia statis dan tidak mengganggu.
- [ ] Tautan dibagikan bersih (tanpa `?preview`, tanpa hash).
- [ ] Tanpa dependency baru; tanpa crash bila share/clipboard/storage tidak tersedia.
- [ ] Keyboard, focus, reduced-motion, tap target, dan kontras tetap benar.

### Review Fokus

- `navigator.share` batal (`AbortError`) tidak boleh dianggap gagal atau memunculkan error.
- Clipboard ditolak -> fallback manual tampil, bukan tombol mati.
- Draft sangat panjang -> dipotong, tidak merusak URL WhatsApp.
- `?preview=1` tidak ikut terbagi.
- Visualizer tidak menambah loop baru; hanya mengikuti rAF audio yang sudah ada dan berhenti saat jeda.
- Storage melempar -> UI tetap jalan.

**Dependensi:** Phase 8 (panel balas) dan Phase 9 (persistensi lokal).

## Phase 11: Gestur tiup dan drift foto

**Status:** 2026-12-17. Kode selesai. Lint, typecheck, test (129), dan build lulus; render headless Chrome menunjukkan tepat satu kartu ber-drift. Verifikasi browser manual (swipe di api dan geser korsel) pending di perangkat.

**Tujuan:** Memberi kartu rasa sentuh. Meniup lilin lewat gestur geser ke atas di api, dan gerak Ken Burns halus pada foto aktif. Tanpa dependency baru.

### Ruang lingkup

- **F1 Gestur tiup.** Di scene lilin, geser ke atas di api memadamkan lilin, melengkapi tombol "Tiup lilin" yang tetap menjadi kontrol utama dan aksesibel. Logika murni `src/lib/blow.ts` (diuji TDD, 8 kasus), hook `src/hooks/useBlowGesture.ts`, dan `touch-none` agar swipe tidak menggulir halaman.
- **F2 Drift foto.** Foto paling depan di korsel ber-drift Ken Burns (zoom 1 ke 1.05, 12 detik, alternate). Satu elemen, hanya di `prefers-reduced-motion: no-preference`. Logika indeks `src/lib/active.ts` (diuji TDD, 5 kasus), hook `src/hooks/useActivePhoto.ts`, kelas `photo-card--drift`.

### Keputusan yang disetujui

- D1 Goyangan HP (DeviceMotion): tidak masuk fase ini; jadi follow-up.
- D2 Drift Ken Burns: masuk, dengan catatan pengecualian ambient di DESIGN.md.
- D3 Chime: ditunda; jadi follow-up.

### Follow-up (di luar fase ini)

- Goyangan HP (DeviceMotion) untuk meniup lilin.
- Chime pendek di momen kunci (surat terbuka dan lilin ditiup).

### Global Constraints

- Vite 8 / React 19 / TS strict; dilarang `any` dan `@ts-ignore`.
- Tanpa dependency npm baru; JS awal < 150 KB gzip.
- File source < 250 baris, header wajib.
- Layer `app -> section -> component -> hook/lib`; logika murni di `src/lib` diuji TDD.
- `prefers-reduced-motion` dihormati; keyboard dan fokus tetap; tap target >= 44px.
- Copy penerima Bahasa Indonesia; tanpa em dash; tanpa emoji dekoratif.

### Acceptance

- Tiup lilin bekerja lewat keyboard (tombol), swipe mouse, dan swipe sentuh; halaman tidak ikut menggulir saat swipe di api.
- Drift hanya pada satu foto aktif; statis di reduced-motion; tidak menambah overflow 320 sampai 1440.
- `npm run lint`, `typecheck`, `test`, `build` lulus; tanpa error console.
- Delivery Gate antislop PASS.

**Dependensi:** Phase 10 dan komponen lilin serta korsel yang sudah ada.

## Phase 12: Redesign Doodle Art

**Tujuan:** menerapkan arah doodle art di DESIGN.md ke UI tanpa mengubah perilaku kartu: tiga state waktu, hitung mundur, surat, foto, Kabar, lilin, musik, balasan, dan bagikan tetap bekerja.

**Status 2026-12-19:** 12A sampai 12F selesai. Phase 12 tuntas.

| Sub-fase | Fokus | Status |
|---|---|---|
| 12A | Fondasi: komponen SVG doodle primitif dan tes | Selesai |
| 12B | Sampul malam dan kedatangan: oval tanggal, bintang, meteor, tombol panah | Selesai |
| 12C | Surat: segel doodle, garis bawah nama pengirim | Selesai |
| 12D | Foto: selotip bingkai, panah korsel, caption | Selesai |
| 12E | Kabar, lilin, dan balasan: garis bawah pilihan, lilin doodle, amplop | Selesai |
| 12F | QA rilis: lint, typecheck, test, build, browser 320 sampai 1440, kontras | Selesai |

### 12A: Fondasi doodle (selesai 2026-12-18)

**Files:** tambah `src/components/doodle/` (delapan komponen primitif, tipe props, tes render); ubah `PHASES.md`, `DESIGN.md`.

- [x] Komponen primitif: oval tanggal, bintang empat ujung, garis bawah, selotip, segel, amplop, guratan, panah.
- [x] Semua dekoratif: `aria-hidden="true"`, `focusable="false"`, `stroke="currentColor"`, ujung bulat, `pointer-events-none`.
- [x] Tes render dengan `react-dom/server` untuk atribut dekoratif, className, dan absennya NaN.
- [x] Tanpa dependency baru; `npm run lint`, `typecheck`, `test`, `build` lulus.

**Acceptance (12A):** komponen tersedia untuk dipakai 12B sampai 12E; tidak ada perubahan visual pada UI; semua file di bawah 250 baris.

**Dependensi:** Phase 10 dan DESIGN.md doodle art (PR docs/doodle-art).

### 12B: Sampul malam dan kedatangan (selesai 2026-12-19)

**Files:** ubah `src/sections/Hero.tsx`, `src/components/BirthdayStatus.tsx`, `src/components/Countdown.tsx`, `src/components/MusicControl.tsx`, `src/main.tsx`; tambah `src/components/HeroDoodle.tsx`; ubah `PHASES.md`, `DESIGN.md`.

- [x] Sampul dua kolom: pesan dan tanggal di kiri, ilustrasi amplop di kanan; di ponsel ilustrasi di atas pesan.
- [x] Tanggal memakai oval doodle, titik amber, dan bintang; header memakai amplop doodle dan "Kartu untuk Lina".
- [x] Hitung mundur bergaya doodle dengan pemisah titik amber; tombol "Buka surat" memakai bidang ivory, garis ganda, dan panah doodle.
- [x] Meteor, sequence kedatangan, reduced-motion, dan state sebelum, hari H, arsip tetap bekerja.
- [x] Font italic Fraunces dimuat lokal untuk aksen; tanpa dependency baru.
- [x] `npm run lint`, `typecheck`, `test`, `build` lulus; tanpa overflow 320 sampai 1440.

**Acceptance (12B):** tampilan sampul sesuai pratinjau doodle yang disetujui; hitung mundur tetap tampil di state sebelum; tombol surat dan surat tetap bekerja.

**Dependensi:** 12A dan Phase 11.

### 12C: Surat doodle (selesai 2026-12-19)

**Files:** tambah `src/components/LetterSeal.tsx`, `src/components/SenderSignature.tsx`, `src/components/LetterFrame.tsx` (+ tes render); ubah `src/sections/Letter.tsx`, `src/components/LetterSeal.tsx`, `src/components/SenderSignature.tsx`, `src/styles/motion.css`; ubah `PHASES.md`, `DESIGN.md`, `PRD.md`.

- [x] Segel `31.12` memakai bidang amber radial-gradient + garis ink `DoodleSeal` (dua lengkung berbeda), kanan atas kolom surat, miring 10°; saat dibuka dua setengah terpisah dan label memudar.
- [x] Nama pengirim italic Fraunces + `DoodleUnderline` selebar nama, stroke ink, ikut badan surat.
- [x] Motion buka/tutup dan reduced-motion dipertahankan; tanpa dependency baru.
- [x] `npm run lint`, `typecheck`, `test`, `build` lulus; QA browser 320 sampai 1440 dan hitung mundur state sebelum di sampul tetap tampil.

**Acceptance (12C):** segel dan tanda tangan sesuai pratinjau doodle; perilaku buka/tutup surat, fokus, dan reduced-motion tidak berubah.

**Dependensi:** 12B.

**Revisi 2026-12-19:** surat diseragamkan ke latar malam sampul (ink); tekstur kertas dihapus; segel dipaskan ke malam; ditambah bingkai doodle di tepi panel, gugus bintang kiri atas, spark kanan bawah, dan salam italic dengan satu sapuan.

### 12D: Foto doodle (selesai 2026-12-19)

**Files:** ubah `src/components/PhotoFrame.tsx`, `src/components/PhotoCarousel.tsx`, `src/index.css`; tambah `src/components/PhotoFrame.test.tsx`, `src/components/PhotoCarousel.test.tsx`; ubah `PHASES.md`, `DESIGN.md`, `PRD.md`.

- [x] Selotip `DoodleTape` (pena ivory, miring 6°) di sudut kiri atas bingkai foto pertama saja, di tepi bingkai bukan di atas foto; track korsel diberi `pt-8` agar tidak terpotong.
- [x] Tombol panah korsel memakai `DoodleArrow` (kiri dicerminkan) di dalam tombol 44 px berbatas jelas; kontainer panah sejajar tengah foto lewat `.photo-arrows` dan `--photo-card-w`; batas tombol dinaikkan ke `border-ivory/40` (3,42:1 di atas ink).
- [x] Caption Instrument Sans 14 px, line-height 1,5, tanpa doodle tambahan.
- [x] `npm run lint`, `typecheck`, `test`, `build` lulus; QA browser 320 sampai 1440.

**Acceptance (12D):** selotip hanya di bingkai pertama dan tidak menutupi foto; panah doodle sejajar tengah foto; caption tetap terbaca; perilaku korsel, drift, dan reduced-motion tidak berubah.

**Dependensi:** 12A.

**Revisi 2026-12-19 (doodle penuh):** bingkai foto menjadi kartu kertas 12 px dengan selotip amber di tengah tepi atas bingkai pertama; judul “Foto kenangan” dengan kata italic amber dan tombol panah bundar 44 px di baris judul; korsel memakai grid snap tiga kartu per layar (dua di tablet, satu setengah di ponsel); caption 15 px; petunjuk teks “Geser atau pakai panah.” dihapus.

### 12E: Kabar, lilin, dan balasan (selesai)

**Status 2026-12-19:** Kabar, lilin, dan balasan selesai.

**Files:** ubah `src/sections/Kabar.tsx`; tambah `src/sections/Kabar.test.tsx`; ubah `DESIGN.md`, `PRD.md`, `PHASES.md`.

- [x] Blok Kabar dibingkai `DoodleFrame` ivory tipis; spark doodle amber di atas judul.
- [x] Judul “Satu kabar” dengan kata italic amber, diapit bintang kecil, dan bergaris bawah doodle.
- [x] Pertanyaan memakai Fraunces italic; jawaban Fraunces italic 23 px di area `aria-live="polite"`.
- [x] Tiga pilihan berupa kartu kertas gading berikon doodle (bulan sabit, kilat, semanggi empat daun) di dalam lingkaran.
- [x] Kartu aktif: border ink penuh, ikon berlatar amber, selotip amber di tepi atas, garis bawah doodle ink, `aria-pressed="true"`.
- [x] Perilaku tetap: pilihan tersimpan lokal, area jawaban kosong sebelum memilih, animasi `kabar-reveal`.
- [x] Setelah memilih, dua kartu lain menghilang (keluar 220 ms, tanpa gerak saat reduced-motion) sehingga fokus ke satu pilihan; tombol “Ganti pilihan” mengembalikan ketiga kartu, menghapus pilihan tersimpan, dan memindahkan fokus ke kartu pertama.
- [x] `npm run lint`, `typecheck`, `test`, `build` lulus; QA browser 320 sampai 1440.

**Lilin (2026-12-19):** `src/components/CandleDoodle.tsx`, `src/components/doodle/doodleButton.ts` (kelas tombol utama bersama sampul dan lilin), `src/sections/Candle.tsx`, `src/styles/motion.css`, `src/components/BirthdayStatus.tsx` (pakai kelas bersama); tambah `src/sections/Candle.test.tsx`.

- [x] Blok lilin dibingkai `DoodleFrame` dengan spark, bintang, judul “Satu cahaya terakhir” italic amber, dan subjudul.
- [x] Lilin doodle: badan gading bergaris amber, tetes ink, api amber berinti gading, tiga gurat api tiap sisi, dua bintang kecil; sway, flicker, dan denyut beat.
- [x] Asap satu garis melengkung setelah ditiup; stempel bundar amber `31.12` di bawah lilin.
- [x] Tombol “Tiup lilin”/“Nyalakan lagi” memakai gaya tombol utama doodle (bidang ivory, garis ganda miring).
- [x] Pesan penutup tampil sebagai paragraf Fraunces italic 23 px; gestur tiup, confetti sekali, reduced-motion, dan `aria-live` tetap.
- [x] `npm run lint`, `typecheck`, `test`, `build` lulus; QA browser 320 sampai 1440.

**Balasan (2026-12-19):** `src/sections/WaReply.tsx`, `src/sections/WaReply.test.tsx`, `DESIGN.md` §6, `PRD.md` FR-19, `PHASES.md`.

- [x] Blok balasan dibingkai `DoodleFrame`, dibuka amplop doodle, judul “Balas ke Dodi” italic amber dengan bintang dan garis bawah doodle, ditutup spark.
- [x] Kolom tulis dalam kartu ink-2 bersudut tangan bergaris ivory 40% dengan selotip amber; label, petunjuk, dan hitungan karakter di dalam kartu.
- [x] Tombol “Kirim pesan balik ke Dodi” memakai tombol utama doodle berpanah; “Bagikan kartu” tombol sekunder bersudut tangan.
- [x] Perilaku tetap: batas 300 karakter, draf lokal, tautan WhatsApp hanya saat dipilih, Web Share → clipboard → fallback manual, umpan balik `aria-live`.
- [x] `npm run lint`, `typecheck`, `test`, `build` lulus; QA browser 320 sampai 1440.

### 12F: QA rilis (selesai 2026-12-19)

**Files:** tambah `docs/qa/2026-12-19-12f-release.md`; perbaiki `src/components/PhotoCarousel.tsx`, `src/components/MusicControl.tsx`, `src/sections/WaReply.tsx`, `src/components/doodle/doodleButton.ts`, `src/sections/Kabar.tsx` (kontras batas kontrol, fokus textarea, state `active`); `src/components/PhotoCarousel.test.tsx`, `PHASES.md`, `DESIGN.md`.

- [x] Gerbang statis: lint 79 file, typecheck, **267 tes / 22 file**, build **123,78 kB gzip**.
- [x] Browser 320–1440: overflow 0 px di semua lebar; 0 error konsol; 0 permintaan eksternal.
- [x] Tiga state waktu (before/today/after) dan semua kontrol dicek klik sekali: musik, foto, galeri, Kabar, lilin, balasan, bagikan, tutup surat.
- [x] Aksesibilitas: satu h1, heading berurutan, label/alt lengkap, target sentuh ≥ 44 px, fokus keyboard terlihat, `aria-live` di tiga umpan balik.
- [x] Kontras token lulus AA; batas kontrol dinaikkan ke ≥ 3,42:1 (panah galeri, pil musik, textarea balasan).
- [x] Reduced motion: animasi 0,01 ms, drift foto mati, hitung mundur tetap dihormati.
- [x] antislop Delivery Gate (mode during): semua butir PASS; pengecualian yang disengaja dicatat di laporan QA.

## Phase 13: Hidup doodle (2026-12-19)

**Tujuan:** menghidupkan gerak agar selaras dengan gaya doodle: garis digambar saat terlihat, kartu dicap, panah bergeser halus, tanpa mengubah perilaku kartu.

| Sub-fase | Fokus | Status |
|---|---|---|
| 13A | Sistem reveal: observer global, helper delay, keyframe `reveal-rise` / `wipe-in` / `doodle-draw` / `stamp-in` | Selesai |
| 13B | Penerapan di semua section dan micro-interaction | Selesai |

**Files:** tambah `src/hooks/useRevealObserver.ts`, `src/lib/reveal.ts`, `src/lib/reveal.test.ts`; ubah `src/App.tsx`, `src/styles/motion.css`, `src/index.css`, `src/components/doodle/{DoodleEnvelope,DoodleSeal,DoodleSpark,doodle.test}.tsx`, `src/components/{LetterFrame,PhotoCarousel,BirthdayStatus,SenderSignature}.tsx`, `src/sections/{Hero,Letter,Kabar,Candle,WaReply}.tsx`, `DESIGN.md`, `PHASES.md`.

- [x] Observer global menambah atribut `data-revealed` sekali; MutationObserver ikut menangani node baru; reduced-motion menandai semua langsung.
- [x] Garis pena digambar saat terlihat: spark, amplop, segel memakai `pathLength=1` + `doodle-draw`; garis bawah dan oval tanggal digores dengan `wipe-in` (scaleX); bingkai dan ilustrasi sampul naik halus.
- [x] Penerapan di semua section: sampul, surat, foto, Kabar, lilin, balasan; delay bertingkat 70–240 ms.
- [x] Micro-interaction: panah tombol utama & panah galeri bergeser saat hover, kartu Kabar dicap (`stamp-in`) dan miring saat hover, kartu foto miring tipis saat hover, gulir halus.
- [x] Status reveal aman dari tulis ulang className React (foto aktif, lilin ditiup, kartu Kabar) berkat atribut, bukan kelas.
- [x] `npm run lint`, `typecheck`, `npm test` **273 tes / 23 file**, `npm run build` 124,30 KB gzip.
- [x] QA browser: reveal jalan bertahap di 1366/375, hover nudge terukur, `stamp-in` jalan, reduced-motion menampilkan semua langsung (0 elemen tersembunyi), 0 error konsol, 0 permintaan eksternal.

## Phase 14: Kotak surat hidup (2026-12-19)

**Files:** `src/components/doodle/DoodleEnvelope.tsx`, `src/styles/motion.css`, `src/sections/Hero.tsx`, `src/sections/WaReply.tsx`, `src/components/doodle/doodle.test.tsx`, `DESIGN.md`, `PHASES.md`.

- [x] Grup amplop ditandai `envelope-body`; keyframe `envelope-float` (4,4 dtk) di sumbu 25/21 viewBox; hover pada `.envelope-live` memicu `envelope-hop` 0,7 dtk lalu kembali ke goyangan.
- [x] Diterapkan di amplop header sampul dan amplop besar blok balasan; tanpa hover tetap bergoyang pelan.
- [x] Satu loop diam per section; semua di dalam guard reduced-motion (reduce: `animation-name: none`, kemiringan tetap -10°).
- [x] Tes: `doodle.test.tsx` menambah 1 tes `envelope-body` (**274 tes / 23 file**).
- [x] `npm run lint`, `typecheck`, `test`, `build` 124,32 KB gzip; QA browser: transform berubah antar sampel 1,4 dtk, hover → `envelope-hop, envelope-float`, 0 error konsol.

## Phase 15: Doodle lanjutan (selesai, 2026-12-19)

**Tujuan:** memperkuat karakter buku sketsa sesuai mockup yang disetujui: tulisan tangan untuk label, coretan stabilo, polaroid & selotip bervariasi, cap pos, arsir, doodle margin, bibir amplop terbuka; plus cleanup atribusi pengirim menjadi satu.

**Status:** Selesai (15A sampai 15F selesai 2026-12-19).

| Sub-fase | Fokus | Status |
|---|---|---|
| 15A | Fondasi: font Caveat, `DoodleHighlight`, `DoodlePostmark`, `DoodlePostlines`, `DoodleHatch`, `DoodleNumber`, varian `DoodleTape` | Selesai |
| 15B | Sampul & surat: hapus pengirim di footer, doodle margin, anotasi tombol, cap pos, drop cap, highlight, tanda tangan Caveat, arsir | Selesai |
| 15C | Foto: polaroid miring, bayangan stiker, selotip bervariasi, stempel tanggal | Selesai |
| 15D | Kabar: highlight kutipan, kartu shadow + sketsa kedua, nomor section | Selesai |
| 15E | Gerak bibir amplop (`LETTER_FLAP_MS`) | Selesai |
| 15F | Dokumen & QA rilis lanjutan | Selesai |

**Dokumen:** `docs/superpowers/specs/2026-12-19-doodle-advanced-design.md`, `docs/superpowers/plans/2026-12-19-doodle-advanced.md`, `docs/doodle-art/mockup-advanced/`, screenshot `docs/doodle-art/screenshots/advanced-*.png`.

- [x] 15A Fondasi primitif + tes
- [x] 15B Sampul & surat (termasuk cleanup pengirim jadi satu: hanya tanda tangan surat)
- [x] 15C Foto polaroid & selotip
- [x] 15D Kabar & nomor section
- [x] 15E Bibir amplop
- [x] 15F Dokumen & QA rilis

**Catatan cleanup yang sudah dikerjakan lebih awal:** footer `Hero` tidak lagi menampilkan "Dari Dodi Rusmana" (blok kanan dihapus); nama pengirim hanya di `SenderSignature`.

**15F (selesai 2026-12-19):** QA rilis Phase 15 (PR #20). `src/sections/WaReply.tsx` (textarea `text-[15px]` → `text-base`; input tautan fallback `text-xs` → `text-base` + `min-h-11` sehingga target 44 px dan tidak memicu zoom iOS). Dokumen: `DESIGN.md` (tabel Huruf + baris Caveat, status Fase 15 selesai, Interaksi & gerak sudah diperbarui di 15E), `PRD.md` (FR-3 amplop & atribusi tunggal, FR-4 polaroid & stempel tanggal, FR-14 highlight & bayangan kartu, FR-19 ukuran kolom), laporan `docs/qa/2026-12-19-15f-doodle-advanced.md`. Verifikasi: lint 91 file, typecheck, **315 tes / 26 file**, build `index-CAqpsbZO.js` 389,08 kB (**126,65 kB gzip**); QA Chromium: 3 state waktu, semua kontrol, 31 perhentian Tab semua outline terlihat, target `small: []`, overflow 0 di 320–1440, reduced-motion tanpa flap, 0 error, 0 permintaan eksternal; antislop Delivery Gate PASS.

**15E (selesai 2026-12-19):** `src/components/EnvelopeFlap.tsx` (svg `viewBox 140 110`: badan + bibir terpisah, isian `ink-2`, garis ivory, hati amber; pembungkus `m.div` memudar keluar 0,22 dtk di 0,34 dtk; kelas `envelope-flap` / `--open` diatur lewat CSS + dua `requestAnimationFrame` supaya transisi tetap jalan setelah section keluar dari `hidden`), `src/styles/motion.css` (`.envelope-flap` transform-box view-box, transform-origin 70px 24px, transisi buka 0,24 dtk, tutup 0,18 dtk + jeda 0,18 dtk), `src/sections/Letter.tsx` (flap sebelum kertas; kertas/body/shadow delay `FLAP_S`), `src/lib/letter.ts` (`LETTER_FLAP_MS = 240`, `LETTER_OPEN_TOTAL_MS = 840`), `src/App.tsx` (lompatan ke surat `behavior: 'instant'` agar flap terlihat), tes `EnvelopeFlap.test.tsx` + `letter.test.ts` + `Letter.test.tsx` (**315 tes / 26 file**). QA: rotasi sampel 0° → -36° → -68° → -88° → -105° (selesai ~348 ms), transform-origin `70px 24px`, amplop opacity 1 → 0 dalam ~450 ms, kertas `clip-path` 100% → 0% selesai di ~1,1 dtk, fokus pindah ke `#surat`, reduced-motion: opacity 0 & `inset(0%)` seketika tanpa flap; overflow 0 di 375; 0 error konsol; build 126,65 KB gzip.

**15D (selesai 2026-12-19):** `src/sections/Kabar.tsx` (`DoodleHighlight` pada `card.kabar.questionHighlight` lewat `renderQuestion`; kartu pilihan `shadow-sticker-amber` + outline sketsa kedua lewat `before:`; `DoodleNumber` 04), `src/sections/{Letter,Candle,WaReply}.tsx` dan `src/components/PhotoCarousel.tsx` (nomor 02/03/05/06 di kiri judul, wrapper `hidden min-[480px]:inline-flex`), `src/content/{types,card}.ts` (`questionHighlight: 'harapkan'`), tes `Kabar.test.tsx`, `Letter.test.tsx`, `PhotoCarousel.test.tsx`, `Candle.test.tsx`, `WaReply.test.tsx`, `card.test.tsx` (**307 tes / 25 file**). QA: highlight `rgb(231, 180, 92)`; kartu memakai shadow amber 4px; `::before` border ivory 40% rotate -0,9°; nomor 02–06 tampil di desktop dan `display:none` di 375; 1 kartu + `stamp-in` setelah memilih; overflow 0; 0 error konsol; build 126,32 KB gzip.

**15C (selesai 2026-12-19):** `src/components/PhotoFrame.tsx` (figure polaroid `px-3.5 pt-3.5 pb-[52px]` + `shadow-sticker`; selotip di semua kartu dengan varian `index % 3` dan rotasi `-6° / 4° / -2°`, lebar 104 px `-top-[15px]`; stempel tanggal `dateLabel` font-hand 20 px `text-ink/70` di bawah caption), `src/components/PhotoCarousel.tsx` (rotasi kartu berjenjang lewat `--tilt` [-2,6°, 1,8°, -1,1°, 2,2°, -1,8°]; hover menegakkan kartu + terangkat), `src/content/{types,card}.ts` (`dateLabel: '06 · 12 · 2026'` untuk 5 foto dari tanggal file), tes `PhotoFrame.test.tsx`, `PhotoCarousel.test.tsx`, `card.test.tsx` (**299 tes / 25 file**). QA: tilt -2,6/1,8/-1,1/2,2/-1,8; shadow 8px 8px rgba(10,16,28,.6); padding 14 14 52; 5 selotip (pattern/dash bergantian); 5 stempel tanggal; overflow 0 di 320–1440; 0 error konsol; build 126,08 KB gzip.

**15B (selesai 2026-12-19):** `src/sections/Hero.tsx` (busur margin kiri, bintang, busur titik, arsir di bawah ilustrasi; atribusi pengirim di footer sudah dihapus sebelumnya), `src/components/BirthdayStatus.tsx` (anotasi tangan `card.notes.openHint` di samping tombol, `aria-hidden`, membungkus ke bawah di layar sempit), `src/sections/Letter.tsx` (cap pos + garis pos di sudut kanan atas, `scroll-mt-24` agar cap pos tidak terpotong saat surat dibuka, arsir kiri di ≥1024 px, drop cap + highlight paragraf pertama), `src/components/SenderSignature.tsx` (`font-hand` 46 px, garis bawah amber, catatan `card.notes.letterNote`), `src/content/{types,card}.ts` (`letterHighlight`, `notes`), tes baru `Hero.test.tsx` dan `Letter.test.tsx` + pembaruan `SenderSignature.test.tsx`, `card.test.tsx` (**295 tes / 25 file**). QA: 0 overflow di 320–1366; postmark tidak menumpuk segel; 0 error konsol; build 125,85 KB gzip.

**15A (selesai 2026-12-19):** tambah `@fontsource-variable/caveat` (dimuat di `src/main.tsx`), token `--font-hand`, `--shadow-sticker`, `--shadow-sticker-amber` di `src/index.css`; tambah `DoodleHighlight`, `DoodlePostmark`, `DoodlePostlines`, `DoodleHatch`, `DoodleNumber`; `DoodleTape` mendapat props `variant` (`amber-stripe` default, `muted-dots`, `ivory-line`); 8 tes baru di `doodle.test.tsx` (**282 tes / 23 file**). QA font: hanya subset latin yang diunduh (`caveat-latin-wght-normal` 74,93 KB), `document.fonts.load` → `Caveat Variable: loaded`, 0 permintaan eksternal.

## Phase 16: Gerak lanjutan (selesai 2026-12-19)

**Tujuan:** membuat art doodle, ikon, dan transisi konten lebih hidup dan dinamis dengan gerak satu kali yang punya alasan; tanpa loop ambient baru, tanpa dependency baru, tanpa mengubah konten atau state.

| Sub-fase | Fokus | Status |
|---|---|---|
| 16A | Doodle & ikon: bintang, spark, selotip, stabilo, nomor section, ikon Kabar, cap pos | Selesai |
| 16B | Konten: surat bertahap, drop cap, foto pudar, angka hitung mundur, pesan masuk, kartu Kabar kembali | Selesai |
| 16C | Dokumen & QA rilis | Selesai |

**Files:** tambah `src/styles/motion-advanced.css`, `src/components/Countdown.test.tsx`, `src/components/doodle/doodle-motion.test.tsx`, `docs/superpowers/specs/2026-12-19-motion-advanced-design.md`, `docs/qa/2026-12-19-16-motion-advanced.md`; ubah `src/main.tsx`, `src/components/doodle/{DoodleStar,DoodleSpark,DoodleIcon,DoodleNumber,DoodleTape,DoodleHighlight}.tsx`, `src/components/{HeroDoodle,CandleDoodle,Countdown,PhotoFrame,SenderSignature}.tsx`, `src/sections/{Hero,Letter,Kabar,Candle,WaReply}.tsx`, tes `doodle.test.tsx`, `Hero.test.tsx`, `Letter.test.tsx`, `Kabar.test.tsx`, `Candle.test.tsx`, `PhotoFrame.test.tsx`, `DESIGN.md`, `PRD.md`, `PHASES.md`.

- [x] 16A Primitif doodle: `DoodleStar` menandai `star-core`, `DoodleSpark` membungkus inti dalam `spark-core`, `DoodleTape` memakai `tape-settle`, `DoodleHighlight` menukar `bg-amber` dengan kelas `doodle-highlight` (sapuan background-size), `DoodleNumber` menjadi `reveal draw` (path `doodle-line` + `pathLength=1`), `DoodleIcon` membawa `doodle-icon` + `data-icon`. `HeroDoodle` dan `CandleDoodle` memberi `star-core` + `--star-delay` bertingkat pada tiap bintang.
- [x] 16A Aturan CSS di `motion-advanced.css` (semua di dalam `@media (prefers-reduced-motion: no-preference)`): `star-twinkle`, `spark-pop`, `tape-settle`, `highlight-sweep`, `drop-settle`, `countdown-tick`, `icon-rock` / `icon-jolt` / `icon-turn`, `.postmark-stamp` (memakai `stamp-in`), `.rise-in` (memakai `kabar-reveal`). Dasar `.doodle-highlight` (background-image + size 100%) di luar guard supaya reduced-motion tetap penuh.
- [x] 16B Surat: bingkai 240 ms, bintang sudut 320, salam 360, garis bawah salam 520, paragraf berurutan 500/590/680/770/860 ms, spark pojok 760, tanda tangan 1000 ms (`SenderSignature` mendapat prop `delay`), drop cap `letter-drop`, cap pos `postmark-stamp`; `FLAP_MS = LETTER_FLAP_MS` dipakai untuk semua jeda.
- [x] 16B Konten lain: `Countdown` me-remount angka per nilai dengan `countdown-tick`; `PhotoFrame` memudar 0,5 dtk setelah `onLoad`; `Kabar` menganimasikan kartu yang kembali (initial/animate Motion) dan tombol "Ganti pilihan" memakai `rise-in`; `Candle` memakai `rise-in` untuk pesan penutup dan `reveal draw` + jeda 320 ms untuk stempel; `WaReply` memakai `rise-in` untuk umpan balik; heading Kabar/Lilin/Balasan memberi `reveal` pada bintang kiri-kanan.
- [x] 16B Sampul: teks header 160, kalimat pembuka 220, bintang margin 300, busur kiri 420, arsir 440 (dibungkus span agar `opacity-70` tidak tertimpa fill reveal), busur titik 520.
- [x] 16C Dokumen: `DESIGN.md` (status + Fase 16), `PRD.md` (FR-1, FR-3, FR-4, FR-24), `PHASES.md`, spesifikasi, laporan QA.
- [x] Gerbang statis: `npm run lint` 94 file lulus, `npm run typecheck` lulus, `npm test` **335 tes / 28 file** lulus, `npm run build` `index-DrQ0o-Q9.js` 390,23 kB (**127,01 kB gzip**), CSS 57,45 kB (11,80 kB gzip).
- [x] QA Chromium (1366×900, ?preview=1): 0 error konsol, 0 permintaan eksternal; 8 bintang sampul `star-twinkle` (jeda 0,22–0,815 dtk, transformBox fill-box), spark & spark surat `spark-pop`, selotip `tape-settle` (translate -50% & rotasi -6/4/-2 tetap), stabilo `0% → 100%` (0,55 dtk), drop cap `drop-settle` (opacity 0 → 1), ikon hover `icon-rock` / `icon-jolt` / `icon-turn`, cap pos `stamp-in` (1,06 → 1), nomor section `doodle-draw` (dashoffset 0), stempel lilin `doodle-draw`, pesan lilin & umpan balik balasan `kabar-reveal`; surat: paragraf 0,09 → 0,97 → 1 dengan jeda 0,5–0,86 dtk, tanda tangan 1 dtk; kartu Kabar kembali opacity 0,34 → 0,71 → 1; angka countdown di-remount tiap detik (`countdown-tick`).
- [x] QA reduced-motion (`reducedMotion: 'reduce'`): 0 animasi bintang, 0 reveal tersembunyi, surat langsung `inset(0%)` dengan semua paragraf opacity 1, cap pos `transform: none`, `drop-settle`/ikon/tape `animation-name: none`, stabilo `100% 100%`, transisi foto 0,00001 dtk.
- [x] QA responsif: overflow horizontal 0 px di 320, 360, 375, 414, 768, 1024, 1366, 1440; screenshot `docs/doodle-art/screenshots/motion16-*.png`.
- [x] antislop Delivery Gate (mode during): PASS; rincian di laporan QA.

**Temuan & perbaikan selama Phase 16:**

1. **Footer sampul tidak boleh `.reveal`:** baris status berada di bawah margin `-8%` IntersectionObserver saat state `before` (halaman hanya setinggi viewport, tidak bisa digulir) sehingga status tidak pernah muncul. Reveal dihapus dari footer; bintang footer ikut statis.
2. **`DoodleHatch` sampul:** animasi reveal dengan fill `both` menimpa `opacity-70` milik arsir (menjadi 100%). Reveal dipindah ke span pembungkus; arsir tetap 70%.
3. **Tes lama `DRAW_CASES`:** Biome menandai JSX tanpa key di dalam array (`useJsxKeyInIterable`) pada main sebelum Phase 16; array diubah memakai fungsi builder agar `npm run lint` kembali lulus.
4. **Tes Phase 16 dipisah:** `doodle.test.tsx` akan melewati 250 baris, jadi tes penanda gerak doodle ditaruh di `doodle-motion.test.tsx`.

## Phase 17: Loop sampul (selesai 2026-12-19)

**Tujuan:** halaman tunggu (sampul dengan hitung mundur) terasa hidup terus. Ilustrasi surat bergaya doodle, bintang, hati, dan garis putus-putus memakai loop ambient, bukan hanya animasi satu kali saat pertama muncul.

**Files:** tambah `src/styles/motion-hero.css`, `docs/superpowers/specs/2026-12-19-hero-loop-design.md`, `docs/qa/2026-12-19-17-hero-loop.md`, screenshot `docs/doodle-art/screenshots/motion17-01-sampul-{1366,375}.png`; ubah `src/main.tsx`, `src/components/HeroDoodle.tsx`, `src/components/doodle/DoodleEnvelope.tsx`, `src/sections/Hero.tsx`, `src/components/doodle/doodle.test.tsx`, `src/sections/Hero.test.tsx`, `DESIGN.md`, `PRD.md`, `PHASES.md`.

- [x] `HeroDoodle`: grup luar diberi `hero-doodle-float`, busur putus-putus amber `hero-arc-flow`, hati amber `hero-heart`, dan tiap bintang mendapat `--star-loop-delay` = indeks × 420 ms (di samping `--star-delay` untuk reveal).
- [x] `DoodleEnvelope`: hati amber diberi `envelope-heart` sehingga amplop header (dan amplop besar blok Balasan) berdenyut.
- [x] `Hero`: `HeroDoodle` memakai kelas `hero-live`; `DoodleStar` margin memakai `hero-star-loop`.
- [x] `motion-hero.css` (di dalam guard reduced-motion): `hero-doodle-float` 5,6 dtk (naik 7 px, miring 0,45°), `hero-star-twinkle` 3,4 dtk tanpa henti dengan jeda bergiliran (menggantikan kelip satu kali Phase 16 di sampul lewat selektor lebih spesifik), `envelope-heartbeat` dan `hero-heartbeat` 2,8 dtk dua denyut, `hero-arc-flow` 9 dtk linear (dashoffset 0 → -60). Goyang amplop header `envelope-float` 4,4 dtk dan hop hover tetap.
- [x] Gerbang statis: `npm run lint` 95 file lulus, `npm run typecheck` lulus, `npm test` **337 tes / 28 file** lulus, `npm run build` `index-CuJ-w1KG.js` 390,37 kB (**127,06 kB gzip**), CSS `index-IestCbfq.css` 58,97 kB (12,01 kB gzip).
- [x] QA Chromium (halaman `/` state `before`, 1366×900): amplop header `envelope-float` (infinite, 4,4 dtk) dan transform berubah antar sampel; `envelope-heartbeat` dan `hero-heartbeat` (infinite, 2,8 dtk) bergerak (skala 1 → 1,084); `hero-doodle-float` (infinite, 5,6 dtk) translateY -6,96 → -4,89 px; 8 bintang `hero-star-twinkle` infinite 3,4 dtk dengan jeda 0/0,42/…/2,94 dtk, 3 bintang bergerak dalam jendela 500 ms; bintang margin berkelip sekali per siklus (6 dari 24 sampel); `hero-arc-flow` dashoffset -17,67 → -25,78 px; hover amplop header → `envelope-hop, envelope-float`.
- [x] QA reduced-motion (`reducedMotion: 'reduce'`): semua loop `animation-name: none`, transform `none`, 0 reveal tersembunyi.
- [x] QA responsif: overflow horizontal 0 px di 320, 360, 375, 414, 768, 1024, 1366, 1440 selama loop berjalan; sisi kanan ilustrasi tetap di dalam viewport.
- [x] QA preview hari H: loop tetap berjalan sebelum surat dibuka, surat tetap terbuka (`hidden: false`), amplop blok Balasan berdenyut; 0 error konsol, 0 permintaan eksternal.
- [x] antislop Delivery Gate (mode during): PASS; rincian di laporan QA.

## Phase 18: Perbaikan glitch muat pertama (selesai 2026-12-19)

**Masalah:** saat halaman dibuka pertama kali atau di-refresh, sampul sempat tampil tidak utuh. Rekaman screencast Chromium sebelum perbaikan (cold load 1366×900): konten pertama muncul di 148 ms hanya berisi tanggal `31.12` + hitung mundur + tombol musik, dengan oval tanggal sebagai garis tipis di kiri angka, angka hitung mundur redup (animasi tick baru mulai), dan header, paragraf pembuka, ilustrasi surat, busur margin, serta arsir belum terlihat; ilustrasi mulai muncul di ~300 ms, paragraf di ~700 ms, halaman penuh baru ~1,1 dtk. Refresh menampilkan urutan yang sama.

**Penyebab:**
1. `.reveal` / `.wipe` / `.draw` pada elemen sampul (di atas lipatan) menyembunyikan elemen dengan `opacity: 0`, `scaleX(0.04)`, atau `stroke-dashoffset: 1` sampai IntersectionObserver berjalan setelah paint pertama; jeda 160–520 ms dan durasi 0,6 dtk membuat konten menyusul sampai ~1 dtk. Oval `.reveal.wipe` bahkan tampil sebagai garis vertikal tipis sebelum digores.
2. `Countdown` memasang kelas `countdown-tick` sejak render pertama, jadi keempat angka berdenyut dari opacity 0,35 saat halaman dimuat.

**Perbaikan:**
- `src/sections/Hero.tsx`: hapus `reveal`, `wipe`, `draw`, dan `--reveal-delay` dari semua elemen sampul (header, `DoodleEnvelope`, busur margin kiri, `DoodleStar` margin, busur titik, `DoodleOval`, paragraf, `DoodleHatch`, `HeroDoodle`); `DoodleHatch` kembali langsung tanpa span pembungkus; `key={unlockMode}` pada `DoodleOval` dihapus karena tidak ada wipe yang perlu diulang. `.envelope-live` tetap untuk loop goyang dan hover; selektor loop bintang di `motion-hero.css` menjadi `.hero-live .star-core` dan `.hero-star-loop .star-core`.
- `src/lib/tick.ts` (baru): `changedUnits(prev, next)` mengembalikan satuan hitung mundur yang nilainya berubah; diuji tabel 4 kasus di `src/lib/tick.test.ts`.
- `src/components/Countdown.tsx`: membandingkan nilai dengan render sebelumnya lewat `useRef` + `changedUnits`; kelas `countdown-tick` hanya dipasang pada satuan yang nilainya berubah, sehingga render pertama tidak berdenyut dan angka detik mulai berdenyut pada perubahan berikutnya.
- Sistem reveal tetap dipakai untuk konten di bawah lipatan (surat, foto, Kabar, lilin, balasan).

**Files:** tambah `src/lib/tick.ts`, `src/lib/tick.test.ts`, `docs/superpowers/specs/2026-12-19-first-load-fix-design.md`, `docs/qa/2026-12-19-18-first-load.md`, screenshot `docs/doodle-art/screenshots/fix18-01-sampul-{1366,375}.png` dan `fix18-02-first-content-1366.png`; ubah `src/sections/Hero.tsx`, `src/components/Countdown.tsx`, `src/styles/motion-hero.css`, `src/sections/Hero.test.tsx`, `src/components/Countdown.test.tsx`, `DESIGN.md`, `PRD.md`, `PHASES.md`.

- [x] Gerbang statis: `npm run lint` 97 file lulus, `npm run typecheck` lulus, `npm test` **341 tes / 29 file** lulus, `npm run build` `index--QC-VRai.js` 390,32 kB (**127,08 kB gzip**), CSS `index-DgbTReP2.css` 58,75 kB (11,98 kB gzip).
- [x] Screencast setelah perbaikan (cold load 1366×900): frame konten pertama 133 ms sudah lengkap (luminans 38,93, sebelumnya 21,6 di 148 ms); frame 150–3000 ms stabil (selisih 0,01–0,10 hanya dari loop). Refresh: frame 93 ms sudah lengkap (luminans 39,98) dan stabil. CLS 0,0089 (sebelumnya 0,007; ambang baik 0,1).
- [x] First paint (DOM saat app pertama render, state `before`): 0 `.reveal` di hero; header opacity 1 (lebar 147 px), paragraf opacity 1 (lebar 583 px), ilustrasi opacity 1 transform none, oval `transform: none` lebar 267 px, amplop `stroke-dashoffset: 0px` `stroke-dasharray: none`, empat angka opacity 1 dengan `animationName: none` tanpa kelas tick, `role="timer"` ada.
- [x] Tick: setelah 1,2 dtk hanya angka detik yang punya `countdown-tick` (opacity 0,93 saat animasi) dan span detik di-remount tiap detik; hari, jam, menit tetap `animationName: none`.
- [x] Loop setelah selektor baru: `envelope-float`, `envelope-heartbeat`, `hero-doodle-float`, `hero-heartbeat`, 8 bintang `hero-star-twinkle`, bintang margin `hero-star-twinkle`, `hero-arc-flow`; hover amplop → `envelope-hop, envelope-float`; arsir `opacity: 0.7`.
- [x] Regresi `?preview=1`: 0 `.reveal` di hero, tombol "Buka surat" dan ilustrasi opacity 1 di frame pertama; buka surat tetap bertahap (600 ms paragraf 0; 1000 ms 0,86/0,59/0,11; 1500 ms 1) dan cap pos `stamp-in`.
- [x] Reduced motion: semua loop `animation-name: none`, angka `none`, konten opacity 1, overflow 0.
- [x] Overflow horizontal 0 px di 320, 360, 375, 414, 768, 1024, 1366, 1440; 0 error konsol; 0 permintaan eksternal.
- [x] antislop Delivery Gate (mode during): PASS; rincian di laporan QA.

## Phase 19: Panel surat tidak bocor saat muat pertama + font siap sebelum render (selesai 2026-12-19)

**Masalah 1 (amplop kecil dan cap pos mengintip):** di buka pertama dan refresh, panel surat sempat tampil ±400 ms lalu hilang. Probe DOM: cold load `#surat` dilepas dari `hidden` di 234 ms dan disembunyikan lagi di 595 ms; refresh 108 ms sampai 486 ms. Selama itu tinggi halaman melonjak 900 → 1862 px dan `EnvelopeFlap`, `DoodlePostlines`, serta `DoodlePostmark` terlihat di tepi bawah viewport (cap pos di y = 804 pada viewport 900 px). Saat menekan "Tutup surat", panel juga sempat tersembunyi satu frame lalu muncul lagi untuk melipat. Penyebab: `useLetterOpening` menganggap muat pertama sebagai "baru ditutup" dan menahan `closing=true` selama `LETTER_CLOSE_MS` (400 ms).

**Masalah 2 (font berganti saat refresh):** frame pertama setelah refresh (117 ms) menampilkan judul `31.12` dengan font fallback (Fraunces belum siap), lalu pada 133 ms berganti ke Fraunces dan teks bergeser (CLS 0,0089).

**Perbaikan:**
- `src/lib/letter.ts`: tambah `shouldHoldLetterClose(wasOpen, isOpen, reduced)` yang hanya true saat surat berubah dari terbuka ke tertutup (dan bukan reduced-motion).
- `src/hooks/useLetterOpening.ts`: status tahanan diturunkan saat render dari perubahan `isOpen` (state `{ prevOpen, closing }`), timer pelepas 400 ms tetap di effect. Muat pertama (`prevOpen` false) tidak menahan panel; menutup surat tetap menampilkan lipatan 400 ms tanpa kedip.
- `src/lib/fonts.ts` (baru): `FONT_LOAD_QUERIES` (Fraunces 400, Fraunces italic 400, Instrument Sans 400, Caveat 400), `FONT_WAIT_TIMEOUT_MS = 400`, `waitForFonts(fonts, timeoutMs)` memakai Font Loading API dengan `Promise.race` batas waktu dan fallback aman bila font gagal.
- `src/main.tsx`: `createRoot().render` dijalankan setelah `waitForFonts(document.fonts)` selesai.
- Tes: `src/lib/letter.test.ts` +5 kasus `shouldHoldLetterClose`; `src/lib/fonts.test.ts` (baru) 10 tes (4 kueri, tanpa API, semua termuat, batas waktu, ditolak, batas default).

**Files:** tambah `src/lib/fonts.ts`, `src/lib/fonts.test.ts`, `docs/superpowers/specs/2026-12-19-letter-leak-fix-design.md`, `docs/qa/2026-12-19-19-letter-leak-font.md`, screenshot `docs/doodle-art/screenshots/fix19-01-sampul-refresh-1366.png` dan `fix19-02-bawah-sebelum-sesudah.png`; ubah `src/lib/letter.ts`, `src/lib/letter.test.ts`, `src/hooks/useLetterOpening.ts`, `src/main.tsx`, `DESIGN.md`, `PRD.md`, `PHASES.md`.

- [x] Gerbang statis: `npm run lint` 99 file lulus, `npm run typecheck` lulus, `npm test` **356 tes / 30 file** lulus, `npm run build` `index-BuGYrS1P.js` 390,85 kB (**127,30 kB gzip**), CSS `index-DgbTReP2.css` 58,75 kB (11,98 kB gzip).
- [x] Probe DOM cold load & reload: `#surat` tetap `hidden` sepanjang 2,2 dtk (satu log `hidden: true`), `docH` tetap 900, `postmarkVisible: false`; refresh saat surat terbuka: `hidden: true`, `docH: 900`, `scrollY: 0`.
- [x] Buka surat: `hidden: false`; cap pos `stamp-in` (skala 1,06 → `matrix(1)`); bibir amplop `70px 24px` berputar sampai -105°; paragraf reveal 1,00 (0,99 pada 1,4 dtk pertama). Tutup surat: 150 ms setelah klik `hidden: false`, `clip-path: inset(0% 0% 26,5%)` (melipat); `hidden` baru true ±390–400 ms setelah klik; buka lagi berhasil.
- [x] Font: pada frame hero pertama (`document.fonts.status: loaded`, Fraunces/Caveat/Instrument Sans `check` true, `h1` fontFamily `"Fraunces Variable", Georgia, serif`); refresh cold 116 ms, reload 57–61 ms. Screencast refresh final: frame 83 ms sudah lengkap dan Fraunces, selisih antar frame berikutnya 0,02–0,04 (hanya loop); cold load: konten 188 ms lengkap, CLS 0.
- [x] Reduced motion: buka surat 60 ms → `hidden: false`, `clip: inset(0%)`; tutup 60 ms → `hidden: true` (tanpa tahanan).
- [x] Regresi: 0 `.reveal` di hero, 4 angka opacity 1 tanpa tick saat first paint, tick detik mulai setelah 1,2 dtk, loop Phase 17 utuh, reveal surat tetap bertahap, overflow 0 px di 320–1440, 0 error konsol, 0 permintaan eksternal.
- [x] antislop Delivery Gate (mode during): PASS; rincian di laporan QA.

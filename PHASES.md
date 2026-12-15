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
- [ ] Auto-arm autoplay: provider memasang listener gesture pertama (`pointerdown`, `keydown`, `touchstart`) sekali; saat event pertama, jika ada `card.music` dan belum playing, panggil `play()`.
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

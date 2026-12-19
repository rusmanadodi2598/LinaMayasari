# QA Rilis 16 — Gerak Lanjutan (2026-12-19)

Kartu ulang tahun Lina Mayasari, 31 Desember 2026. Basis: `main` setelah PR #20 (`d2000b5`), branch `feat/motion-advanced`. Cakupan: Phase 16 (16A primitif doodle & ikon, 16B konten, 16C dokumen).

Build: `dist/assets/index-DrQ0o-Q9.js` 390,23 kB (127,01 kB gzip); `dist/assets/index-DrTNUACR.css` 57,45 kB (11,80 kB gzip).

## Gerbang statis

| Pemeriksaan | Hasil |
|---|---|
| `npm run lint` (Biome, 94 file) | Lulus |
| `npm run typecheck` (tsc -b) | Lulus |
| `npm test` (Vitest) | 335 tes / 28 file lulus |
| `npm run build` | Lulus, 127,01 kB gzip (< 150 kB) |

## Browser (headless Chromium, build produksi, zona Asia/Jakarta)

### Sampul & bintang

| Pemeriksaan | Hasil |
|---|---|
| Bintang ilustrasi `star-core` | 8 bintang `animation-name: star-twinkle`, `animation-duration: 0.8s`, `transform-box: fill-box`, jeda 0,22 / 0,305 / 0,39 / 0,475 / 0,56 / 0,645 / 0,73 / 0,815 dtk |
| Bintang setelah selesai | `opacity: 1`, `transform: matrix(1, 0, 0, 1, 0, 0)` |
| Bintang heading Kabar | 2 × `star-twinkle` (kiri-kanan), ikut `.reveal` |
| Spark Kabar | `spark-pop`, durasi 0,7 dtk |
| Reveal sampul (state `preview` dan `before`) | 9 elemen terlihat, 0 tersembunyi; `before`: 0 tersembunyi, status footer `opacity: 1` |
| Countdown | 4 angka `.countdown-tick` (`0.32s`); setelah 1,15 dtk angka detik berganti 34 → 33 dan node lama (`data-probe`) hilang (remount), angka lain tetap (probe ada) |

### Surat terbuka bertahap (klik "Buka surat", sampel per waktu)

| Waktu | Paragraf 1–5 | Drop cap | Stabilo | Cap pos |
|---|---|---|---|---|
| 120 ms | 0,00 semua | `animation-name: none` | `0% 100%` | `stamp-in`, skala 1,0597 |
| 420 ms | 0,00 semua | `drop-settle`, opacity 0 | `0% 100%` | skala 1,0597 |
| 900 ms | 0,09 / 0 / 0 / 0 / 0 | `drop-settle`, opacity 0 | `0% 100%` | skala 1,035 |
| 1300 ms | 0,97 / 0,92 / 0,78 / 0,48 / 0 | `drop-settle`, opacity 1 | 84,6% | skala 1 |
| 1900 ms | 1 / 1 / 1 / 1 / 1 | opacity 1 | `100% 100%` | `matrix(1,0,0,1,0,0)` |

| Pemeriksaan | Hasil |
|---|---|
| Jeda animasi paragraf | `0.5s / 0.59s / 0.68s / 0.77s / 0.86s` |
| Jeda tanda tangan | `1s` (prop `delay = FLAP_MS + 760`), garis bawah `0.52s` |
| Spark pojok surat (setelah digulir) | `spark-pop`, ter-reveal |
| Semua `.reveal` di `#surat` setelah digulir | 13 terlihat, 0 tersembunyi |
| Nomor section `02` | `data-revealed` ada, `stroke-dashoffset: 0px`, `animation-name: doodle-draw` |
| Ulang buka surat | Cap pos `stamp-in` mulai lagi (skala 1,06); paragraf kembali 0 → 0,97 → 1 dengan jeda sama; tidak ada konten tertinggal transparan |

### Foto, Kabar, lilin, balasan

| Pemeriksaan | Hasil |
|---|---|
| Selotip foto | `tape-settle`, jeda `0.16s`; `translate: -50%` dan `rotate: -6deg / 4deg / -2deg` tetap (posisi tengah tepi atas, selotip ikut miring bersama kartu) |
| Gambar foto | `opacity: 1`, `transition: opacity 0.5s`, `naturalWidth` 480/960/459 |
| Kartu foto belum ter-reveal saat kursor di foto | 2 kartu (2 kartu di luar layar korsel horizontal; wajar karena IntersectionObserver memotong scroll container) |
| Stabilo Kabar | `background-image: linear-gradient(rgb(231, 180, 92), rgb(231, 180, 92))`, `background-size: 100% 100%` |
| Hover ikon Kabar | `calm` → `icon-rock` (0,6 dtk, matrix −11,6°), `courage` → `icon-jolt` (0,55 dtk, translateY −2,9 px, skala 1,058), `luck` → `icon-turn` (0,65 dtk, matrix 15,7°) |
| Kembali dari "Ganti pilihan" | 3 kartu; opacity 0,34 → 0,71 → 1, skala 0,93 → 0,97 → 1 (0,22 dtk) |
| Stempel lilin | `data-revealed`, `stroke-dashoffset: 0px`, `animation-name: doodle-draw`, jeda 320 ms |
| Bintang lilin | 4 × `star-twinkle` (2 ilustrasi + 2 heading) |
| Pesan penutup lilin | `rise-in` → `animation-name: kabar-reveal`; asap `smoke-rise` 3,4 dtk |
| Umpan balik bagikan | `.rise-in` → `kabar-reveal`; amplop `envelope-float` (transform berubah antar sampel) |
| Konsol & jaringan | 0 error, 0 permintaan eksternal |

### Aksesibilitas

- Tidak ada kontrol baru; 11 perhentian Tab berurutan dari atas (musik → tutup surat → panah foto → kartu foto → 3 pilihan Kabar → Tiup lilin → kolom tulis → kirim → bagikan), semuanya outline amber solid.
- Target sentuh terlihat < 44 px: `[]`.
- Satu `h1`, lima `h2` (`Untuk Lina,`, `Foto kenangan`, `Satu kabar`, `Satu cahaya terakhir`, `Balas ke Dodi`), 3 area `aria-live`, `Dodi Rusmana` 1 kali di halaman.
- Semua elemen gerak dekoratif (`star-core`, `spark-core`, `tape-settle`, `DoodleNumber`) tetap `aria-hidden` / tidak masuk urutan Tab.
- Kontras tidak berubah: stabilo memakai amber dan `text-ink` yang sama (10,04:1).

### Responsif

Overflow horizontal 0 px di 320, 360, 375, 414, 768, 1024, 1366, 1440.

Jumlah `.reveal` belum ter-reveal setelah gulir penuh (semua yang belum ter-reveal adalah pengecualian yang sah):

| Lebar | Belum ter-reveal | Alasan |
|---|---|---|
| 320–414 | 8 | 4 nomor section di dalam pembungkus `hidden min-[480px]:inline-flex` + 4 kartu foto di luar layar korsel |
| 768 | 3 | kartu foto di luar layar korsel (2 per layar) |
| 1024–1440 | 2 | kartu foto di luar layar korsel (3 per layar) |

### Reduced motion (`reducedMotion: 'reduce'`)

| Pemeriksaan | Hasil |
|---|---|
| Bintang | 0 animasi `star-twinkle`, 0 bintang opacity 0 |
| Reveal sampul | 0 tersembunyi (9 terlihat) |
| Surat setelah klik 80 ms | `hidden: false`, semua paragraf opacity 1, `clip-path: inset(0%)`, cap pos `transform: none`, `drop-settle` none, stabilo `100% 100%` |
| Foto | 0 kartu tersembunyi, `tape-settle` none, transisi `0.00001s`, gambar opacity 1 |
| Ikon hover | `animation-name: none`, `transform: none` |
| Stabilo Kabar | `background-size: 100% 100%` |

## Temuan & perbaikan selama Phase 16

1. **Footer sampul `.reveal`:** baris status sempat diberi `.reveal`; di state `before` halaman hanya setinggi viewport dan footer jatuh di margin bawah observer (−8%) sehingga status tidak pernah muncul. Reveal dihapus dari footer; status `opacity: 1` di state `before`.
2. **Arsir sampul `opacity-70`:** animasi `.reveal` dengan fill `both` menimpa `opacity-70` sehingga arsir menjadi 100%. `.reveal` dipindah ke span pembungkus; arsir memakai `opacity-70` miliknya sendiri.
3. **`useJsxKeyInIterable`:** `DRAW_CASES` di `doodle.test.tsx` sudah gagal lint di `main` (JSX tanpa key di dalam array). Diubah memakai fungsi builder `() => <... />`.
4. **Batas 250 baris:** tes penanda gerak doodle dipisah ke `doodle-motion.test.tsx` (59 baris) agar `doodle.test.tsx` tetap 222 baris; aturan CSS baru ditaruh di `motion-advanced.css` (201 baris) karena `motion.css` sudah 372 baris.

## antislop Delivery Gate

Mode: during.

Design Read: kartu ulang tahun personal satu penerima; nuansa malam hangat; buku sketsa; palet Midnight Ink (ivory, muted, amber) dan tiga font lokal; standar aksesibel, cepat, tanpa pihak ketiga.

| Butir | Hasil | Bukti |
|---|---|---|
| Kedua state terisi | PASS | State `before`, `today`, `after` tetap; tidak ada state baru |
| Tanpa gaya tanpa-arah | PASS | Semua keyframe memakai token dan penanda yang sama dengan primitif doodle (star-core, doodle-line, doodle-highlight, tape-settle) |
| Tanpa boilerplate / snapshot animasi | PASS | Tidak ada loop ambient baru; semua gerak satu kali dan mengikuti bahasa pena (kelip, sapuan, cap, tempel) |
| Tanpa pola AI yang dipaksakan | PASS | Tidak ada parallax, bounce, atau efek kaca |
| Tanpa gradien ungu-ke-biru | PASS | Tidak ada tambahan warna baru; gradien hanya di tempat yang sudah ada |
| Hierarchy & alignment | PASS | Tidak ada elemen berpindah posisi akhir; transformasi hanya sementara (tape kembali ke tengah, cap pos kembali ke `matrix(1)`) |
| Tidak ada teks terpotong | PASS | Overflow 0 di 320–1440; screenshot sampul/surat/foto/Kabar/lilin/balasan 1366 dan 375 |
| Ikon konsisten & label aksi jelas | PASS | Tiga ikon Kabar memakai gaya pena yang sama; hanya reaksi hover yang berbeda |
| Placeholder / tautan mati | PASS | Tidak ada perubahan konten |
| Kontras teks & batas kontrol | PASS | Token sama; stabilo ink di amber 10,04:1; sebelum disapu teks tetap di atas latar aslinya |
| Empty / loading / gagal | PASS | Foto tetap punya fallback; gambar pudar hanya setelah `onLoad`; audio gagal tidak berubah |
| Font & ukuran | PASS | Tidak ada font atau ukuran baru |
| Tema | PASS | Satu tema malam; tidak ada perubahan warna |
| Aset gambar | PASS | `width`/`height` + `lazy` + `decoding="async"` tetap; tidak ada aset baru |
| Copy tanpa em dash | PASS | Tidak ada copy baru di UI |
| Bahasa & perilaku konsisten | PASS | Tidak ada teks baru; atribusi pengirim tetap 1 |
| Hover / focus / active / disabled / selected | PASS | Ikon hover baru; focus amber tetap; tombol yang sama |
| Target sentuh ≥ 44 px | PASS | `small: []` |
| Keyboard | PASS | 11 perhentian Tab berurutan, semua outline amber |
| Semantik HTML & ARIA | PASS | Tidak ada elemen semantik baru; `aria-hidden` tetap di semua dekorasi |
| Error / ketergantungan | PASS | 0 error konsol; 0 permintaan eksternal; tanpa dependency baru |
| Persistensi input | PASS | Tidak berubah (draf balasan, pilihan Kabar) |
| Reduced motion | PASS | Semua keyframe di dalam guard; reduced dengan hasil akhir penuh |
| Rencana haptic | PASS | Tidak ada haptic |
| Ekspor / shortcut | N/A | Tidak ada |

Deliberate exclusions: (1) bintang footer sampul statis karena baris status harus selalu terbaca di `before`; (2) paragraf surat tetap di-reveal ulang saat surat dibuka ulang, mengikuti koreografi buka yang sama dengan bibir amplop; (3) kartu foto di luar layar korsel belum ter-reveal sampai digulir (IntersectionObserver memotong scroll container horizontal); (4) nomor section di layar < 480 px berada di pembungkus `display: none` sehingga tidak ikut reveal.

## Keputusan rilis

Phase 16 tuntas: 16A–16C selesai, semua gerbang statis lulus, QA browser bersih, antislop Delivery Gate PASS. Screenshot: `docs/doodle-art/screenshots/motion16-*.png`.

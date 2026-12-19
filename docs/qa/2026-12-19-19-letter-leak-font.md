# QA Perbaikan 19 — Kebocoran Panel Surat dan Font Muat Pertama (2026-12-19)

Kartu ulang tahun Lina Mayasari, 31 Desember 2026. Basis: `main` setelah PR #23 (`029a18b`), branch `fix/letter-mount-leak`. Cakupan: Phase 19 (panel surat, amplop kecil, dan cap pos tidak bocor saat muat pertama/refresh; tutup surat tanpa kedip; font lokal siap sebelum render pertama).

Build: `dist/assets/index-BuGYrS1P.js` 390,85 kB (127,30 kB gzip); `dist/assets/index-DgbTReP2.css` 58,75 kB (11,98 kB gzip).

## Gerbang statis

| Pemeriksaan | Hasil |
|---|---|
| `npm run lint` (Biome, 99 file) | Lulus |
| `npm run typecheck` (tsc -b) | Lulus |
| `npm test` (Vitest) | 356 tes / 30 file lulus |
| `npm run build` | Lulus, 127,30 kB gzip (< 150 kB) |

## Gejala sebelum perbaikan

### Amplop kecil dan cap pos mengintip

Probe DOM (rAF) pada build `main` sebelum Phase 19, viewport 1366 × 900, halaman `/` state `before`:

| Kejadian | `#surat` | Tinggi halaman | Cap pos |
|---|---|---|---|
| Cold load 178 ms | hidden | 900 | tidak terlihat |
| Cold load 234 ms | **tidak hidden** | **1862** | y = 804, terlihat di viewport 900 px |
| Cold load 595 ms | hidden | 900 | tidak terlihat |
| Refresh 68 ms | hidden | 900 | tidak terlihat |
| Refresh 108 ms | **tidak hidden** | **1862** | y = 804, terlihat |
| Refresh 486 ms | hidden | 900 | tidak terlihat |

Screencast refresh frame 122 ms memperlihatkan `EnvelopeFlap` (amplop berhati), `DoodlePostlines`, dan `DoodlePostmark` ("KARTU ULANG TAHUN · 00.00") mengintip di tepi bawah layar; frame 522 ms kehilangan elemen itu (lonjakan beda frame 0,96). Bukti gambar: `docs/doodle-art/screenshots/fix19-02-bawah-sebelum-sesudah.png` (sisi kiri).

Penutupan surat sebelum perbaikan (probe rAF): klik "Tutup surat" → 1 frame `hidden: true` → 16 ms kemudian `hidden: false` (panel muncul lagi untuk melipat) → `hidden: true` ±390 ms kemudian.

### Font berganti saat refresh

Screencast refresh build sebelum Phase 19: frame 117 ms menampilkan judul `31.12` dengan font fallback (lebih sempit, bentuk berbeda), frame 133 ms berganti ke Fraunces (lebih lebar, paragraf turun) dengan beda wilayah judul 35,07 (mean diff); CLS 0,0089.

## Sesudah perbaikan

### Muat pertama dan refresh

| Kejadian | Hasil |
|---|---|
| Cold load `#surat` | tetap `hidden` selama 2,2 dtk pengamatan (satu log `hidden: true` di 98 ms); `docH` 900; `postmarkVisible: false` |
| Refresh `#surat` | tetap `hidden` (satu log di 46 ms); `docH` 900; `postmarkVisible: false` |
| Refresh saat surat sedang terbuka | setelah reload `hidden: true`, `docH` 900, `scrollY: 0` |
| Frame hero pertama (cold) | 111 ms; `document.fonts.status: loaded`; Fraunces, Caveat, Instrument Sans `check` true; `h1` fontFamily `"Fraunces Variable", Georgia, serif` |
| Frame hero pertama (reload) | 57–61 ms; font sama-sama siap |
| Screencast refresh | frame 83 ms langsung lengkap (luminans 38,99, Fraunces); beda antar frame berikutnya 0,02–0,04 (hanya loop); tidak ada lonjakan kebocoran panel |
| Screencast cold load | latar 88–121 ms, konten lengkap 188 ms (luminans 38,99); berikutnya 0,02–0,03; CLS 0 |

Bukti gambar: `docs/doodle-art/screenshots/fix19-01-sampul-refresh-1366.png` (frame pertama setelah refresh) dan sisi kanan `fix19-02-bawah-sebelum-sesudah.png`.

### Buka, tutup, buka lagi

| Langkah | Hasil |
|---|---|
| Buka surat 260 ms | `hidden: false`; cap pos `stamp-in` skala 1,0597; bibir amplop `matrix(-0.2585, -0.9660, …)` dengan origin `70px 24px` |
| Buka surat 1,66 dtk | bibir -105°; cap pos `matrix(1, 0, 0, 1, 0, 0)`; paragraf 1,00 / 1,00 / 1,00 / 1,00 / 0,99 |
| Tutup surat 150 ms | `hidden: false`, `clip-path: inset(0% 0% 26,5%)` (kertas sedang melipat, tidak ada kedip) |
| Tutup surat selesai | `hidden: true` ±390–400 ms setelah klik; log hanya satu transisi |
| Buka lagi | `hidden: false`, bibir kembali -105° |
| Reduced motion buka (60 ms) | `hidden: false`, `clip: inset(0%)` |
| Reduced motion tutup (60 ms) | `hidden: true` (tanpa tahanan) |

### Regresi

- Sampul: 0 `.reveal` di hero; header/paragraf/ilustrasi opacity 1; oval `transform: none` lebar 267 px; amplop `stroke-dashoffset: 0px`, `stroke-dasharray: none`; 4 angka opacity 1 tanpa tick; `role="timer"` ada.
- Tick: setelah 1,2 dtk hanya detik `countdown-tick` (opacity 0,88 saat animasi) dan di-remount tiap detik; hari/jam/menit `none`.
- Loop Phase 17: `envelope-float`, `envelope-heartbeat`, `hero-doodle-float`, `hero-heartbeat`, 8 bintang `hero-star-twinkle`, bintang margin, `hero-arc-flow`; hover amplop `envelope-hop, envelope-float`; arsir `opacity: 0.7`.
- Hari H (`?preview=1`): 0 `.reveal` di hero, tombol "Buka surat" dan ilustrasi opacity 1 di frame pertama; buka surat tetap bertahap (600 ms paragraf 0; 1000 ms 0,88/0,69/0,19; 1500 ms 1/1/1/0,98/0,91; 2300 ms semua 1) dan cap pos `stamp-in`.
- Reduced motion: semua `animation-name: none`, angka `none`, konten opacity 1, overflow 0.
- Overflow horizontal 0 px di 320, 360, 375, 414, 768, 1024, 1366, 1440; 0 error konsol; 0 permintaan eksternal.

## Tes baru

- `src/lib/letter.test.ts`: 5 kasus `shouldHoldLetterClose` (muat pertama tidak menahan, tutup dari terbuka menahan, reduced tidak menahan, masih terbuka tidak menahan, sedang dibuka tidak menahan).
- `src/lib/fonts.test.ts`: 10 tes (4 kueri font, jumlah kueri, tanpa API langsung selesai, semua kueri dipanggil, batas waktu saat font tak kunjung termuat, pemuatan ditolak tetap selesai, batas default ≤ 500 ms).

## Temuan & catatan

1. **Dua lapis glitch di muat pertama/refresh:** Phase 18 menghapus kilatan reveal di sampul; Phase 19 menghapus kilatan panel surat (amplop kecil + cap pos) yang ternyata berasal dari `useLetterOpening`, lalu menutup FOUT satu frame pada judul.
2. **Penutupan surat ikut membaik:** tahanan diturunkan saat render sehingga tidak ada frame sembunyi sebelum melipat; durasi lipat tetap 400 ms.
3. **Cold load sedikit lebih lambat (188 ms vs 100 ms):** render pertama menunggu font lokal siap (maks 400 ms) demi tipografi yang benar sejak frame pertama; refresh tetap cepat (83 ms).
4. **Font gagal dimuat:** `waitForFonts` mengembalikan selesai setelah batas waktu atau error, aplikasi tetap dirender dengan font fallback.

## antislop Delivery Gate

Mode: during.

| Butir | Hasil | Bukti |
|---|---|---|
| Kedua state terisi | PASS | State `before`, `today`, `after` tetap |
| Tanpa gaya tanpa-arah | PASS | Perbaikan berupa logika tahanan surat dan penantian font; tidak ada gaya baru |
| Tanpa boilerplate / snapshot animasi | PASS | Tidak ada animasi baru; kedipan berkurang |
| Tanpa pola AI yang dipaksakan | PASS | Tidak ada efek baru |
| Tanpa gradien ungu-ke-biru | PASS | Tidak ada warna baru |
| Hierarchy & alignment | PASS | Tidak ada elemen berpindah; tinggi halaman tetap 900 px sampai surat dibuka |
| Tidak ada teks terpotong | PASS | Overflow 0 di 320–1440; screenshot 1366 |
| Ikon konsisten & label aksi jelas | PASS | Tidak ada ikon/label baru |
| Placeholder / tautan mati | PASS | Tidak ada perubahan konten |
| Kontras teks & batas kontrol | PASS | Tidak ada perubahan warna |
| Empty / loading / gagal | PASS | Font gagal dimuat tetap merender dengan fallback |
| Font & ukuran | PASS | Font yang sama; dimuat sebelum render |
| Tema | PASS | Satu tema malam |
| Aset gambar | PASS | Tidak ada aset baru |
| Copy tanpa em dash | PASS | Tidak ada copy baru |
| Hover / focus / active | PASS | Hover amplop tetap; tidak ada kontrol berubah |
| Target sentuh ≥ 44 px | PASS | Tidak ada kontrol berubah |
| Keyboard | PASS | Tidak ada elemen fokus baru |
| Semantik HTML & ARIA | PASS | Markup semantik tidak berubah |
| Error / ketergantungan | PASS | 0 error konsol; 0 permintaan eksternal; tanpa dependency baru |
| Persistensi input | PASS | Tidak berubah |
| Reduced motion | PASS | Surat langsung terbuka/tertutup; semua animasi `none` |
| Rencana haptic | PASS | Tidak ada haptic |
| Ekspor / shortcut | N/A | Tidak ada |

Deliberate exclusions: (1) latar gelap sebelum bundle selesai dijalankan tetap ada (aplikasi CSR); (2) render pertama cold load menunggu font lokal maksimal 400 ms; (3) panel surat tetap punya tahanan 400 ms saat ditutup dari keadaan terbuka agar lipatannya terlihat.

## Keputusan rilis

Phase 19 tuntas: semua gerbang statis lulus, QA browser bersih, antislop Delivery Gate PASS.

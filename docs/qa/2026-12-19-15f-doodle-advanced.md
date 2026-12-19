# QA Rilis 15F — 2026-12-19

Kartu ulang tahun Lina Mayasari, 31 Desember 2026. Basis: `main` setelah PR #19 (`d1e72d2`), branch `qa/15f-doodle-advanced`. Cakupan: rilis Phase 15 (15A–15E) plus perbaikan dokumen.

Build: `dist/assets/index-CAqpsbZO.js` 389,08 kB (126,65 kB gzip); `dist/assets/index-DlGZ3cE8.css` 54,49 kB (11,22 kB gzip).

## Gerbang statis

| Pemeriksaan | Hasil |
|---|---|
| `npm run lint` (Biome, 91 file) | Lulus |
| `npm run typecheck` (tsc -b) | Lulus |
| `npm test` (Vitest) | 315 tes / 26 file lulus |
| `npm run build` | Lulus, 126,65 kB gzip (< 150 kB) |

## Browser (headless Chromium, build produksi, zona Asia/Jakarta)

### Tiga state waktu

| State | Hasil |
|---|---|
| `before` (default, 19 Des 2026) | `role="timer"` ada dan berdetak ("11 hari 01 jam 52 menit 38 detik" → "…37 detik"); tanpa tombol "Buka surat" |
| `today` (`?preview=1`) | Amplop pembuka lalu kertas naik; setelah 1,2 dtk `hidden=false`, `clip-path: inset(0%)`, amplop opacity 0, fokus `#surat`; cap pos "KARTU ULANG TAHUN", drop cap "T", highlight "hari itu juga hari ulang tahunmu."; teks "Dodi Rusmana" tepat 1 kali di halaman |
| `after` (jam 2 Jan 2027) | Footer "Arsip 31 Desember 2026."; timer tidak ada; "Buka surat" tetap membuka surat |

### Klik sekali per kontrol

- Musik: "Putar musik: Selamat Ulang Tahun oleh Jamrud" → "Jeda musik: …" → kembali.
- Foto: 5 kartu, tilt terhitung `-2.6deg, 1.8deg, -1.1deg, 2.2deg, -1.8deg`; 5 stempel tanggal tulisan tangan; bayangan `8px 8px`; panah: scrollLeft 0 → 838 → 0, "Foto sebelumnya" disabled di awal.
- Kabar: highlight "harapkan" amber; pilih "Keberanian" → 1 kartu, `kabar-choice=keberanian`, bayangan amber tetap, jawaban muncul; "Ganti pilihan" → 3 kartu, storage kosong, fokus "Ketenangan".
- Lilin: "Tiup lilin" → asap muncul, pesan penutup, tombol "Nyalakan lagi"; "Nyalakan lagi" → api menyala lagi.
- Balas: ketik → counter 16/300; href `wa.me` memuat teks terenkode; "Bagikan kartu" → fallback manual dengan input `aria-label="Tautan kartu:"`.
- Nomor section: 02, 03, 04, 05, 06 tampil di desktop (tersembunyi < 480 px).
- "Tutup surat" → surat tersembunyi, fokus kembali ke "Buka surat".
- Konsol: 0 error; permintaan eksternal: 0 (font Caveat/Fraunces/Instrument Sans lokal).

### Aksesibilitas & sentuh

- `lang="id"`, judul "31 Desember 2026"; 0 kontrol tanpa nama, 0 gambar tanpa alt, 0 field tanpa label, id unik, 0 elemen fokus di dalam `aria-hidden`, `target="_blank"` selalu `rel="noopener noreferrer"`.
- Heading: satu h1 (sampul), h2 "Untuk Lina,", "Foto kenangan", "Satu kabar", "Satu cahaya terakhir", "Balas ke Dodi".
- Target sentuh: semua kontrol terlihat ≥ 44 px (`small: []`), termasuk input tautan fallback.
- Keyboard: 31 perhentian Tab; semua kontrol fokus terlihat (outline amber).

### Responsif

Overflow horizontal 0 px di 320, 360, 375, 414, 540, 768, 1024, 1366, 1440.

### Reduced motion

Amplop opacity 0 dan kertas `inset(0%)` seketika setelah klik, `transition-duration` flap 0,00001 dtk, 0 elemen `.reveal` tertinggal transparan.

## Kontras (token warna, rumus WCAG)

| Pasangan | Rasio | Ambang |
|---|---|---|
| ivory #F4EBDD / ink #0A101C | 16,10 | teks 4,5 |
| muted #B9C1D0 / ink | 10,51 | teks 4,5 |
| amber #E7B45C / ink | 10,04 | teks 4,5 |
| muted / ink-2 #111A2B | 9,62 | teks 4,5 |
| ink / ivory | 16,10 | teks 4,5 |
| ink / amber (teks stabilo) | 10,04 | teks 4,5 |
| ink/70 di ivory (caption, stempel tanggal) | 6,63 | teks 4,5 |
| muted/70 di ink (placeholder) | 5,62 | teks 4,5 |
| ivory/90, ivory/85, ivory/80 di ink | 13,09 / 11,71 / 10,42 | teks 4,5 |
| border ivory/45 di ink | 4,01 | kontrol 3 |
| border ivory/40 di ink (termasuk sketsa kedua kartu) | 3,42 | kontrol 3 |

## Temuan & perbaikan selama Phase 15

1. **15B cap pos:** terpotong di atas viewport saat surat dibuka dan memicu overflow 3 px di 320/375 → `md:-top-20`, `right-3 w-[98px]` di ponsel, section `scroll-mt-24`. Arsir surat menumpuk tanda tangan → pindah ke sisi kiri luar panel (≥1024 px).
2. **15E bibir amplop:** framer-motion menulis inline `transform-origin: 50% 50%; transform-box: fill-box` pada `<g>` (menimpa kelas) → rotasi pindah ke kelas CSS `.envelope-flap`; transisi CSS tidak dijalankan pada elemen yang baru keluar dari `display:none` → kelas `--open` ditambahkan setelah dua `requestAnimationFrame`; gulir halus membuat flap terbuka di luar layar → lompatan ke `#surat` memakai `behavior: 'instant'`.
3. **15F kolom balasan:** input tautan fallback 34 px dan teks 12 px → `min-h-11` + `text-base`; textarea 15 px → `text-base` (16 px, sesuai DESIGN "kolom balasan 16–18 px", menghindari zoom otomatis iOS).
4. **Tes:** asumsi tes highlight Kabar `>?</span>` diperbaiki menjadi `>harapkan</span>?`.

## antislop Delivery Gate

Mode: during (dipilih untuk QA rilis ini; aturan diterapkan sambil jalan, ditutup laporan ini).

Design Read: kartu ulang tahun personal satu penerima; bahasa Indonesia kasual; nuansa malam hangat; mood buku sketsa; sistem = doodle art di atas palet Midnight Ink (ivory, muted blue, amber) dengan tiga font lokal; standar = aksesibel, cepat, tanpa dependensi eksternal.

| Butir | Hasil | Bukti |
|---|---|---|
| Kedua state terisi | PASS | 3 state waktu + semua kontrol terklik pada QA ini |
| Tanpa gaya tanpa-arah | PASS | Primitif doodle dipakai ulang lintas section; nomor section, cap pos, highlight, arsir, selotip berbagi token yang sama |
| Tanpa boilerplate / snapshot animasi | PASS | Tidak ada hero boilerplate, grid 3-kartu, atau keyframe meriah; gerak halus (api, amplop, reveal) |
| Tanpa pola AI yang dipaksakan | PASS | Tidak ada chart, timeline, atau peta tanpa kebutuhan |
| Tanpa gradien ungu→biru sebelum cek ada alasan | PASS | Nuansa malam dari palet sendiri; gradien hanya hangat di sekitar api |
| Hierarchy & alignment: tidak ada noise | PASS | Satu h1, lima h2 bernomor 02–06; tiap section satu aksen, satu aksi utama |
| Tidak ada teks terpotong / terhimpit | PASS | Screenshot 1366/375/320; overflow 0 px di 320–1440; cap pos & segel tidak tumpang |
| Ikon konsisten, label aksi jelas | PASS | Satu gaya guratan pena; tombol memakai kata kerja |
| Placeholder / sr-only / tautan mati | PASS | Tidak ada; semua kontrol teks nyata |
| Kontras teks & batas kontrol | PASS | Tabel kontras; stabilo 10,04:1; stempel tanggal 6,63:1; border kontrol ≥ 3,42:1 |
| Nilai kosong / loading / gagal / sukses | PASS | Audio gagal diabaikan; bagikan punya fallback manual; foto punya alt; tidak ada penantian panjang |
| Font & ukuran | PASS | Fraunces, Instrument Sans, Caveat lokal (@fontsource); Caveat hanya label pendek ≤ 46 px; `clamp()` untuk judul |
| Tema terang/gelap | PASS | Satu tema malam yang disengaja; kontras lulus di tema ini |
| Aset gambar | PASS | `width`/`height` + `loading="lazy"` + `decoding="async"`; tanpa gambar pihak ketiga |
| Copy: tanpa em dash, kasual, sesuai persona | PASS | `grep —` = 0 di `src`; nada Indonesia kasual; tidak ada nama/detail karangan |
| Bahasa, format, perilaku konsisten | PASS | Format tanggal Indonesia konsisten; "Dodi Rusmana" hanya di tanda tangan surat |
| Empty state | PASS | Tidak ada daftar kosong; galeri memuat 5 foto |
| Hover / focus / active / disabled / selected | PASS | `hover:` & `active:` lengkap; kartu foto menegak saat hover; disabled panah; selected Kabar (`aria-pressed`); fokus amber |
| Target sentuh ≥ 44 px | PASS | Diukur setelah membuka surat & fallback: `small: []` |
| Keyboard: scroll, tab, ESC, panah | PASS | 31 perhentian Tab, semua outline; galeri fokusabel; tanpa modal sehingga ESC tidak berlaku |
| Semantik HTML | PASS | `header/main/footer/section`, `ul/li` foto, `button` untuk aksi, `a[href]` WhatsApp |
| ARIA benar & tidak kontradiktif | PASS | `role="timer"` + `aria-live="off"`; status `aria-live="polite"`; dekorasi `aria-hidden`; input fallback ber-`aria-label` |
| Error / ketergantungan stabil | PASS | Konsol 0 error; 0 permintaan eksternal; tanpa dependency baru |
| Persistensi input saat reload | PASS | Draf balasan dan pilihan Kabar tersimpan; lilin sengaja menyala lagi (PRD FR-5) |
| Menghormati reduced motion | PASS | Tanpa amplop, kertas seketika, reveal langsung tampil |
| Rencana haptic | PASS | Tidak ada haptic |
| Tidak ada grafik garis mati / label berlebih | PASS | Tidak ada grafik |
| Ekspor / bagikan | N/A | Tidak ada fitur ekspor tabel |
| Shortcut keyboard | N/A | Tidak ada shortcut khusus |
| Desain responsif | PASS | Satu grid fluid; 320–1440 tanpa scroll horizontal |

Deliberate exclusions: (1) state lilin yang sudah ditiup tidak bertahan setelah reload (PRD FR-5: refresh merayakan ulang); (2) "Tutup surat" hanya di panel atas hero, tidak digandakan di bawah; (3) tidak ada toast, umpan balik memakai `aria-live` di tempat; (4) amplop pembuka hanya muncul selama transisi lalu memudar, bukan elemen tetap; (5) arsir, cap pos, doodle margin, dan nomor section semuanya dekoratif `aria-hidden`, tidak menambah beban pembaca layar.

## Keputusan rilis

Phase 15 tuntas: 15A–15F selesai, semua gerbang statis lulus, QA browser bersih, antislop Delivery Gate PASS.

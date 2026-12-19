# Draft Desain: Doodle Lanjutan (Phase 15)

**Tanggal:** 2026-12-19
**Penulis:** Dodi Rusmana
**Status:** Draf disetujui arahnya lewat mockup (`docs/doodle-art/mockup-advanced/index.html`, screenshot `docs/doodle-art/screenshots/advanced-*.png`); belum diimplementasikan.
**Dokumen terkait:** `DESIGN.md` (Fase 15, tabel Huruf, Interaksi dan gerak), `PRD.md` (FR-4, FR-14, FR-19), `PHASES.md` (Phase 15), `docs/superpowers/plans/2026-12-19-doodle-advanced.md`.

## Niat dan alasan

Gaya doodle sudah kuat di garis dan gerak (Phase 12–14), tetapi belum terasa sebagai **buku sketsa**: belum ada tulisan tangan, kertas belum miring dan bertekstur, belum ada cap pos, halaman masih bersih dari coretan pinggir. Lima rekomendasi yang disetujui lewat mockup:

1. Tulisan tangan untuk label kecil, coretan stabilo, drop cap, tanda tangan digambar.
2. Polaroid miring, tiga motif selotip, bayangan stiker keras, garis sketsa kedua.
3. Cap pos bundar dan arsir hatching.
4. Doodle pengisi margin dan arsir di sampul.
5. Bibir amplop terbuka saat "Buka surat".

Sekaligus **clean up pengirim**: nama pengirim hanya tampil satu kali, di tanda tangan surat. Sebelumnya muncul dua kali (kaki sampul "Dari Dodi Rusmana" dan tanda tangan surat).

## Prinsip

- **Tulisan tangan hanya untuk label pendek**: catatan pinggir, stempel tanggal, nomor section, tanda tangan. Paragraf, caption panjang, dan judul tetap Fraunces / Instrument Sans agar mudah dibaca.
- **Dekoratif dan tersembunyi**: semua doodle baru `aria-hidden="true"`, `focusable="false"`, `pointer-events-none`, `stroke="currentColor"` dengan ujung bulat (`DoodleProps` yang sudah ada).
- **Kontras aman**: coretan stabilo memakai teks `--color-ink` di atas `--color-amber` (10,04:1). Teks utama tidak diletakkan di atas arsir. Stempel tanggal di atas kertas memakai `text-ink/70` (6,63:1).
- **Gerak baru masuk guard** `@media (prefers-reduced-motion: no-preference)`; satu loop diam per section tetap dihormati (amplop sampul, api lilin, drift foto).
- **Konten tetap milik pengirim**: teks cerita hanya dari `src/content/card.ts`. Anotasi bawaan ("buka pelan-pelan →", "dibaca pelan-pelan ya…") adalah lapisan UI yang bisa diganti lewat `content`, bukan kenangan yang dikarang.
- **Tanpa dependency npm baru**: satu font tulisan tangan dimuat lokal sebagai woff2.

## Token dan font

| Token | Nilai | Dipakai |
|---|---|---|
| `--font-hand` | `"Caveat Variable", "Caveat", cursive` (400–700) | label tangan, catatan, nomor section, tangantangan, stempel tanggal |
| `--shadow-sticker` | `8px 8px 0 rgba(10, 16, 28, 0.6)` | polaroid (objek ivory di atas malam) |
| `--shadow-sticker-amber` | `4px 4px 0 var(--color-amber)` | kartu pilihan Kabar (objek ivory di atas malam) |
| `--font-hand-sm` | 20–24 px / 1,1 | stempel tanggal, nomor section |
| `--font-hand-md` | 24–27 px / 1,1 | catatan pinggir |
| `--font-hand-lg` | 44–48 px / 1 | tanda tangan pengirim |

Sumber font: `@fontsource-variable/caveat` (atau woff2 latin 75 KB yang sudah diunduh di mockup, `fonts/caveat-latin-wght.woff2`), `font-display: swap`, dimuat di `src/main.tsx` seperti Fraunces. Hanya subset latin.

## Komponen baru

1. **`DoodleHighlight`** — `<span>` blok amber solid, teks ink, padding `1px 9px 2px`, `transform: rotate(-1deg)`, `clip-path: polygon(0 14%, 99% 2%, 100% 86%, 2% 98%)` (coretan miring bergerigi). Props: `children` (teks), `className`. Dipakai maksimal dua tempat: satu frasa di surat, satu kata di kutipan Kabar.
2. **`DoodlePostmark`** — svg ±158 px: dua lingkaran luar (satu putus-putus), cincin dalam, `textPath` atas "KARTU ULANG TAHUN", bawah "31 · 12 · 2026", tengah "00.00" (Caveat) + "WIB". Warna `text-amber`, opacity 0,85, `rotate(-8deg)`. Tidak mengarang nama kota.
3. **`DoodlePostlines`** — tiga garis gelombang pos (86 × 46) di samping cap pos, amber 60%.
4. **`DoodleHatch`** — patch arsir: `<pattern>` garis diagonal 38° di dalam bentuk organik tertutup. Props: `tone?: 'amber' | 'ivory'`, `className`. Tanpa stroke tepi supaya menyatu dengan gambar.
5. **`DoodleNumber`** — nomor section dua digit (Caveat, 24 px) di dalam dua lingkaran doodle (satu lingkaran penuh, satu offset miring). Props: `value: string`, `className`.
6. **`DoodleTape` varian** — props opsional `variant?: 'amber-stripe' | 'muted-dots' | 'ivory-line'` (default `amber-stripe` = perilaku sekarang, tanpa pola: selotip amber + dua gurat ink). Varian memakai `<pattern>` di dalam svg: garis miring ink di amber, titik ivory di muted, garis putus-putus muted di ivory. `id` pola unik per instance (mis. `useId`) agar tidak bentrok saat beberapa selotip tampil.
7. **`DoodlePolaroid`** atau pembaruan `PhotoFrame` — lihat bagian Foto.

## Per section

### Sampul (`Hero`)

- **Cleanup pengirim**: hapus blok kanan footer ("Dari Dodi Rusmana"). Footer hanya berisi status tanggal kiri (`role="status"`). Nama pengirim hanya ada di tanda tangan surat.
- Header tetap: amplop doodle (Phase 14) + "Kartu untuk Lina" + pil musik. Tidak ada catatan "dari Dodi".
- Doodle margin (semua `aria-hidden`, tampil ≥ 820 px, disembunyikan di ponsel agar teks bersih):
  - busur garis putus-putus di kiri paragraf pembuka (96 × 60, muted 70%);
  - bintang kecil di kanan atas paragraf pembuka (30 px, ivory 75%);
  - busur titik-titik di bawah tombol utama (90 px, muted 70%).
- Ilustrasi: patch arsir amber (`DoodleHatch`, ±110 × 70) di bawah kiri bingkai, opacity 70%, di belakang svg.
- Tombol utama: anotasi tangan "buka pelan-pelan →" (Caveat 27 px, amber, rotate -3deg) di kanan tombol; `aria-hidden`; di < 480 px turun ke bawah tombol.
- Oval tanggal dan ilustrasi tetap memakai reveal + wipe/goresan (Phase 13).

### Surat (`Letter`, `SenderSignature`)

- **Cap pos** di sudut kanan atas panel (`absolute`, di luar kotak teks) + garis gelombang pos ke kanan; di < 820 px mengecil dan garis pos disembunyikan. `pointer-events-none`, `aria-hidden`.
- **Drop cap**: huruf pertama paragraf pertama (`T`) Fraunces 62 px amber, float kiri, dengan ring doodle amber (border-radius tangan + rotate -6deg).
- **Coretan stabilo** (`DoodleHighlight`) pada frasa "hari itu juga hari ulang tahunmu" di paragraf pertama.
- **Tanda tangan**: `SenderSignature` memakai `font-hand` 46 px ivory rotate -2,5° + `DoodleUnderline` amber; tetap satu-satunya atribusi pengirim. Catatan tangan "dibaca pelan-pelan ya…" (Caveat 24 px amber) opsional dari `content`.
- **Arsir** `DoodleHatch` amber di sudut kiri bawah panel (120 × 60, opacity 80%), di luar area teks.
- Segel `31.12` dan bingkai `LetterFrame` tidak berubah.
- Kop surat "Untuk Lina," tetap Fraunces italic; garis bawah tetap.

### Foto (`PhotoCarousel`, `PhotoFrame`)

- **Polaroid**: `PhotoFrame` figure ivory, padding `14px 14px 52px`, rotasi tetap per indeks `[-2.6, 1.8, -1.1, 2.2, -1.8]` derajat (`--tilt`); di hover rotasi netral 0 dan terangkat (gabung dengan `hover:-translate-y-1`). Rotasi tidak boleh menambah overflow horizontal track (track sudah `overflow-x: auto`).
- **Bayangan stiker**: `box-shadow: var(--shadow-sticker)` pada figure; hapus shadow lembut lama bila ada.
- **Selotip**: tiga motif berurutan `index % 3` (amber garis, muted titik, ivory polos), lebar 104 × 30, `-top-15px`, rotasi selang-seling `[-5, 4, -2]` derajat. `DoodleTape variant`.
- **Stempel tanggal**: di bawah caption, teks tangan Caveat 20 px `text-ink/70` berisi tanggal foto bila tersedia di `content` (field opsional `dateLabel`), mis. "06 · 12 · 2026". Jika kosong, tidak ditampilkan.
- **Caption panjang tetap Instrument Sans 15 px `text-ink/70`** (bukan tulisan tangan) demi keterbacaan; hanya label pendek yang memakai tangan.
- Drift Ken Burns foto aktif tidak berubah.

### Kabar (`Kabar`)

- **Coretan stabilo** pada satu kata kunci kutipan. Data baru `kabar.questionHighlight?: string` di `src/content/card.ts`; komponen memecah `question` di kata itu (harus substring; tes konten memastikan).
- **Kartu pilihan**: `box-shadow: var(--shadow-sticker-amber)`; tambah outline sketsa kedua via `::before` (border 1,5 px ivory 40%, offset -6px -5px -4px -6px, rotate -0.9deg, radius tangan). `aria-pressed`, `stamp-in`, selotip, dan garis bawah aktif tetap.
- **Nomor section** "04" (`DoodleNumber`) di kiri judul, disembunyikan di < 480 px.

### Lilin (`Candle`) dan Balasan (`WaReply`)

- Nomor section "05" dan "06" dengan `DoodleNumber` di kiri judul (sembunyi < 480 px).
- Tidak ada perubahan lain pada lilin dan balasan di fase ini.
- Nomor untuk Sampul tidak ditampilkan (tanggal sudah menjadi judul); Surat "02", Foto "03".

## Gerak: bibir amplop terbuka

- Saat tombol "Buka surat" ditekan, **sebelum** kertas naik:
  - 0–240 ms: bibir amplop (segitiga lipatan atas) berputar dari 0° ke -105° dengan sumbu di garis lipat atas amplop, `ease-in-out`.
  - 240–840 ms: kertas naik seperti sekarang (`clip-path` + `y`, `LETTER_OPEN_MS` 600 ms), dimulai 240 ms setelah klik.
- Saat ditutup: kebalikannya; bibir kembali menutup dalam 200 ms setelah kertas turun (`LETTER_CLOSE_MS` tetap 400 ms, flap menutup di 400–600 ms atau langsung).
- Implementasi: `EnvelopeFlap` svg (`viewBox 0 0 140 110`, badan & flap terpisah; garis ivory, isian `ink-2`, hati amber) diposisikan di atas panel surat, `aria-hidden`; transform CSS `rotate(-105deg)` dengan `transform-box: view-box; transform-origin: 70px 24px` (koordinat setara mockup 140 × 110), transisi diatur lewat `m` (framer-motion) atau kelas CSS dengan durasi dari `lib/letter.ts`.
- Konstanta baru di `src/lib/letter.ts`: `LETTER_FLAP_MS = 240`; total buka = flap + kertas (840 ms). `prefers-reduced-motion`: semua 0 ms, tanpa flap (kertas langsung terbuka seperti sekarang).
- Tes: update `src/lib/letter.test.ts` untuk total durasi; tes render memastikan flap ada dan punya kelas/atribut yang tepat.

## Data dan konten (`src/content/card.ts`, `types.ts`)

- `kabar.questionHighlight?: string` — satu kata/frasa yang ada di `kabar.question`.
- `photos[i].dateLabel?: string` — label tanggal pendek untuk stempel tangan (opsional).
- `notes?: { openHint?: string; letterNote?: string }` — anotasi bawaan UI (opsional; default "buka pelan-pelan →" dan "dibaca pelan-pelan ya…").
- `sender` tetap satu-satunya sumber nama pengirim; footer sampul tidak lagi memakainya.

## Aksesibilitas, performa, QA

- Font tambahan ±75 KB woff2 lokal, `font-display: swap`, tidak memengaruhi LCP teks tanggal (Fraunces tetap font utama).
- Semua elemen dekoratif `aria-hidden` + `focusable="false"`; anotasi tangan memakai `aria-hidden` agar tidak dibacakan sebagai bagian kalimat.
- Kontras: sticker ink/amber 10,04:1; stempel tanggal `text-ink/70` di ivory 6,63:1; coretan tidak pernah dipakai di belakang teks ivory/amber tipis.
- Reduced motion: tanpa flap, tanpa rotasi hover baru (hover tilt diizinkan sebagai transisi 0,01 ms), semua elemen langsung tampil.
- QA browser 320–1440: tidak ada overflow horizontal akibat rotasi polaroid/tanda tangan jagged; cap pos tidak menutupi segel atau judul; caption panjang tidak terpotong.
- Anggaran JS tetap < 150 KB gzip (font tidak dihitung ke JS).

## Yang sengaja tidak diambil dari mockup

- Kota "JAKARTA" pada cap pos diganti teks netral "KARTU ULANG TAHUN" (tidak mengarang lokasi).
- Caption foto panjang tetap Instrument Sans, bukan Caveat.
- Catatan penjelas mockup ("selotipnya beda-beda…", "kartu dicap turun…") tidak masuk aplikasi.
- Tidak ada perubahan pada teks cerita, foto, atau urutan section.

## Risiko

- Caveat pada label kecil bisa kurang terbaca di 320 px; mitigasi: ukuran minimal 20 px, hanya label pendek, dan dites di 320.
- Rotasi polaroid bisa mendorong lebar track; mitigasi: `overflow-x: auto` pada track sudah ada, QA overflow semua lebar.
- Flap menambah durasi buka surat (600 → 840 ms); mitigasi: tetap di bawah 1 detik, dihormati sebagai satu transisi, reduced-motion 0 ms.
- Outline sketsa kedua kartu Kabar memakai pseudo-element; pastikan tidak menutupi teks dan tidak mengganggu `aria-pressed` (decorative, `pointer-events-none`).

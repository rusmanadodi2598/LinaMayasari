# DESIGN.md: 31 Desember, tanggal yang dilingkari

**Proyek:** Kartu ulang tahun untuk Lina Mayasari, dari Dodi Rusmana

**Tanggal:** 31 Desember 2026, 00.00 WIB (`Asia/Jakarta`)

**Status:** Gaya doodle art disetujui. Hitung mundur wajib dipertahankan. Phase 12A sampai 12F selesai: sampul, surat (versi malam), galeri foto, Kabar, lilin, dan balasan sudah memakai doodle; QA rilis lulus (`docs/qa/2026-12-19-12f-release.md`). Phase 13 menghidupkan gerak doodle; Phase 14 menghidupkan amplop. Phase 15 (doodle lanjutan: tulisan tangan, polaroid, cap pos, arsir, bibir amplop) selesai (15A–15F, 2026-12-19) dengan QA rilis `docs/qa/2026-12-19-15f-doodle-advanced.md`; spesifikasi di `docs/superpowers/specs/2026-12-19-doodle-advanced-design.md`. Phase 16 (gerak lanjutan: bintang, spark, selotip, stabilo, ikon, surat bertahap, foto pudar) selesai (16A–16C, 2026-12-19); spesifikasi di `docs/superpowers/specs/2026-12-19-motion-advanced-design.md`. Phase 17 (loop ambient sampul untuk ilustrasi surat, bintang, hati, dan garis putus-putus) selesai (2026-12-19); laporan QA `docs/qa/2026-12-19-17-hero-loop.md`. Phase 18 (perbaikan glitch muat pertama: sampul tampil utuh sejak frame pertama, denyut hitung mundur mulai setelah nilai berubah) selesai (2026-12-19); laporan QA `docs/qa/2026-12-19-18-first-load.md`. Phase 19 (panel surat, amplop kecil, dan cap pos tidak lagi bocor sesaat saat muat pertama; render pertama menunggu font lokal; tutup surat tanpa kedip satu frame) selesai (2026-12-19); laporan QA `docs/qa/2026-12-19-19-letter-leak-font.md`. Perilaku kartu tetap mengacu ke [PRD.md](PRD.md); riwayat pengerjaan ada di [PHASES.md](PHASES.md).

## Konsep

Bayangkan halaman terakhir kalender. Seseorang sudah melingkari angka **31** dengan pena. Ujung garisnya bertumpuk sedikit di kanan atas. Saat Lina membuka surat, lengkung yang sama muncul di segel, lalu di bawah nama pengirim. Di akhir kartu, lengkung itu menjadi asap lilin.

Sampul dan suratnya biru malam; gambar di keduanya seperti dibuat dengan pena gel putih, dengan amber sebagai aksen. Biarkan bagian tengah surat bersih. Perhatian pertama jatuh pada tanggal, lalu pada tulisan Dodi.

**ENERGY 2 / RHYTHM 2 / MOTION 2.** Satu gambar utama per bagian. Sampul lapang, surat tenang, foto berdekatan, lalu ruang kosong di sekitar lilin. Gerak hanya menandai perubahan yang bisa dirasakan Lina.

## Cara menggambar

| Unsur | Aturan gambar | Batas pemakaian |
|---|---|---|
| Lingkar tanggal | Oval sedikit miring. Tarik satu kali, lewati titik awal sebentar, lalu angkat pena. Sisakan jarak dari angka. | Lingkari `31` saja. Titik amber dan `12` tetap di luar. |
| Bintang dan meteor | Empat ujung tak sama panjang. Ekor meteor berupa dua garis lengkung, satu lebih pendek. | Satu gugus kecil di sudut kosong sampul. Jangan menabur bintang di belakang teks. |
| Garis bawah | Satu sapuan dangkal yang naik sedikit di ujung kanan. | Di bawah nama pengirim, salam surat, atau jawaban Kabar yang dipilih. Jangan menggarisbawahi satu paragraf. |
| Kertas dan foto | Satu lipatan sudut atau selotip dengan dua ujung bergerigi. | Di tepi bingkai, bukan di atas foto. Biarkan sebagian bingkai polos. |
| Api dan asap | Tiga gurat pendek mengitari api. Setelah padam, satu garis asap mengulang lengkung tanggal. | Gurat hilang bersama api. Sisakan ruang untuk pesan penutup. |

Gunakan SVG lokal dengan `stroke="currentColor"`, `fill="none"`, ujung dan sambungan bulat. Tebal garis utama 2 px, detail 1,5 px. Buat ketidakteraturan lewat bentuk kurva, bukan filter, garis putus-putus acak, atau posisi yang berubah setiap render. Maksimal dua aksen kecil di sekitar gambar utama.

Contoh goresan untuk `31`. Pasang SVG di dalam pembungkus angka yang berukuran mengikuti teks. Beri ruang di sekeliling angka dan sebelum titik. Angka tetap teks HTML, bukan bagian dari SVG.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 96"
     preserveAspectRatio="none" aria-hidden="true" focusable="false"
     fill="none" stroke="currentColor" stroke-width="2"
     stroke-linecap="round" stroke-linejoin="round" pointer-events="none">
  <path vector-effect="non-scaling-stroke"
        d="M94 10 C62 -1 8 10 5 48 C1 84 47 101 89 83 C123 69 126 22 91 12 Q78 8 64 10" />
</svg>
```

Semua coretan dekoratif mengikuti contoh itu: tidak menerima klik atau fokus, tidak dibacakan, dan tidak membawa informasi yang hanya tersedia di gambar. Jangan memutar teks, foto, tombol, atau area sentuh agar terlihat buatan tangan.

## Warna dan bahan

Pakai token Tailwind di [`src/index.css`](src/index.css). Warna pena mengikuti permukaan. Amber menandai tanggal, segel, api, dan interaksi penting.

| Token | Nilai | Peran |
|---|---|---|
| `--color-ink` | `#0A101C` | Sampul malam, latar seluruh kartu, tinta di bidang terang |
| `--color-ink-2` | `#111A2B` | Bidang gelap saat foto belum tersedia |
| `--color-ivory` | `#F4EBDD` | Bingkai foto, pena terang di malam hari |
| `--color-muted` | `#B9C1D0` | Keterangan waktu dan teks pendamping pada latar gelap saja |
| `--color-amber` | `#E7B45C` | Titik `31.12`, segel bertulisan ink, api, fokus di latar gelap |

**Kontras WCAG pada warna solid:** ivory dan ink 16,10:1; muted di ink 10,51:1; amber dan ink 10,04:1; muted di ink-2 9,62:1. Amber di ivory hanya 1,60:1. Di malam, teks dan garis pena memakai ivory, amber menandai segel dan aksi penting. Segel amber dengan tulisan ink.

Pertahankan latar malam panel surat tanpa tekstur kertas. Batasi bayangan pada tepi panel yang terangkat. `SceneSeam` menyambung bidang gelap dan terang dengan gradasi tipis setinggi 96 px, tanpa teks di atasnya. Cahaya hangat hanya di dekat sumbu lilin. Hindari efek kaca, kilau di setiap tombol, dan pola kertas bergaris di belakang paragraf.

## Huruf dan tata letak

Kesan tulisan tangan datang dari gambar di sekitar huruf. Pertahankan font lokal yang sudah ada (Fraunces, Instrument Sans, ditambah Caveat khusus label pendek) agar nama, pesan panjang, dan kontrol mudah dibaca di ponsel.

| Elemen | Font | Ukuran / tinggi baris |
|---|---|---|
| `31.12` | Fraunces Variable | `clamp(4rem, 22vw, 13rem)` / 1; sediakan ruang untuk oval |
| Salam dan judul bagian | Fraunces Variable | `clamp(1.75rem, 5vw, 3rem)` / 1,15 |
| Nama pengirim dan penutup | Fraunces Variable | 20 sampai 24 px / 1,35 |
| Isi surat dan kolom balasan | Instrument Sans Variable | 16 sampai 18 px / 1,65 |
| Tombol, status, caption | Instrument Sans Variable | 14 sampai 16 px / 1,5 |
| Angka hitung mundur | Instrument Sans Variable | 24 sampai 30 px / 1,2; `tabular-nums` |
| Nomor section, stempel tanggal, catatan pinggir, tanda tangan | Caveat Variable (lokal, `--font-hand`) | 17 sampai 46 px / 1,1; hanya label pendek, bukan paragraf |

- **Ponsel:** satu kolom, tepi 20 px pada 320 px dan 24 px mulai 375 px. Jika ruang sempit, hilangkan bintang tambahan dulu. Jangan kecilkan isi surat atau sembunyikan tombol. Hitung mundur boleh menjadi dua baris berisi dua satuan per baris.
- **Layar lebar:** pertahankan lebar baca surat maksimal 60ch. Sampul maksimal 48rem untuk blok tanggal, korsel boleh lebih lebar. Gunakan ruang kosong di tepi, jangan menggandakan doodle untuk mengisinya.
- **Jarak:** 8 px antara label dan isian, 12 px antarkontrol, 20 px antarparagraf, 64 sampai 96 px antarbagian. Sediakan minimal 12 px antara gambar tepi dan teks isi. Jangan memotong garis fokus.

## Urutan kartu

### 1. Sampul malam · `Hero`, `BirthdayStatus`, `Countdown`, `MusicControl`

Di kiri atas tulis “Kartu untuk Lina”, di kanan letakkan kontrol musik. Tanggal rata kiri di bagian tengah sampul setinggi minimal `100svh`. Satu gugus bintang mengimbangi tanggal di sisi kanan atas, jauh dari tombol musik. Di bawah tanggal ada kalimat pembuka, lalu status waktu. Pembaca layar mendengar “31 Desember 2026” sekali.

| Waktu WIB | Yang terlihat |
|---|---|
| `before`, sebelum 31 Desember 2026 | Di bawah kalimat pembuka, tampilkan hitung mundur hari, jam, menit, dan detik dengan pemisah titik amber. Perbarui tiap detik, `aria-live="off"`. Cantumkan waktu buka dalam WIB. Sembunyikan tombol surat. |
| `today`, sepanjang 31 Desember 2026 | Satu meteor melintas di atas tanggal. Tampilkan status hari ini dan “Buka surat”. Meteor tidak berulang saat surat dibuka. |
| `after`, mulai 1 Januari 2027 | Tanggal dan oval tetap ada. Tampilkan catatan arsip dan akses ke surat tanpa hitung mundur atau animasi kedatangan. |

Bila musik tersedia, pertahankan pemutaran pada interaksi pertama, bukan saat halaman dimuat atau digulir. Tampilkan label “Putar musik” atau “Jeda musik”. Lima batang visualizer menyerupai gurat pena pendek. Jika audio gagal, jelaskan kendalanya tanpa menghalangi surat.

### 2. Surat · `Letter`

Segel `31.12` memakai dua lengkung yang sedikit berbeda. Saat dibuka, kedua bagian terpisah dan panel malam terbuka dari atas. Salam, paragraf, dan nama pengirim rata kiri. Surat memakai latar malam yang sama dengan sampul: bingkai doodle di tepi panel, gugus bintang kecil di kiri atas, sapuan pena di kanan bawah, salam italic dengan satu sapuan, nama pengirim dengan satu sapuan. Bagian tengah surat tetap bersih. Tidak ada hiasan di sela paragraf.

Fokus berpindah ke awal surat. “Tutup surat” mengembalikan fokus ke tombol pembuka. Saat tertutup, isi surat dan semua bagian berikutnya tidak masuk urutan Tab.

### 3. Foto kenangan · `Photos`, `PhotoCarousel`, `PhotoFrame`

Korsel horizontal tiga bingkai per layar di desktop, dua di tablet, dan satu setengah kartu di ponsel; setiap kartu adalah bingkai kertas gading dengan foto 4:5, caption 15 px di bawah, dan berhenti pada tiap kartu saat digulir. Judul “Foto kenangan” memakai Fraunces dengan kata “kenangan” italic amber. Di kanan judul ada dua tombol bundar 44 px berisi panah doodle. Selotip amber bergerigi berada di tengah tepi atas bingkai pertama saja. Jangan menutupi wajah atau mewarnai ulang foto. Foto paling depan boleh ber-drift Ken Burns halus (zoom 1 ke 1.05, 12 detik, alternate); ini pengecualian ambient seperti denyut beat: satu elemen, hanya `prefers-reduced-motion: no-preference`, dan statis saat reduced-motion. Panah navigasi hanya tombol di baris judul; coretan dekoratif lain tidak boleh menyerupai panah navigasi.

Geser bebas di ponsel, satu halaman per klik panah. Hanya jalur foto yang bergulir horizontal. Pertahankan ruang foto selama memuat, gunakan `alt` asli dan tampilkan keterangan pengganti bila gambar gagal. Jangan membuat foto pengganti.

### 4. Satu kabar · `Kabar`

Seluruh blok Kabar dibingkai bingkai sketsa ivory tipis (`DoodleFrame`) dengan sudut tak rata. Di tengah atas ada spark doodle amber; judul “Satu kabar” memakai Fraunces dengan kata “kabar” italic amber, diapit dua bintang kecil di layar lebar, dan bergaris bawah doodle amber. Pertanyaan memakai Fraunces italic 21 sampai 26 px. Tiga pilihan (Ketenangan, Keberanian, Keberuntungan) berupa kartu kertas gading bersudut tangan (radius 10 sampai 13 px, border ink 2 px) dengan ikon doodle pena di dalam lingkaran: bulan sabit untuk Ketenangan, kilat untuk Keberanian, semanggi empat daun untuk Keberuntungan. Teks kartu 15 px semibold ink. Biarkan kartu turun baris bila perlu. Kartu aktif: border ink penuh, ikon berlatar amber, selotip amber kecil di tepi atas kartu, garis bawah doodle ink di bawah label, dan `aria-pressed="true"`. Di kertas, teks dan garis kontrol memakai ink; amber hanya untuk aksen dekoratif. Sebelum ada pilihan, area pesan kosong. Jawaban tampil sebagai satu paragraf Fraunces italic 23 px di tengah, maksimal 42ch, di `aria-live="polite"`. Pilihan valid yang tersimpan lokal mendapat penanda yang sama saat kartu dibuka lagi. Setelah satu pilihan dipilih, dua kartu lain menghilang dengan animasi keluar 220 ms (tanpa gerak saat reduced-motion) sehingga hanya kartu terpilih dan jawabannya yang tampil. Tombol “Ganti pilihan” di bawah jawaban mengembalikan ketiga kartu, menghapus pilihan tersimpan, mengosongkan jawaban, dan memindahkan fokus ke kartu pertama.

### 5. Satu cahaya terakhir · `Candle`

Komposisi tetap di tengah dan dibingkai bingkai sketsa ivory (`DoodleFrame`) seperti Kabar, dengan spark amber di atas judul “Satu cahaya terakhir” (kata “terakhir” italic amber, diapit dua bintang, bergaris bawah doodle amber) dan subjudul Instrument Sans kecil. Lilin digambar dengan pena: badan gading ramping bergaris amber miring, tetes lilin ink, api amber berinti gading, tiga gurat pendek di tiap sisi api, dan dua bintang kecil; api bergaya sway dan flicker, berdenyut mengikuti beat. Setelah padam, satu garis asap melengkung naik dari sumbu. Di bawah lilin ada stempel bundar amber kecil bertuliskan `31.12`. Tombol “Tiup lilin” memakai bidang ivory dengan garis ganda miring seperti tombol sampul; aksi juga bisa dengan geser ke atas di api. Api dan cahaya padam, asap muncul, lalu pesan penutup tampil sebagai paragraf Fraunces italic 23 px di area `aria-live="polite"`. Confetti hanya pada tiupan pertama. “Nyalakan lagi” mengembalikan api tanpa mengulang perayaan.

### 6. Balas ke Dodi · `WaReply`

Blok balasan dibingkai bingkai sketsa ivory (`DoodleFrame`) dan dibuka dengan amplop doodle berhati amber di atas judul “Balas ke Dodi” (kata “Dodi” italic amber, diapit bintang, bergaris bawah doodle amber). Kolom tulis berada dalam kartu ink-2 bersudut tangan dengan garis ivory 40% dan selotip amber di tepi atas; label dan petunjuk di dalam kartu, kolom mengetik rata kiri bergaris ivory 25% dengan fokus amber, hitungan karakter di kanan bawah kartu. Tombol “Kirim pesan balik ke Dodi” memakai gaya tombol utama doodle dengan panah doodle; “Bagikan kartu” adalah tombol sekunder bersudut tangan bergaris ivory. Pertahankan batas karakter dan draf lokal. Pesan kosong memakai teks bawaan pengirim. WhatsApp hanya terbuka setelah tautannya dipilih. Blok ditutup spark doodle kecil di bawah catatan.

“Bagikan kartu” adalah aksi sekunder. Gunakan Web Share, lalu salin tautan bila tidak tersedia, lalu tampilkan tautan untuk disalin manual. Buang parameter pratinjau dan hash. Beri umpan balik yang bisa dibaca pembaca layar. Membatalkan panel berbagi bukan kegagalan.

## Interaksi dan gerak

- **Kontrol:** bidang sentuh minimal 44 × 44 px. Aksi utama memakai bidang ivory dan teks ink di malam hari. Aksi sekunder memakai garis ivory dan label. Saat diarahkan, tebalkan garis ke dalam tanpa menggeser isi. Fokus keyboard berupa outline solid 2 px, offset 3 px, warna amber. Jangan memakai garis doodle sebagai satu-satunya indikator fokus.
- **Kedatangan:** saat hitung mundur habis, angka timer keluar 280 ms, tanggal bergerak 700 ms, meteor melintas 1,4 detik dan titik amber berdenyut sekali. Jeda masuk antarelemen status 120 ms. Jika langsung datang pada hari H, lewati keluarnya timer. Jangan menahan klik, fokus, atau gulir.
- **Surat:** buka total 840 ms: bibir amplop kecil di tepi atas panel berputar 0° ke -105° dalam 240 ms (`LETTER_FLAP_MS`, sumbu 70/24 viewBox 140 x 110), lalu kertas naik 600 ms (`LETTER_OPEN_MS`) dengan `clip-path` agar bentuk huruf tidak berubah dan amplop kecil memudar (0,34 dtk, selesai sebelum 0,6 dtk). Tutup 400 ms: kertas melipat dulu, amplop muncul lagi dan bibirnya menutup menyusul (jeda 0,18 dtk). Reduced-motion: tanpa flap, kertas langsung terbuka. Coretan ikut panel, tidak menunggu animasi menggambar satu per satu.
- **Musik:** gerak mengikuti irama hanya pada api yang menyala dan visualizer selama lagu diputar. Hentikan saat dijeda. Bintang, selotip, dan garis pena tidak bergoyang.
- **`prefers-reduced-motion: reduce`:** tampilkan hasil akhir langsung. Tanpa gerak tanggal, meteor melintas, transformasi segel, asap bergerak, partikel, denyut api atau visualizer bergerak. Status, pesan dan semua kontrol tetap tersedia.

## Pemeriksaan saat implementasi

- [ ] Uji `before`, `today`, `after`, pergantian tengah malam WIB, serta pratinjau. Membuka dan menutup surat tidak mengulang kedatangan.
- [ ] Pada 320, 375, 768 dan 1440 px serta zoom 200%, oval tidak memotong angka, tombol dan label tidak bertumpuk, halaman tidak bergulir ke samping.
- [ ] Uji Tab, Enter, Space pada tombol, fokus kembali setelah menutup surat, serta pembaca layar. Lepas semua SVG dekoratif: isi dan urutan tindakan harus tetap jelas.
- [ ] Periksa warna hasil render termasuk tekstur, transparansi dan status aktif. Minimum 4,5:1 untuk teks biasa, 3:1 untuk teks besar, batas kontrol penting dan fokus.
- [ ] Uji tanpa animasi, tanpa audio, saat foto gagal, dan saat penyimpanan atau berbagi tidak tersedia. Pesan kesalahan berbahasa Indonesia dan memberi langkah berikutnya.
- [ ] Ambil teks, caption dan foto dari pengirim melalui `src/content/`. Jangan menambah kenangan, ucapan generik, emoji dekoratif, atau tanda pisah panjang.
- [ ] Tanggal tetap teks utama untuk LCP. Font dan gambar lokal, foto di bawah lipatan dimuat secara lazy, tanpa pustaka gambar baru atau permintaan pihak ketiga saat halaman dibuka. Target JS awal di bawah 150 KB gzip.

## Fase 11: Gestur tiup dan drift foto

- **Gestur tiup:** di scene lilin, geser ke atas di api memadamkan lilin tanpa menggulir halaman (`touch-action: none`). Tombol "Tiup lilin" tetap kontrol utama untuk keyboard dan pembaca layar; gestur tetap bekerja di reduced-motion karena tiup adalah perubahan state, bukan motion.
- **Drift foto:** foto paling depan di korsel ber-drift Ken Burns halus (zoom 1 ke 1.05, 12 detik, alternate). Satu elemen saja; hanya aktif di `prefers-reduced-motion: no-preference`.

## Fase 13: Hidup doodle

Animasi terasa seperti pena yang menggambar di kertas, bukan boneka yang melompat. Semua gerak di bawah ini hanya ada di dalam `@media (prefers-reduced-motion: no-preference)`; saat reduce, semua blok tampil langsung di posisi akhir.

- **Reveal saat masuk layar:** `useRevealObserver` mengamati semua `.reveal` (termasuk node baru lewat `MutationObserver`) lalu menambahkan atribut `data-revealed` sekali saat 12% blok terlihat. Elemen naik 14 px dan muncul dalam 0,6 detik. Atribut dipakai, bukan kelas, supaya className kartu yang dinamis (foto aktif, lilin ditiup) tidak menghapus status reveal.
- **Garis pena digambar:** spark, amplop, dan segel memakai `pathLength=1` + `stroke-dashoffset` 1 → 0 selama 0,95 detik; garis kedua menyusul 0,32 detik. Varian ini tidak dipakai pada svg `vector-effect: non-scaling-stroke` (bingkai, garis bawah, oval) karena dash dihitung di ruang layar.
- **Goresan kiri ke kanan:** garis bawah judul dan oval tanggal memakai `scaleX` 0,04 → 1 dengan `transform-origin: left`, jadi terlihat seperti ditarik sekali gores.
- **Bingkai dan siluet:** hanya naik halus lewat `.reveal`.
- **Cap kartu:** kartu Kabar yang dipilih memakai `stamp-in` 0,34 detik (1,06 → 0,98 → 1 dengan sedikit putaran). Tanpa `fill-mode` agar transform inline framer-motion (animasi keluar) tidak tertahan.
- **Sapuan kecil:** panah tombol utama dan panah galeri bergeser 2–4 px saat hover; kartu foto miring 0,5° dan terangkat saat hover; kartu Kabar miring 0,6° saat hover dan mengecil saat ditekan.
- **Gulir halus:** `scroll-behavior: smooth` hanya di `prefers-reduced-motion: no-preference`. Pengecualian: lompatan ke surat saat "Buka surat" memakai `behavior: 'instant'` agar bibir amplop dan kertas naik terlihat langsung, bukan tertutup gulir.
- **Jeda masuk:** delay bertingkat lewat variabel CSS `--reveal-delay` (`revealDelay(ms)`), mis. spark 0 ms, judul 80 ms, bawah judul 200 ms, pilihan 220 ms, kartu foto 70 ms per indeks.

## Fase 14: Kotak surat hidup

- **Goyang pelan:** badan amplop (grup `envelope-body`, viewBox 52 x 42, sumbu putar 25/21) bergoyang `rotate -12,5° ↔ -7,5°` sambil naik sampai 1,6 px, periode 4,4 detik. Ini satu-satunya loop diam di sampul dan di blok balasan. Saat reduce, amplop diam pada kemiringan -10°.
- **Sentuhan:** saat penunjuk diarahkan ke pembungkus `.envelope-live`, amplop melompat kecil sekali (`envelope-hop` 0,7 detik: naik 5 px, ayun kiri-kanan) lalu kembali bergoyang. Di layar sentuh tanpa hover, goyangan tetap terlihat.
- **Goresan tidak bentrok:** path amplop tetap memakai `doodle-line` + `pathLength=1` untuk garis pena saat terlihat; animasi transform berada di grup dalam, jadi tidak bertabrakan dengan `reveal` di svg.

## Fase 15: Doodle lanjutan (selesai 2026-12-19)

Detail lengkap ada di `docs/superpowers/specs/2026-12-19-doodle-advanced-design.md`; rencana kerja di `docs/superpowers/plans/2026-12-19-doodle-advanced.md`; mockup di `docs/doodle-art/mockup-advanced/index.html`.

- **Atribusi pengirim satu kali:** nama pengirim hanya tampil di tanda tangan surat (`SenderSignature`). Footer sampul hanya status tanggal; tidak ada label "Dari …" lain di halaman.
- **Tulisan tangan:** font Caveat (`--font-hand`) hanya untuk label pendek: nomor section, stempel tanggal, catatan pinggir, tanda tangan. Paragraf, caption panjang, dan judul tetap Fraunces / Instrument Sans.
- **Coretan stabilo:** blok amber solid dengan teks ink (10,04:1), tepi miring bergerigi, dipakai di satu frasa surat dan satu kata kutipan Kabar.
- **Kertas dan kolase:** polaroid berotasi bergantian, tiga motif selotip (amber garis, muted titik, ivory polos), bayangan stiker keras, outline sketsa kedua di kartu pilihan.
- **Cap pos dan arsir:** cap pos bundar dengan teks netral "KARTU ULANG TAHUN · 31 · 12 · 2026 · 00.00 WIB" (tanpa nama kota) plus tiga garis gelombang; arsir hatching amber di sudut surat dan bawah ilustrasi sampul.
- **Doodle pengisi:** busur putus-putus, bintang kecil, dan busur titik di margin sampul; disembunyikan di ponsel.
- **Bibir amplop:** 240 ms flap terbuka sebelum kertas naik 600 ms saat "Buka surat"; reduced-motion tanpa flap.

## Fase 16: Gerak lanjutan (selesai 2026-12-19)

Spesifikasi: `docs/superpowers/specs/2026-12-19-motion-advanced-design.md`; laporan QA: `docs/qa/2026-12-19-16-motion-advanced.md`. Semua gerak di bawah adalah satu kali main (bukan loop ambient baru), berada di `src/styles/motion-advanced.css` dalam `@media (prefers-reduced-motion: no-preference)`, dan saat reduced-motion semua elemen tampil di keadaan akhir.

- **Bintang berkelap-kelip:** inti bintang (`star-core`) membesar lalu mengecil 0,8 dtk saat blok induknya terlihat. Delapan bintang ilustrasi sampul menyusul tiap 85 ms; bintang heading Kabar, Lilin, dan Balasan ikut terkelip lewat `.reveal`. Bintang footer status tetap statis karena baris status tidak boleh menunggu reveal.
- **Spark mengembang:** inti spark (`spark-core`) menyusut lalu mengembang 0,7 dtk, mulai 1,05 dtk setelah goresan pena dimulai sehingga garis selesai digambar dulu.
- **Selotip menempel:** selotip (`tape-settle`) turun 10 px, miring 2,5°, lalu menempel 0,55 dtk saat kartu atau kolom induknya muncul; `-translate-x-1/2` dan rotasi bergantian tetap di tengah tepi atas.
- **Stabilo menyapu:** blok amber (`doodle-highlight`) disapu dari kiri lewat `background-size` 0 → 100% selama 0,55 dtk, mulai 180 ms setelah paragrafnya muncul; teks tetap `text-ink`. Tanpa gerak, blok amber tampil penuh.
- **Nomor section menggambar:** `DoodleNumber` memakai `reveal draw`; lingkaran pena digores 0,95 dtk (path kedua 0,32 dtk kemudian) saat nomornya terlihat.
- **Ikon Kabar bereaksi hover:** bulan sabit bergoyang ±12° (`icon-rock`), kilat menyentak naik 3 px (`icon-jolt`), semanggi berputar 90° (`icon-turn` karena simetris empat daun). Sekali per hover, hanya pada `:hover` di dalam `.group`.
- **Cap pos mendarat:** cap pos memakai `stamp-in` 0,42 dtk dengan jeda 0,5 dtk sehingga menempel saat surat dibuka, termasuk saat dibuka ulang.
- **Surat terbuka bertahap:** setelah bibir amplop 240 ms, bingkai 240, bintang sudut 320, salam 360, garis bawah salam 520, paragraf 500/590/680/770/860, spark pojok 760, tanda tangan 1000 ms. Drop cap mendarat dengan putaran kecil (`drop-settle`, 220 ms setelah paragrafnya) dan kata yang disorot disapu stabilo.
- **Foto muncul halus:** gambar mulai transparan lalu memudar 0,5 dtk setelah selesai dimuat; placeholder dan `alt` tidak berubah.
- **Angka hitung mundur berdenyut:** angka hari, jam, menit, dan detik memakai `countdown-tick` 0,32 dtk tiap nilainya berubah; `aria-live="off"` dan label pembaca layar tetap.
- **Pesan dan kartu masuk halus:** pesan penutup lilin, umpan balik bagikan, dan tombol "Ganti pilihan" memakai `rise-in` (naik 6 px, 0,35 dtk); dua kartu Kabar yang kembali setelah "Ganti pilihan" masuk lewat Motion dengan skala 0,9 → 1.
- **Sampul menyusun diri:** teks header, kalimat pembuka, busur margin, bintang margin, busur titik, dan arsir sampul dulu memakai `.reveal` dengan jeda 160–520 ms. **Diganti Fase 18:** sampul tidak lagi memakai `.reveal`; semua elemen sampul tampil utuh sejak frame pertama, dan kehidupannya datang dari loop Fase 17.

## Fase 17: Loop sampul (selesai 2026-12-19)

Halaman tunggu (sampul) memakai loop ambient yang disengaja supaya ilustrasi surat bergaya doodle terasa hidup selama hitung mundur berjalan. Ini satu-satunya bagian kartu yang punya lebih dari satu loop sekaligus; section lain tetap tenang. Semua aturan di `src/styles/motion-hero.css`, hanya di `@media (prefers-reduced-motion: no-preference)`; saat reduced-motion semua gambar diam di keadaan akhir.

- **Ilustrasi surat naik-turun:** grup gambar `hero-doodle-float` di dalam `HeroDoodle` bergerak `translateY(0 → -7px)` dan miring `0 → 0,45°` selama 5,6 dtk `ease-in-out` (sumbu tengah kotak gambar). Animasi ada di grup dalam, bukan di svg ber-`.reveal`, supaya tidak bentrok dengan `reveal-rise`.
- **Bintang berkelip bergiliran:** delapan bintang ilustrasi memakai `hero-star-twinkle` 3,4 dtk tanpa henti dengan jeda `0, 0,42, 0,84, … 2,94` dtk, jadi satu bintang berkelip tiap ±0,42 dtk dan sisanya diam. Bintang margin di kiri judul memakai loop yang sama dengan jeda 0,9 dtk. Aturan ini menggantikan kelip satu kali Phase 16 di sampul (selektor lebih spesifik, dimuat setelah `motion-advanced.css`).
- **Hati berdenyut:** hati amber di surat ilustrasi (`hero-heartbeat`, skala 1 → 1,14 → 1 → 1,09 → 1) dan di amplop kecil header (`envelope-heartbeat`, 1 → 1,18 → 1 → 1,12 → 1), keduanya 2,8 dtk, dua denyut pendek lalu istirahat. Berlaku juga di amplop besar blok Balasan.
- **Garis putus-putus mengalir:** busur putus-putus amber di kiri ilustrasi (`hero-arc-flow`) menggeser `stroke-dashoffset` 0 → -60 selama 9 dtk linear.
- **Goyang amplop header tetap:** `envelope-float` 4,4 dtk dari Fase 14 tidak berubah, dan lompatan hover `envelope-hop` tetap jalan.

## Fase 18: Perbaikan glitch muat pertama (selesai 2026-12-19)

Laporan QA dan bukti frame: `docs/qa/2026-12-19-18-first-load.md`; spesifikasi: `docs/superpowers/specs/2026-12-19-first-load-fix-design.md`.

- **Masalah:** saat buka pertama atau refresh, sampul sempat tampil tidak utuh: header, ikon amplop, paragraf pembuka, dan ilustrasi belum muncul, oval tanggal terlihat sebagai garis tipis (hasil `scaleX(0.04)`), angka hitung mundur berdenyut dari opacity 0,35, lalu konten menyusul masuk selama ±1 dtk. Penyebabnya `.reveal`/`.wipe`/`.draw` pada elemen di atas lipatan yang menunggu IntersectionObserver setelah paint pertama, ditambah jeda 160–520 ms, dan kelas tick yang menempel sejak render pertama.
- **Sampul tanpa `.reveal`:** semua penanda reveal, wipe, draw, dan `--reveal-delay` dihapus dari `Hero` (header, `DoodleEnvelope`, busur margin, `DoodleStar`, busur titik, `DoodleOval`, paragraf, `DoodleHatch`, `HeroDoodle`). Sampul tampil lengkap sejak frame pertama; arsir kembali memakai `opacity-70` langsung. Sistem reveal tetap dipakai untuk konten di bawah lipatan (surat, foto, Kabar, lilin, balasan).
- **Loop bintang tidak bergantung reveal:** selektor di `motion-hero.css` menjadi `.hero-live .star-core` dan `.hero-star-loop .star-core`.
- **Denyut hitung mundur hanya saat berubah:** `Countdown` membandingkan nilai dengan pembacaan sebelumnya lewat `changedUnits` (`src/lib/tick.ts`); render pertama tidak berdenyut sama sekali, dan hanya angka yang nilainya berubah (detik, menit, jam, hari) yang mendapat `countdown-tick`.

## Fase 19: Panel surat tidak bocor saat muat pertama (selesai 2026-12-19)

Laporan QA dan bukti frame: `docs/qa/2026-12-19-19-letter-leak-font.md`; spesifikasi: `docs/superpowers/specs/2026-12-19-letter-leak-fix-design.md`.

- **Masalah 1 (amplop kecil dan cap pos mengintip):** di buka pertama dan refresh, panel surat sempat dilepas dari `hidden` selama ±400 ms (dari 234 ms sampai 595 ms pada cold load; 108 ms sampai 486 ms pada refresh). Tinggi halaman melonjak 900 px menjadi 1862 px dan `EnvelopeFlap` (ikon amplop), `DoodlePostlines`, serta `DoodlePostmark` (cap pos) terlihat mengintip di tepi bawah layar (cap pos di y = 804 pada viewport 900 px) sebelum hilang lagi. Penyebabnya `useLetterOpening` menganggap muat pertama sebagai "baru ditutup" dan menahan panel selama `LETTER_CLOSE_MS`.
- **Perbaikan 1:** `shouldHoldLetterClose(wasOpen, isOpen, reduced)` di `src/lib/letter.ts` hanya menahan panel saat surat benar-benar berubah dari terbuka ke tertutup; `useLetterOpening` menurunkan status tahanan saat render berdasarkan perubahan `isOpen`, jadi muat pertama tidak pernah menahan panel. Efek sampingnya ikut beres: mulai Phase 19, menekan "Tutup surat" tidak lagi menyembunyikan panel satu frame lalu memunculkannya lagi untuk melipat; panel tetap terlihat selama lipatan 400 ms lalu `hidden`.
- **Masalah 2 (font berganti saat refresh):** pada refresh, frame pertama (117 ms) sempat menampilkan judul `31.12` dengan font fallback, lalu pada 133 ms berpindah ke Fraunces dan teks bergeser; sebelumnya CLS 0,0089.
- **Perbaikan 2:** `src/lib/fonts.ts` (`waitForFonts`) menunggu empat font lokal (Fraunces tegak dan miring, Instrument Sans, Caveat) lewat Font Loading API sebelum `createRoot().render` di `src/main.tsx`, dengan batas 400 ms; jika gagal atau lambat, aplikasi tetap dirender dengan font fallback. Refresh: frame pertama 83 ms sudah Fraunces, CLS 0. Cold load: konten pada 188 ms (sebelumnya 100 ms) karena menunggu font, tanpa frame font salah.

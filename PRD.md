# PRD: Kartu Ulang Tahun 31 Desember 2026

**Status:** Konten inti, musik, dan Phase 5 terisi; menunggu QA dan deploy. Phase 7 (autoplay + api mengikuti beat) dan Phase 8 (Kabar + Balan WA) dikerjakan, verifikasi browser pending. Phase 9 (tekstur kertas + cahaya lilin + ingat pilihan) dikerjakan, verifikasi browser pending.
**Tanggal PRD:** 6 Desember 2026
**Penerima:** Lina Mayasari
**Pengirim:** Dodi Rusmana
**Target tayang:** 31 Desember 2026, 00:00 Asia/Jakarta
**Dokumen terkait:** DESIGN.md, PHASES.md

## 1. Ringkasan

Satu halaman web personal untuk ulang tahun Lina Mayasari pada 31 Desember 2026. Lina lahir pada 31 Desember 1999 dan genap 27 tahun. Tanggalnya istimewa: hari ulang tahunnya adalah hari terakhir tahun.

Kartu ini bukan template ucapan. Pengalaman dibangun dari tanggal itu: langit malam, countdown ke hari ulang tahunnya, surat yang terbuka saat harinya tiba, foto kenangan dari pengirim, dan satu lilin yang bisa ditiup.

## 2. Latar belakang

Kartu ucapan digital biasanya berupa halaman statis dengan teks dan ilustrasi generik. Untuk orang yang tanggal lahirnya bertepatan dengan malam tahun baru, tanggal itu bisa menjadi struktur cerita, bukan sekadar metadata.

Kartu ini juga harus bisa dibuka ulang. Setelah 31 Desember 2026 lewat, halaman tetap menjadi arsip kecil yang bisa dikunjungi lagi, bukan tautan yang mati.

## 3. Tujuan

- Membuat penerima merasa kartu ini dibuat khusus untuknya.
- Memakai tanggal lahir dan tanggal ulang tahun sebagai bagian dari pengalaman.
- Menampilkan foto kenangan asli dari pengirim.
- Tetap ringan dan nyaman dibuka di ponsel.
- Bisa dibuka ulang setelah hari ulang tahun lewat.

## 4. Non-goals

- Tidak ada backend, database, akun, atau login.
- Tidak ada buku tamu atau pesan dari pengunjung lain.
- Tidak ada analytics atau pelacakan.
- Tidak ada pembuatan foto, testimoni, atau kenangan palsu.
- Tidak ada video, 3D, atau game.
- Tidak ada halaman publik tambahan.

## 5. Audiens dan konteks

- **Penerima:** Lina, 27 tahun pada 31 Desember 2026.
- **Pengirim:** Dodi Rusmana, mengisi pesan dan foto.
- **Konteks buka:** kemungkinan besar dari tautan WhatsApp di ponsel, bisa sebelum, pada, atau setelah tanggal 31 Desember 2026.
- **Bahasa:** Indonesia.

## 6. Arah desain

Arah lengkap ada di `DESIGN.md`.

- Konsep: "31 Desember", malam terakhir tahun.
- Dials: ENERGY 2 / RHYTHM 2 / MOTION 2.
- Palette: ink navy, ivory, amber.
- Tipografi: Fraunces untuk display, Instrument Sans untuk body.
- Motif: stempel tanggal 31.12 dan satu titik cahaya amber.

## 7. Pengalaman dan state

### 7.1 State waktu

Zona waktu acuan: Asia/Jakarta (UTC+7).

| State | Rentang | Yang terlihat |
|---|---|---|
| Sebelum | sebelum 2026-12-31 00:00 | Langit malam, tanggal, countdown, status "Surat terbuka pada 31 Desember 2026". Surat belum bisa dibuka. |
| Hari H | 2026-12-31 00:00 sampai 2027-01-01 00:00 | Surat bisa dibuka. Foto dan lilin tersedia. |
| Setelah | mulai 2027-01-01 00:00 | Surat tetap terbuka. Catatan kecil bahwa kartu ini arsip. |

State ini bukan error. Ketiganya harus terlihat sengaja, bukan hasil fallback.

### 7.2 Urutan scene

1. **Langit malam.** Fokus: tanggal 31 Desember 2026. Countdown menjadi informasi pendukung, bukan pusat.
2. **Surat.** Fokus: pesan pengirim. Panel malam, tipografi Fraunces, satu segel amber.
3. **Foto kenangan.** Fokus: foto asli. Korsel horizontal bergaya sampul game dengan panah di tepi layar. Kartu 4:5, geser bebas di ponsel, satu halaman per klik panah.
4. **Satu cahaya terakhir.** Fokus: lilin. Tombol "Tiup lilin" memicu pesan penutup dan satu momen perayaan.

## 8. Kebutuhan konten

Konten inti sudah terisi. Surat dan penutup disusun bersama pengirim, foto asli berasal dari pengirim, dan musik memakai lagu pilihan pengirim.

| Konten | Jumlah | Status |
|---|---|---|
| Nama pengirim | 1 | Sudah: Dodi Rusmana |
| Pesan utama | 1 | Sudah: 5 paragraf pendek |
| Foto kenangan | 3 sampai 6 | Sudah: 5 foto, versi WebP dipakai di halaman |
| Caption foto | 0 sampai 6 | Sudah: 5 caption singkat dari pengirim |
| Musik | 0 atau 1 | Sudah: Jamrud - Selamat Ulang Tahun, 128 kbps |
| Ucapan penutup | 1 | Sudah |

Tidak ada nama, kenangan, atau detail personal yang dikarang. Caption foto diisi pengirim dengan cerita singkat di balik setiap foto.

## 9. Functional requirements

**FR-1 Countdown**
Halaman menghitung sisa waktu menuju 2026-12-31 00:00 Asia/Jakarta. Tampilkan hari, jam, menit, detik. Angka memakai tabular nums agar tidak bergeser. Angka yang berubah berdenyut halus 0,32 dtk; pada muat pertama angka tampil terang tanpa denyut, denyut baru mulai saat nilainya berubah; tanpa gerak saat reduced-motion.

**FR-2 Unlock**
Sebelum tanggal, surat tidak bisa dibuka dan tidak ada tombol mati. Status menjelaskan kapan surat terbuka. Pada tanggal, tombol "Buka surat" aktif. Setelah tanggal, surat tetap terbuka.

**FR-3 Surat**
Surat berisi salam, pesan pengirim, dan tanda tangan. Bisa dibuka dengan klik, Enter, atau Space. Fokus berpindah ke awal surat setelah dibuka. Saat dibuka, amplop kecil di tepi atas panel membuka bibirnya 240 ms lebih dulu, baru kertas surat naik 600 ms (total 840 ms); fokus pindah ke `#surat` dan halaman langsung melompat ke surat tanpa gulir halus. Konten surat lalu masuk bertahap: bingkai, salam, garis bawah, lima paragraf (jeda 90 ms), drop cap yang mendarat, sapuan stabilo, spark pojok, dan tanda tangan; cap pos mendarat 0,5 dtk setelah surat tampil. Reduced-motion membuka surat seketika tanpa amplop dan tanpa gerak bertahap. Nama pengirim hanya tampil sekali di halaman, yaitu di tanda tangan surat.

**FR-4 Foto**
Foto asli ditampilkan dalam korsel horizontal tiga bingkai per layar di desktop (dua di tablet, satu setengah di ponsel). Kartu memakai bingkai polaroid ivory 4:5 (padding 14 px, bawah 52 px), bayangan stiker keras, rotasi bergantian (-2,6° sampai 2,2°, menegak saat hover), crop tengah, dan alt text. Selotip dekoratif di semua kartu dengan tiga motif bergiliran (amber garis, muted titik, ivory polos). Caption opsional memakai Instrument Sans 15 px; stempel tanggal tulisan tangan (Caveat 20 px, `text-ink/70`) muncul di bawah caption dari `photo.dateLabel`. Tombol panah doodle 44 px berada di baris judul, di kanan. Foto di bawah lipatan dimuat lazy dan memudar halus 0,5 dtk setelah selesai dimuat; selotip menempel saat kartu muncul. Layout tidak memotong wajah secara sembarangan.

**FR-5 Lilin**
Satu lilin doodle ramping bergaris amber dengan api amber, tiga gurat api di sekelilingnya, dan stempel 31.12. Tombol "Tiup lilin" bergaya tombol utama doodle bisa dipakai dengan mouse, sentuhan, dan keyboard, atau dengan geser ke atas di api. Setelah ditiup, api padam, asap melengkung naik, pesan penutup italic muncul, dan satu momen cahaya terjadi. Bisa diulang lewat tombol "Nyalakan lagi" atau refresh.

**FR-6 Musik**
Jika file musik tersedia, ada tombol "Putar musik" dan "Jeda musik". Tidak ada autoplay. Jika tidak ada file, kontrol tidak ditampilkan.

**FR-7 Reduced motion**
Dengan `prefers-reduced-motion: reduce`, transisi transform dan partikel dimatikan. Surat tetap bisa dibuka, lilin tetap bisa ditiup, semua konten tetap ada. Sequence kedatangan, meteor, dan segel juga langsung tampil tanpa transform.

**FR-8 Preview**
Mode `?preview=1` menampilkan state hari H untuk pengujian dan review pengirim. Di dev server mode ini aktif secara default; `?preview=0` memaksa state waktu asli. Mode ini tidak terlihat di UI, tidak mengubah konten, dan tidak mengubah tanggal rilis.

**FR-9 Arsip**
Setelah tanggal lewat, halaman tetap bisa dibuka. Tidak ada tautan mati, tidak ada countdown yang membeku di nol tanpa penjelasan.

**FR-10 Kedatangan (Phase 5A, selesai)**
Saat fase berubah dari `before` ke `today` (live) atau halaman dibuka di hari H (arrival), hero menjalankan sequence sekali: countdown keluar, tanggal turun, satu meteor melintas, titik amber berdenyut, lalu pesan dan tombol "Buka surat" masuk dengan stagger. Saat arsip, semua konten tampil langsung. Sequence tidak menahan scroll, klik, atau fokus. Dengan reduced motion, semua state tampil seketika.

**FR-11 Surat dan transisi antar-scene (Phase 5B dan 5C selesai)**
Surat dibuka dengan segel `31.12` yang pecah dan panel yang terangkat. Saat ditutup, panel terlipat kembali. Transisi gradient menyambung hero, surat, foto, dan lilin tanpa parallax. Semua teks di area transisi tetap lulus kontras.

**FR-12 Autoplay musik (Phase 7 selesai)**
Jika file musik tersedia, musik mulai otomatis pada **interaksi pengguna pertama** (klik, ketuk, atau tombol keyboard), bukan saat halaman dimuat. Scroll tidak memicu autoplay karena event `scroll`/`wheel` bukan user-activation trigger di browser. Batasan ini mengikuti blokir autoplay audio browser. Berlaku di semua state. Tombol Putar / Jeda tetap bekerja dan bisa menghentikan musik.

**FR-13 Gerak mengikuti beat (Phase 7 selesai)**
Selama musik berputar, satu aksen ambient (api lilin) berdenyut halus mengikuti energi lagu memakai Web Audio API (`AnalyserNode`) tanpa dependency baru. Loop terbatas: hanya saat musik aktif, berhenti saat jeda, dan dimatikan total saat `prefers-reduced-motion`.

**FR-14 Kabar (Phase 15 selesai)**
Di antara scene foto dan lilin, satu pertanyaan singkat dengan kata kunci disorot coretan stabilo amber (`kabar.questionHighlight`) dan tiga pilihan berupa kartu kertas doodle berikon (Ketenangan, Keberanian, Keberuntungan); kartu memakai bayangan stiker amber dan garis sketsa kedua, kartu aktif memakai selotip amber dan garis bawah doodle. Memilih satu menampakkan satu pesan italic dari pengirim di area aria-live dan membuat dua kartu lain menghilang agar fokus ke satu pilihan; tombol “Ganti pilihan” mengembalikan ketiganya. Semua teks berasal dari pengirim, bukan karangan.

**FR-15 Balan via WhatsApp (Phase 8 selesai)**
Di paling bawah setelah lilin, satu tombol yang membuka percakapan WhatsApp dengan pengirim (`wa.me/6287792290998`) dengan pesan pre-fill dari pengirim. Terbuka hanya saat diklik, bukan saat halaman dimuat.

**FR-16 Tekstur kertas (Phase 9 selesai)**
Panel surat memakai latar malam yang sama dengan sampul (tanpa grain kertas), dengan bingkai doodle dan aksen sudut yang statis, tidak mengganggu kontras atau reduced-motion.

**FR-17 Cahaya lilin (Phase 9 selesai)**
Selama lilin menyala, layar sedikit menghangat (vignette amber transparan). Saat lilin ditiup, cahaya memudar. Dengan reduced-motion, perubahan langsung tanpa transisi.

**FR-18 Ingat pilihan Kabar (Phase 9 selesai)**
Pilihan Kabar disimpan di `localStorage` dan ditampilkan lagi saat halaman dibuka ulang. Nilai divalidasi terhadap pilihan yang dikenal; tidak ada pelacakan atau request jaringan.

**FR-19 Tulis pesan sendiri (Phase 15 selesai)**
Di bagian balas, satu kolom opsional berbentuk kartu doodle berselotip untuk penerima menulis pesannya sendiri. Teks kolom 16 px, border ivory 40%, dan input tautan fallback minimal 44 px agar nyaman disentuh dan tidak memicu zoom iOS. Pesan digabung ke teks WhatsApp setelah prefill pengirim, dibatasi panjangnya, dan disimpan di `localStorage` sebagai draft. Kolom kosong berarti hanya prefill yang terkirim.

**FR-20 Bagikan kartu (Phase 10 selesai)**
Satu tombol "Bagikan kartu" memakai Web Share API bila tersedia, lalu clipboard, lalu fallback manual (tautan ditampilkan untuk disalin). Tautan yang dibagikan bersih: tanpa query `?preview` dan tanpa hash. Umpan balik ditampilkan dan bisa dibaca pembaca layar.

**FR-21 Visualizer musik (Phase 10 selesai)**
Saat musik berputar, lima batang kecil mengikuti pita frekuensi lagu di dekat kontrol musik. Bergerak hanya saat musik aktif; saat jeda atau `prefers-reduced-motion` ia statis dan tidak menambah loop.

**FR-22 Gestur tiup (Phase 11 selesai)**
Di scene lilin, geser ke atas di api memadamkan lilin; tombol "Tiup lilin" tetap kontrol utama dan aksesibel. Swipe memakai ambang perpindahan, kecepatan, dan durasi (diuji TDD, 8 kasus). `touch-action: none` menahan scroll halaman selama swipe. Di `prefers-reduced-motion` gestur tetap bekerja karena meniup adalah perubahan state, bukan motion.

**FR-23 Drift Ken Burns foto aktif (Phase 11 selesai)**
Foto paling depan di korsel ber-drift Ken Burns halus (zoom 1 ke 1.05, 12 detik, alternate), hanya satu elemen, hanya di `prefers-reduced-motion: no-preference`, dan statis saat reduced-motion. Indeks foto aktif ditentukan IntersectionObserver dengan `pickMostVisible` (diuji TDD, 5 kasus).

**FR-24 Gerak lanjutan doodle (Phase 16 selesai)**
Bintang berkelap-kelip sekali saat bloknya terlihat, inti spark mengembang setelah garisnya selesai digambar, selotip menempel saat kartu muncul, blok stabilo menyapu dari kiri di belakang teks, lingkaran nomor section digores, dan ikon Kabar bereaksi saat hover (bulan sabit bergoyang, kilat menyentak, semanggi berputar 90°). Drop cap mendarat setelah paragraf pertama muncul, pesan penutup lilin dan umpan balik bagikan naik halus, dan kartu Kabar yang kembali setelah "Ganti pilihan" masuk dengan skala 0,9 ke 1. Semua gerak adalah satu kali main (bukan loop ambient baru), hanya ada di `prefers-reduced-motion: no-preference`, dan saat reduced-motion semua elemen tampil di keadaan akhir.

**FR-25 Loop sampul saat menunggu (Phase 17 selesai)**
Di halaman utama (halaman tunggu dan hitung mundur), ilustrasi surat bergaya doodle bergerak terus: ilustrasi naik-turun pelan 7 px sambil miring 0,45° selama 5,6 dtk, delapan bintang berkelip bergiliran tiap 0,42 dtk dalam siklus 3,4 dtk, hati amber di surat ilustrasi dan di amplop kecil header berdenyut dua kali tiap 2,8 dtk, dan busur putus-putus amber di kiri ilustrasi mengalir selama 9 dtk. Goyang amplop header 4,4 dtk dan lompatan hover tetap. Loop hanya ada di `prefers-reduced-motion: no-preference` dan berhenti total saat reduced-motion; tata letak, konten, kontrol, dan urutan Tab tidak berubah.

**FR-26 Sampul tampil utuh pada muat pertama dan refresh (Phase 18 selesai)**
Pada buka pertama maupun refresh, seluruh isi sampul (header "Kartu untuk …" dengan ikon amplop, tanggal 31.12 dengan oval penuh, kalimat pembuka, hitung mundur, ilustrasi surat, baris status, kontrol musik) tampil lengkap dan terang pada frame pertama setelah aplikasi dirender. Tidak ada elemen sampul yang menunggu IntersectionObserver, tidak ada teks atau ilustrasi yang muncul belakangan, tidak ada oval yang sempat menyempit, dan angka hitung mundur tidak berdenyut pada render pertama. Animasi masuk bertahap (reveal) hanya berlaku untuk konten di bawah lipatan setelah surat dibuka.

**FR-27 Panel surat dan tipografi bersih saat muat pertama (Phase 19 selesai)**
Pada buka pertama dan refresh, panel surat tetap tersembunyi sampai "Buka surat" ditekan: amplop kecil, garis pos, dan cap pos tidak boleh muncul sekilas di tepi bawah layar, dan tinggi halaman tidak melonjak. Menutup surat tetap menampilkan lipatan 400 ms tanpa kedip satu frame (tidak ada sembunyi-muncul sebelum melipat). Render pertama menunggu font lokal (Fraunces tegak dan miring, Instrument Sans, Caveat) siap lewat Font Loading API dengan batas 400 ms, sehingga judul dan teks lain tidak pernah tampil dengan font fallback lalu berpindah saat refresh; jika font gagal dimuat, halaman tetap dirender dengan font fallback.

## 10. Non-functional requirements

**Performance**

- LCP adalah teks tanggal, bukan gambar.
- JS awal dijaga ringan. Target internal: di bawah 150 KB gzip sebelum foto.
- Font di-host sendiri dan di-subset.
- Foto dikompres ke WebP atau AVIF, dengan ukuran responsif.
- Tidak ada request ke pihak ketiga saat halaman dibuka.

**Accessibility**

- Kontras teks minimal 4.5:1, teks besar minimal 3:1.
- Focus indicator terlihat di semua elemen interaktif.
- Semua kontrol bisa dijangkau dengan Tab dan diaktifkan dengan Enter atau Space.
- Countdown tidak diumumkan setiap detik oleh screen reader.
- `lang="id"` dan alt text yang ditulis pengirim.
- Tidak ada feedback yang hanya mengandalkan warna.

**Responsive**

- Mobile-first. Satu kolom di ponsel.
- Tidak ada horizontal overflow di 320px sampai 1440px.
- Tap target minimal 44 x 44 px.
- Foto dan teks tidak keluar dari container.
- Hero memakai `min-height: 100svh`, bukan `100vh`.

**Browser**

- Chrome, Safari, Firefox versi terbaru.
- iOS Safari dan Chrome Android diuji.

**Privacy**

- `noindex, nofollow`.
- Tanpa analytics, cookie, atau pelacakan.
- URL tidak dipublikasikan.

## 11. Acceptance criteria

- AC-1: Di lebar 320px dan 375px, tidak ada horizontal scroll dan tidak ada teks yang keluar container.
- AC-2: Sebelum 31 Desember 2026 00:00 Asia/Jakarta, countdown tampil dan surat tidak bisa dibuka. Status menjelaskan tanggal buka.
- AC-3: Pada 31 Desember 2026, surat bisa dibuka dengan klik, Enter, dan Space. Fokus terlihat.
- AC-4: Setelah 1 Januari 2027 00:00 Asia/Jakarta, surat tetap bisa dibuka dan ada catatan arsip.
- AC-5: Semua foto punya alt text, caption jika ada, dan tidak ada gambar yang overflow.
- AC-6: Lilin bisa ditiup dengan mouse, sentuhan, dan keyboard, lalu pesan penutup muncul.
- AC-7: Dengan reduced motion, tidak ada transform atau partikel, tetapi semua konten tetap lengkap.
- AC-8: Semua pasangan warna teks lulus WCAG AA. Focus indicator lulus 3:1.
- AC-9: Build berhasil, tidak ada error di console, dan semua kontrol melakukan sesuatu.
- AC-10: Tidak ada request eksternal selain aset yang di-host sendiri.
- AC-11: Tidak ada konten personal yang dikarang. Placeholder sudah diganti konten asli sebelum rilis.
- AC-12: Halaman bisa dibuka ulang setelah tanggal lewat tanpa state yang rusak.

## 12. Risiko dan pertanyaan terbuka

| Risiko / pertanyaan | Dampak | Rencana |
|---|---|---|
| Foto belum tersedia | Tidak ada, 5 foto sudah dipakai | Versi WebP total 139 KB |
| Pesan belum tersedia | Tidak ada, surat sudah terisi | Pengirim review nada dan detail |
| Nama pengirim belum ada | Tidak ada, sudah Dodi Rusmana | Tidak ada |
| Musik belum dipilih | Tidak ada, musik sudah terpasang | Jamrud, 128 kbps, tanpa autoplay |
| Zona waktu penerima berbeda | Tanggal bisa terasa maju atau mundur | Kunci Asia/Jakarta dan tampilkan tanggalnya |
| Foto berukuran besar | Tidak ada, WebP total 139 KB | File terbesar 68 KB |
| Tautan tersebar | Privasi | noindex dan URL tidak dipublikasikan |

## 13. Di luar scope

Buku tamu, backend, unggah foto oleh pengunjung, video, 3D, pembayaran, analytics, dan halaman publik tambahan.

Ide lanjutan (di luar fase 11): goyangan HP (DeviceMotion) untuk meniup lilin, dan chime pendek di momen kunci (surat terbuka dan lilin ditiup).

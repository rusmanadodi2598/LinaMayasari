# DESIGN.md

**Proyek:** Kartu ulang tahun untuk Lina Mayasari
**Tanggal target:** 31 Desember 2026
**Status:** Arah desain terkunci, menunggu konten asli

## Design Read

Reading this as: a personal birthday keepsake for one recipient, opened on a phone at the end of the year, in a cinematic night-sky editorial style, dial ENERGY 2 / RHYTHM 2 / MOTION 2.

## Konsep

"31 Desember" bukan sekadar tanggal. Ini hari terakhir tahun, dan hari ulang tahunnya. Kartu dibangun dari urutan itu: langit malam yang menunggu, surat yang terbuka saat harinya tiba, foto kenangan, lalu satu cahaya terakhir yang dia tiup.

Pengalaman ini punya satu poros: tanggal. Semua elemen lain melayani tanggal itu.

## Palette

| Token | Nilai | Fungsi |
|---|---|---|
| `--ink` | `#0A101C` | Latar malam, warna dasar |
| `--ink-2` | `#111A2B` | Permukaan sekunder, kartu gelap |
| `--ivory` | `#F4EBDD` | Teks utama, kertas surat |
| `--muted` | `#B9C1D0` | Teks sekunder |
| `--amber` | `#E7B45C` | Satu aksen: cahaya lilin, fokus, momen perayaan |

Alasan: navy mendekati hitam memberi ruang bagi satu titik cahaya. Ivory terasa seperti kertas, bukan putih layar. Amber adalah warna api, bukan aksen teknologi. Tidak ada gradien biru ke ungu. Tidak ada glow di semua elemen.

Kontras: semua pasangan teks diverifikasi dengan `contrast-check.py` sebelum rilis. Pasangan awal: ivory di atas ink, muted di atas ink, ink di atas amber.

## Tipografi

- **Fraunces** (variable, display). Alasan: serif dengan karakter editorial dan sedikit kelembutan, cocok untuk surat dan angka tanggal besar. Bukan pilihan default Inter atau Space Grotesk.
- **Instrument Sans** (variable, body dan UI). Alasan: bersih, mudah dibaca di ukuran kecil, dan terasa kontemporer tanpa menjadi font default yang generik.

Aturan:

- Angka countdown memakai `font-variant-numeric: tabular-nums` agar tidak bergeser.
- Tidak ada monospace untuk estetika terminal.
- Tidak ada uppercase dengan letter-spacing lebar sebagai label dekoratif.
- Skala fluid dengan `clamp()`; ukuran mobile lebih kecil dari desktop.

## Dials

- **ENERGY 2.** Cukup berani untuk terasa sinematik, tidak berteriak. Satu fokus per layar.
- **RHYTHM 2.** Konsisten dengan beberapa jeda: hero gelap dan lapang, surat ivory yang intim, strip foto yang padat, penutup yang sunyi.
- **MOTION 2.** Gerak di momen kunci: detik countdown, surat terbuka, lilin padam. Tidak ada parallax di semua section, tidak ada loop tanpa henti.

## Motif identitas

Stempel tanggal **31.12** dalam Fraunces. Muncul kecil di sudut surat, di label lilin, dan di penutup. Amber dipakai di tiga momen: segel surat, api lilin, dan focus ring. Tidak disebar ke semua tombol dan kartu. Langit statis, dengan satu meteor saat kedatangan, bukan loop.

## Struktur halaman

1. **Langit malam.** Tanggal besar, countdown tenang, status kapan surat terbuka.
2. **Surat.** Panel ivory, teks ink, satu segel amber. Muncul saat hari tiba.
3. **Foto kenangan.** Korsel sampul game dengan bingkai ivory 4:5, crop tengah, caption kecil, dan panah di tepi layar. Hanya foto asli.
4. **Satu cahaya terakhir.** Lilin tipis dengan api SVG, tombol "Tiup lilin" atau geser ke atas di api, satu burst confetti pada tiupan pertama, lalu pesan penutup. Bisa dinyalakan lagi tanpa confetti kedua.

## Phase 5 (5A, 5B, dan 5C selesai)

Tiga lapisan, semuanya sekali jalan dan punya jalur reduced motion. 5A, 5B, dan 5C sudah dikerjakan.

- **Kedatangan.** Saat countdown mencapai nol, digit countdown keluar 280 ms, tanggal `31.12` turun 700 ms, satu meteor 1,4 s melintas, titik amber berdenyut sekali, lalu pesan "Hari ini" dan tombol "Buka surat" masuk dengan stagger 120 ms. Halaman yang dibuka di hari H menjalankan sequence arrival sekali. Saat arsip, konten tampil langsung.
- **Surat sebagai benda.** Segel `31.12` pecah menjadi dua bagian yang berotasi dan terpisah, kertas terangkat dari atas via clip-path 0,6 s (bukan scaleY, agar huruf Fraunces tetap utuh), bayangan tepi menguat, dan teks muncul satu kali. Saat ditutup, kertas terlipat kembali lebih singkat, 0,4 s.
- **Suhu halaman.** Transisi gradient 96 px menyambung hero, surat, foto, dan lilin memakai palette ink/ivory/amber, statis tanpa parallax atau loop. Surat memakai tepi kertas `border-y border-amber/20` dan bayangan halus. Tidak ada parallax atau loop warna.

Yang tidak berubah: palette, tipografi, dials, dan aturan motion. Semua sequence hanya berjalan sekali per transisi dan tidak menahan akses ke surat.

Catatan: meteor hidup di momen kedatangan, bukan saat surat terbuka. Phase 5 selesai.

## Fase 7: musik dan gerak beat

Musik mulai otomatis pada interaksi pengguna pertama (klik, ketuk, atau tekan tombol keyboard), bukan saat halaman dimuat, karena semua browser memblokir autoplay audio yang berbunyi tanpa interaksi. Sembari berputar, api lilin berdenyut halus mengikuti energi lagu lewat Web Audio API (`AnalyserNode`), tanpa dependency baru.

Pengecualian "loop terbatas": denyut hanya berjalan saat musik aktif, berhenti saat jeda, dan dimatikan total saat `prefers-reduced-motion` (transform hanya di media `no-preference`). Ini melonggarkan aturan "tidak ada loop tanpa henti" untuk satu aksen ambient, bukan untuk seluruh halaman.

## Fase 8: Kabar dan Balan WhatsApp

Dua scene baru: **Kabar** di antara foto dan lilin, dan **Balan** di paling bawah.

- Kabar: satu pertanyaan dengan tiga pilihan (Ketenangan, Keberanian, Keberuntungan); memilih satu menampakkan satu pesan dari pengirim. Reveal pesan sekali dengan transisi singkat, dan di `prefers-reduced-motion` langsung tampil tanpa transform.
- Balan: satu tombol membuka percakapan WhatsApp dengan pengirim (terbuka saat diklik, bukan saat halaman dimuat). Menutup kartu sebagai komunikasi dua arah.

## Fase 9: Tekstur kertas, cahaya lilin, dan pilihan yang diingat

Tiga sentuhan halus yang menambah kehidupan tanpa menambah loop dekoratif.

- **Tekstur kertas:** panel surat memakai grain halus (SVG inline, blend multiply) agar terasa seperti kertas. Statis, di bawah teks, tanpa mengubah kontras.
- **Cahaya lilin:** saat lilin menyala, area lilin sedikit hangat; saat ditiup memudar. Di `prefers-reduced-motion` perubahannya langsung.
- **Pilihan diingat:** pilihan Kabar disimpan lokal dan tampil lagi saat dibuka ulang, tanpa jaringan.

## Fase 10: Balasan personal, visualizer, dan berbagi

Tiga hal yang membuat kartu terasa bisa dijawab dan dibagikan, tanpa dependency baru.

- **Tulis pesanmu:** kolom opsional di panel balas, gaya surat, tanpa border tebal. Isinya digabung ke pesan WhatsApp; draft diingat di perangkat.
- **Visualizer musik:** lima batang amber tipis di dekat tombol musik, mengikuti pita frekuensi lagu. Hanya bergerak saat musik memutar; jeda atau reduced-motion membuatnya diam.
- **Bagikan kartu:** satu tombol di sebelah kirim. Web Share di ponsel, salin tautan di desktop, dan tautan cadangan bila keduanya tidak tersedia. Tautan yang dibagikan tanpa `?preview`.

## Fase 11: Gestur tiup dan drift foto

- **Gestur tiup:** di scene lilin, geser ke atas di api memadamkan lilin, melengkapi tombol "Tiup lilin" yang tetap menjadi kontrol utama untuk keyboard dan pembaca layar. Area api memakai `touch-action: none` agar swipe tidak menggulir halaman. Tidak menambah loop.
- **Drift foto:** foto paling depan di korsel ber-drift Ken Burns sangat halus (zoom 1.02 ke 1.05, 12 detik, alternate). Ini **pengecualian ambient** dengan pola sama seperti denyut beat: loop terbatas satu elemen, hanya di `prefers-reduced-motion: no-preference`, dan mati total saat reduced-motion. Melonggarkan aturan "tidak ada loop tanpa henti" untuk satu aksen ambient pada foto aktif saja.

## Copy voice

- Bahasa Indonesia, akrab, langsung.
- Detail nyata dari pengirim, bukan kalimat ucapan generik.
- Tidak ada em dash. Tidak ada buzzword. Tidak ada emoji dekoratif.
- Placeholder ditulis jelas: `[PESAN DARI PENGIRIM]`, `[FOTO 1]`, `[CAPTION 1]`.

## Yang tidak dipakai

- Balon, kue kartun, confetti di seluruh halaman.
- Gradien ungu, glassmorphism, glow di semua kartu.
- Bento grid, fake terminal, badge dekoratif.
- Animasi fade-up di setiap elemen.
- Statistik atau testimoni palsu. Ini kartu personal, bukan landing page.

## Alasan keputusan (R-31)

- Navy: malam terakhir tahun adalah panggungnya; warna terang akan memecah suasana.
- Ivory: surat harus terasa seperti kertas yang bisa disentuh, bukan UI.
- Amber: satu sumber cahaya, satu aksen; dipakai di api dan fokus.
- Fraunces: huruf surat, bukan huruf produk.
- Instrument Sans: label dan body tetap jelas di ponsel.
- Satu kolom: kartu dibaca seperti surat, bukan dashboard.
- Motion terbatas: setiap gerak menandai momen, bukan mengisi ruang.

# Draft Desain: Kartu Terasa Lebih Hidup dan Interaktif (Phase 11)

**Tanggal:** 2026-12-17
**Penulis:** Dodi Rusmana
**Status:** Setujui 2026-12-17. D1 dan D3 ditunda sebagai follow-up; D2 memakai drift pelan dengan catatan pengecualian ambient.
**Arah:** Arah 1 (ritual fisik) + dua item Arah 2 (Ken Burns, chime)
**Dokumen terkait:** `PRD.md`, `DESIGN.md`, `PHASES.md` (Phase 11 ditambahkan di perubahan yang sama)

## Niat dan alasan

Kartu sudah kuat di sisi dibaca dan dua arah: surat, foto, musik (beat dan visualizer), Kabar, Balan WA, dan share. Yang belum terasa adalah rasa sentuh: foto masih diam dan meniup lilin cukup menekan tombol. Tujuan fase ini menambah interaksi fisik dan gerak halus, tanpa merusak pagar desain.

Pagar yang tetap berlaku (dari DESIGN.md dan AGENTS.md):

- Tanpa dependency npm baru; hanya API native yang sudah ada atau yang standar.
- Satu aksen amber; langit tetap statis; motion terbatas; tidak ada parallax.
- Tidak ada konten personal karangan; semua teks dari pengirim.
- Loop dekoratif dilarang, kecuali pengecualian ambient yang dicatat (seperti denyut beat).
- `prefers-reduced-motion` dihormati di semua motion baru.

## Goals, non-goals, anti-goals

**Goals**
- Momen tiup lilin terasa fisik (gestur), bukan hanya tombol.
- Foto terasa hidup (gerak halus satu kali).
- (Opsional) momen kunci terasa hidup lewat bunyi kecil.

**Non-goals (fase ini)**
- Tidak menambah dependency npm.
- Tidak menambah konten personal atau foto baru.
- Tidak menambah loop dekoratif tanpa catatan pengecualian.
- Tidak ada parallax, 3D, atau game.

**Anti-goals (jangan sampai)**
- Gestur yang mematikan akses keyboard atau pembaca layar (tombol tetap jadi kontrol utama).
- Bunyi yang mengotori lagu yang sedang berputar.
- Motion yang tidak mematuhi reduced-motion.

## Pendekatan yang dipertimbangkan (dan keputusan)

- **Arah 1 (ritual fisik):** paling sesuai karakter kartu, dampak "hidup" paling tinggi, murah (pointer native). **Dipilih.**
- **Arah 2 (mikro detail):** Ken Burns murah dan menambah hidup. Chime berisiko bertabrakan dengan lagu. **Ken Burns dipilih; chime opsional (lihat Keputusan).**
- **Arah 3 (dua arah yang dalam):** paling personal, tapi butuh teks pengirim dan memperbesar panel balas yang sudah penuh. **Ditunda ke fase berikutnya.**

## Fitur

### F1. Gestur tiup (geser ke atas di api)

**D1 (goyangan HP / DeviceMotion): selesai dijawab -> tidak masuk fase ini; jadi fitur follow-up.** Swipe ke atas sudah menutup "meniup"; izin DeviceMotion di iOS rapuh.

- Logika murni di `src/lib/blow.ts`: `classifyBlowGesture(samples: { x: number; y: number; t: number }[]): boolean` memakai ambang perpindahan ke atas dan kecepatan. TDD dengan tabel kasus (minimal 4: tap pendek, geser lambat, swipe ke atas cepat, geser horizontal, geser ke bawah).
- Hook kecil `useBlowGesture(ref, enabled, onBlow)` yang memasang handler pointer (down/move/up) pada elemen lilin dan memanggil `onBlow` saat swipe memenuhi ambang.
- Terpasang di `src/sections/Candle.tsx`: gestur aktif hanya saat `!isBlown`. Tombol "Tiup lilin" tetap menjadi kontrol utama dan aksesibel (keyboard, pembaca layar). Gestur adalah lapisan fisik tambahan.
- Satu baris petunjuk copy di dekat api: "Seret ke atas untuk meniup." (copy agen, Indonesia, tanpa em dash).
- reduced-motion: gestur tetap bekerja karena meniup adalah perubahan state, bukan motion; confetti sudah `disableForReducedMotion`.

**Keputusan D1 (goyangan HP / DeviceMotion):** rekomendasi **tidak dimasukkan** di fase ini. Izin di iOS rapuh dan menambah cakupan; swipe ke atas sudah menutup "meniup". Bisa jadi fase kecil berikutnya kalau memang diminta.

### F2. Ken Burns pada foto aktif

- Saat sebuah foto menjadi kartu yang aktif di depan, terapkan Ken Burns halus: zoom dari 1.05 ke 1.0 dengan durasi sekitar 1,2 s, atau drift sangat lambat. Statis di `prefers-reduced-motion`.
- Implementasi: kelas CSS di `src/styles/motion.css` yang hanya hidup di media `no-preference`; pemicu lewat melacak kartu aktif (front dari scroll) atau IntersectionObserver sederhana.
- Bounded, bukan loop tanpa henti: default adalah **settle satu kali** saat foto aktif. Tidak menambah loop ambient baru.

**D2: selesai dijawab -> drift pelan disetujui, dengan catatan pengecualian ambient di DESIGN.md.**

- Saat sebuah foto menjadi kartu yang aktif di depan, foto tersebut ber-drift sangat lambat: zoom pelan antara 1.02 dan 1.05, durasi 10 sampai 15 detik, berayun (alternate), hanya pada foto aktif dan hanya di media `no-preference`.
- Ini adalah **pengecualian ambient yang dicatat** (pola sama dengan denyut beat Phase 7): loop terbatas satu elemen, ambient, berhenti saat `prefers-reduced-motion` (statis), dan tidak menyentuh elemen lain.
- Catatan "loop terbatas" untuk drift ditambahkan di DESIGN.md pada perubahan yang sama.
- Implementasi: kelas CSS di `src/styles/motion.css`; pemicu lewat melacak kartu aktif (front dari scroll).

### F3. Chime pada momen kunci (TIDAK MASUK FASE INI)

**D3: selesai dijawab -> ditunda sebagai fitur follow-up.** Alasan: lagu kemungkinan sedang berputar lewat autoplay, chime bisa mengotori atau tak terdengar; bila dikerjakan nanti, atur agar hanya diputar ketika lagu tidak aktif.

## Yang dibiarkan ke builder

- Nilai ambang gestur (px dan ms) dan durasi Ken Burns yang pas.
- Cara mendeteksi "foto aktif" yang paling sederhana dan andal.
- Pengumuman aksesibilitas untuk gestur (apakah perlu `aria` tambahan atau cukup tombol yang sudah ada).

## Dampak dokumen (perubahan yang sama)

- `PHASES.md`: tambah Phase 11 dengan F1 dan F2; F3 (chime) dan goyangan HP (DeviceMotion) tercatat sebagai follow-up.
- `PRD.md`: tambah FR-22 (gestur tiup) dan FR-23 (Ken Burns drift); FR chime dan shake dicatat sebagai ide lanjutan.
- `DESIGN.md`: catat interaksi baru; catatan "loop terbatas" untuk drift foto (pengecualian ambient, satu elemen, mati di reduced-motion).
- Semua file source baru/ubah di bawah 250 baris, header wajib, logika murni di `src/lib` diuji TDD, layer `app -> section -> component -> hook/lib` tetap terjaga.

## Acceptance

- Tiup lilin bekerja lewat: keyboard (tombol), swipe mouse, dan swipe sentuh. reduced-motion menampilkan semua konten.
- Foto: drift Ken Burns ada di `no-preference` dan statis di reduced-motion; hanya foto aktif yang bergerak. Tidak ada overflow di 320 sampai 1440.
- Tanpa dependency baru; tanpa request eksternal saat halaman dibuka; tanpa error console.
- `npm run lint`, `typecheck`, `test`, `build` lulus. Delivery Gate antislop PASS.

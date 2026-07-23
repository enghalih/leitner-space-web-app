## 2026-07-23
**Fitur & Penyempurnaan UI yang Ditambahkan:**
- **Konsistensi Nomenklatur:**
  - Istilah kumpulan cards menggunakan **deck** dan tingkatan cards menggunakan **box** (Box 1 - Box 7).
  - Opsi dropdown titik 3 di halaman utama diganti menjadi `Deck Settings` dan `Cards Settings`.
- **Ukuran Font Minimun:** `xs` di Tailwind disesuaikan menjadi minimal `13px` (`0.8125rem`).
- **Interaksi Deck:** Menekan deck langsung membuka mode belajar (`/dashboard/deck/[id]/study`).
- **Fitur Hapus Card & Select All:** Menambahkan checkbox *Select All* di daftar kartu. Ketika kartu dipilih, muncul tombol *Delete* berwarna merah beserta dialog konfirmasi hapus.
- **Navigasi Bawah (`BottomNav`):** Dibatasi hanya muncul pada 3 halaman utama (`/dashboard`, `/reports`, `/settings`).
- **Halaman Study Card:**
  - Animasi 3D Flip saat kartu ditekan atau tombol *Answer* diklik.
  - Teks depan (*Good*) tersembunyi saat jawaban terbuka.
  - Kartu dapat diputar bolak-balik tanpa menghilangkan tombol aksi *Wrong* dan *Correct*.
  - Tombol *Correct* menggunakan warna hijau terang (`#22c55e`).
- **Halaman Laporan (`Reports`):**
  - Menampilkan angka persentase/jumlah pada baris *Leitner Box Distribution*.
  - Menampilkan *progress bar* pencapaian kartu pada Box 7 (Box terakhir) untuk setiap deck.
- **Pengaturan Tema (`Settings`):** Tombol *Theme* dapat berpindah secara responsif antara Light/Dark mode dan menyimpan preferensi ke tabel `user_settings` di Supabase Cloud.

**Status Database:**
- Migrasi `20260722140856_create_leitner_tables.sql` aktif di Supabase Cloud.
- Preferensi tema disimpan secara langsung ke tabel `user_settings`.

**Langkah Berikutnya:**
- Menghubungkan pembuatan dan penghapusan kartu/deck nyata dari database Supabase Cloud via Server Actions.

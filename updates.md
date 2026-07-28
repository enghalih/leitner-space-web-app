## 2026-07-28 (2-Column Desktop Layouts for Study, Trash & Result Pages)
**Fitur & Penyempurnaan UI yang Ditambahkan:**
- **Mode Study Responsif 2-Kolom (`components/study/study-interactive.tsx`):**
  - Pada layar besar/desktop (`md:`), halaman study diubah menjadi tata letak 2 kolom:
    - **Kolom 1 (Kiri, lebih lebar)**: Menampilkan 3D Flashcard berukuran besar (`h-[460px]`).
    - **Kolom 2 (Kanan)**: Menampilkan panel kontrol study berisi indikator progres, bar rasio, timer (`MM.SS`), level Box, serta tombol **Answer** / **Correct** & **Wrong**.
  - Pada layar seluler (`< md`), tetap menggunakan susunan vertikal 1 kolom yang ringkas.
- **Halaman Trash Responsif 2-Kolom (`app/settings/trash/trash-client.tsx`):**
  - Pada layar besar/desktop (`md:`), daftar trash dibagi menjadi 2 kolom:
    - **Kolom 1 (Kiri)**: Daftar kelompok deck dan kartu terhapus.
    - **Kolom 2 (Kanan)**: Panel aksi tetap (Action Panel Card) berisi ringkasan jumlah item terpilih dan tombol **Restore Selected** & **Delete Permanently**.
  - Pada layar seluler (`< md`), menggunakan daftar vertikal dan bar aksi melayang di bagian bawah.
- **Struktur Layout Root & Navigasi Permanen (`app/layout.tsx`):**
  - Memindahkan `BottomNav` (yang berisi `Sidebar` desktop & navbar seluler) ke dalam `app/layout.tsx` utama.
  - Memastikan `Sidebar` dan elemen navigasi **tetap berada di layar (tidak di-unmount/kosong)** saat berpindah halaman.
- **Komponen Skeleton Loading Instan Next.js (`loading.tsx`):**
  - Membuat `components/ui/skeleton.tsx` dengan efek `animate-pulse` halus.
  - Membuat file `loading.tsx` berisi kerangka halaman (skeleton loader) di semua rute:
    - Dashboard (`app/loading.tsx` & `app/dashboard/loading.tsx`)
    - Reports (`app/reports/loading.tsx`)
    - Settings (`app/settings/loading.tsx`)
    - Trash (`app/settings/trash/loading.tsx`)
    - Deck Flashcards (`app/dashboard/deck/[id]/loading.tsx`)
    - Study Mode (`app/dashboard/study/loading.tsx` & `app/dashboard/deck/[id]/study/loading.tsx`)

**Status Database:**
- Tidak ada perubahan pada schema database.

**Langkah Berikutnya:**
- Menjaga konsistensi visual dan aturan spacing/no-shadow di seluruh aplikasi.

---

## 2026-07-25 (Trash & Reports)
**Fitur & Penyempurnaan UI yang Ditambahkan:**
- **Reports Page (`/reports`):** 
  - Mengubah halaman laporan menjadi Server Component untuk mengambil data asli dari database.
  - Menghapus komponen `Streak` dan `Accuracy` (karena log riwayat belum diimplementasikan).
  - Mengambil data asli untuk `Total Studied`, `Leitner Box Distribution`, dan `Deck Mastery` berdasarkan data di tabel `cards` dan `decks`.
- **Trash Feature (`/settings/trash`):**
  - Membuat halaman Trash dengan UI interaktif berupa dropdown per deck dan checkbox.
  - Menambahkan kapabilitas *Restore* dan *Delete Permanently* untuk deck dan card.
  - Menyelaraskan logika *soft delete* agar menghapus/mengembalikan deck juga berdampak pada card di dalamnya.
  - Menambahkan *auto-cleanup* di backend (saat halaman diakses) untuk menghapus data permanen apabila telah melebihi masa retensi 30 hari sejak `deleted_at`.

**Status Database:**
- Memanfaatkan kolom `deleted_at` secara penuh pada `decks` dan `cards`.

**Langkah Berikutnya:**
- Menyesuaikan halaman-halaman lain jika ada kendala data atau menyiapkan fitur tambahan.

---

## 2026-07-25
**Features & Branch Operations:**
- Saved all active uncommitted work into a new branch: `saved-wip-changes`.
- Reset working tree and switched back to commit `098c18ff6f2690f4b083de52995ff96e1f7bf410` on `master` branch.

**Database Status:**
- Existing Supabase schema intact.

**Next Steps:**
- Await further instructions from user.

---

## 2026-07-23 (Lanjutan)
**Fitur & Penyempurnaan UI yang Ditambahkan:**
- **Pembuatan Deck:** Menambahkan `CreateDeckModal` di halaman Dashboard (`/dashboard`) yang akan muncul ketika pengguna menekan tombol "Tambah Deck".
- **Pengaturan Deck (`DeckSettingsForm`):**
  - Opsi `Card Direction` sekarang menggunakan format Enum dengan 3 pilihan: Front to Back (f2b), Back to Front (b2f), dan Acak.
  - Memilih warna kini dapat menggunakan `ColorPicker` (warna custom) dan daftar preset warna.
- **Edit & Hapus Deck:**
  - `RenameDeckModal`: Pengguna dapat mengubah nama deck dari menu pengaturan deck.
  - `DeleteDeckModal`: Terdapat konfirmasi hapus deck. Menambahkan logika *soft-delete* (menambahkan kolom `deleted_at` di database).
  - Deck yang terhapus (`deleted_at` terisi) tidak akan tampil di Dashboard.
- **Server Actions:** Dibuat di `app/actions/decks.ts` (`createDeck`, `updateDeck`, `deleteDeck`).

**Status Database:**
- Migrasi `20260723015113_update_decks_table.sql` telah di-*push* ke Supabase Cloud (membuat enum `card_direction_enum` dan kolom `deleted_at` di tabel `decks`).
- Tipe TypeScript database berhasil di-generate ulang (`lib/database.types.ts`).

**Langkah Berikutnya:**
- Menghubungkan fitur Cards (membuat, mengubah, dan menghapus kartu) serta menghubungkan Study View dengan backend.

---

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

# ADR 0002 - Pemilihan Database

- Status: Diusulkan
- Tanggal: 19 Desember 2026

## 1. Konteks

Sistem Pengaduan Fasilitas Kampus membutuhkan database untuk menyimpan data akun pengguna, laporan pengaduan, kategori fasilitas, status penanganan, dan riwayat perubahan laporan.

Data tersebut memiliki hubungan relasional sehingga membutuhkan database yang mendukung konsistensi transaksi.

## 2. Keputusan

Memilih PostgreSQL melalui layanan Google Cloud SQL sebagai database utama sistem.

Foto bukti pengaduan disimpan secara terpisah menggunakan Google Cloud Storage.

## 3. Alternatif yang Ditolak

- MySQL: tidak dipilih karena rancangan awal menggunakan PostgreSQL.
- PostgreSQL pada VM sendiri: membutuhkan pengelolaan backup, keamanan, dan pemeliharaan secara mandiri.
- NoSQL: kurang sesuai sebagai database utama untuk kebutuhan data relasional sistem.

## 4. Konsekuensi

Keuntungan:
- Mendukung transaksi dan relasi antardata.
- Pengelolaan database lebih sederhana.
- Data dapat diekspor untuk kebutuhan migrasi.

Kekurangan:
- Memerlukan biaya layanan database terkelola.
- Konfigurasi keamanan dan backup tetap harus diperhatikan.
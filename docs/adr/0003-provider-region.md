# ADR 0003 - Pemilihan Provider dan Region

- Status: Diusulkan
- Tanggal: 19 Desember 2026

## 1. Konteks

Sistem Pengaduan Fasilitas Kampus digunakan oleh mahasiswa dan petugas kampus di Indonesia.

Pemilihan provider dan region mempertimbangkan lokasi penyimpanan data, latensi, keamanan, dan ketersediaan layanan.

## 2. Keputusan

Memilih Google Cloud sebagai provider dengan region Jakarta (asia-southeast2).

Layanan yang direncanakan adalah:
- Google Cloud Run.
- Cloud SQL PostgreSQL.
- Google Cloud Storage.

## 3. Alternatif yang Ditolak

- AWS: menjadi alternatif, tetapi bukan pilihan dengan nilai tertinggi dalam matriks keputusan.
- DigitalOcean: lokasi region perlu dipertimbangkan.
- Region Singapura: tidak dipilih karena rancangan mengutamakan lokasi data di Indonesia.

## 4. Konsekuensi

Keuntungan:
- Lokasi layanan lebih dekat dengan pengguna Indonesia.
- Mendukung kebutuhan penyimpanan data di Indonesia.
- Mempermudah pengelolaan infrastruktur dalam satu provider.

Kekurangan:
- Beberapa layanan mungkin memiliki keterbatasan ketersediaan region.
- Terdapat risiko ketergantungan terhadap provider.

## 5. Rencana Migrasi

Apabila diperlukan perpindahan provider:
1. Memindahkan aplikasi menggunakan container.
2. Mengekspor database PostgreSQL.
3. Memindahkan file dari object storage.
4. Menyesuaikan konfigurasi layanan.
5. Melakukan pengujian setelah migrasi.
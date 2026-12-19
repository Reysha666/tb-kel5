# ADR 0001 - Pemilihan Solusi Arsitektur

- Status: Diusulkan
- Tanggal: 19 Desember 2026

## 1. Konteks

Sistem Pengaduan Fasilitas Kampus membutuhkan infrastruktur yang mampu menangani peningkatan jumlah pengguna. Sistem juga membutuhkan pengelolaan aplikasi yang mudah, skalabel, dan memiliki biaya operasional yang terjangkau.

## 2. Keputusan

Memilih Google Cloud Run sebagai layanan untuk menjalankan aplikasi berbasis container.

## 3. Alternatif yang Ditolak

- AWS EC2: membutuhkan pengelolaan server virtual secara mandiri.
- DigitalOcean App Platform: memiliki keterbatasan pilihan region.
- On-Premise: membutuhkan perangkat keras dan tenaga operasional sendiri.

## 4. Konsekuensi

Keuntungan:
- Pengelolaan server lebih sederhana.
- Mendukung peningkatan kapasitas aplikasi.
- Mendukung deployment berbasis container.

Kekurangan:
- Bergantung pada layanan Google Cloud.
- Biaya bergantung pada penggunaan layanan.
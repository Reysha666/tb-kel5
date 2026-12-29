# Catatan Operasional & Validasi Pengaduan Fasilitas Kampus

- **Kontributor:** Imalia Afizatur Rohmah (24161562043)
- **Kelompok:** 5
- **Proyek:** Sistem Pengaduan Fasilitas Kampus

## 1. Alur Singkat Penanganan Laporan
1. Mahasiswa mengirim pengaduan fasilitas (lokasi, kategori, foto, tingkat urgensi).
2. Sistem memvalidasi data dan memberi status awal `OPEN`.
3. Petugas/admin meninjau dan mengubah status ke `IN_PROGRESS` beserta estimasi penanganan.
4. Setelah selesai diperbaiki, status diperbarui ke `RESOLVED` dan menunggu konfirmasi pelapor.

## 2. Checklist Sebelum Merge Dokumentasi
- [ ] Dokumen yang sudah ada (`README`, kebutuhan, keputusan cloud, arsitektur, ADR, Kubernetes) tidak dihapus atau diubah sembarangan.
- [ ] Istilah status tiket selaras dengan alur tim.
- [ ] PR sudah direview anggota kelompok sebelum di-merge ke `main`.

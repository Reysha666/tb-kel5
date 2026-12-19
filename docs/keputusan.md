# Analisis Keputusan Cloud
## Sistem Pengaduan Fasilitas Kampus

## 1. Pemeriksaan Regulasi

Sistem Pengaduan Fasilitas Kampus mengelola data pengguna dan laporan pengaduan. Oleh karena itu, pemilihan layanan cloud perlu memperhatikan aspek keamanan dan regulasi.

| Aspek | Kondisi Sistem | Perlakuan |
|---|---|---|
| Data pribadi | Menyimpan nama, akun, dan identitas pelapor | Memperhatikan UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi. |
| Lokasi penyimpanan | Data disimpan pada layanan cloud | Memperhatikan ketentuan PP No. 71 Tahun 2019 tentang Penyelenggaraan Sistem dan Transaksi Elektronik. |
| Sistem elektronik | Aplikasi dapat diakses melalui internet | Memperhatikan kewajiban pendaftaran PSE sesuai ketentuan yang berlaku. |
| Data kesehatan | Tidak mengelola data kesehatan | Tidak memerlukan perlakuan khusus untuk data kesehatan. |

Catatan:
Status perguruan tinggi (negeri atau swasta) harus dipastikan terlebih dahulu. Persyaratan lokasi penyimpanan dan pemrosesan data perlu disesuaikan dengan status penyelenggara dan ketentuan yang berlaku.

## 2. Alternatif Solusi Cloud

Terdapat empat alternatif yang dipertimbangkan.

| Alternatif | Teknologi | Keterangan |
|---|---|---|
| A | Google Cloud Run + Cloud SQL PostgreSQL | Aplikasi berbasis container dengan pengelolaan server minimal. |
| B | AWS EC2 + Amazon RDS | Menggunakan virtual machine dan database terkelola. |
| C | DigitalOcean App Platform + Managed PostgreSQL | Platform aplikasi dengan pengelolaan infrastruktur lebih sederhana. |
| D | On-Premise | Menggunakan server fisik milik kampus. |

Estimasi biaya awal per bulan:

| Alternatif | Estimasi Biaya |
|---|---:|
| A. Google Cloud | Rp500.000–Rp1.500.000 |
| B. AWS | Rp700.000–Rp2.000.000 |
| C. DigitalOcean | Rp600.000–Rp1.800.000 |
| D. On-Premise | Bergantung biaya perangkat dan operasional |

Catatan: Estimasi biaya merupakan perkiraan perencanaan, bukan harga penawaran resmi. Biaya aktual harus diperiksa menggunakan kalkulator resmi masing-masing penyedia cloud.

## 3. Kriteria Penilaian dan Bobot

Kriteria digunakan untuk membandingkan setiap alternatif.

| Kriteria | Bobot | Alasan |
|---|---:|---|
| Biaya | 25 | Menyesuaikan kemampuan anggaran operasional kampus. |
| Kepatuhan dan lokasi data | 20 | Sistem mengelola identitas pengguna dan laporan. |
| Kemudahan operasional | 20 | Pengelolaan sistem diharapkan tidak terlalu kompleks. |
| Skalabilitas | 15 | Sistem harus mampu menangani peningkatan pengguna. |
| Keamanan | 10 | Data laporan dan identitas pengguna perlu dilindungi. |
| Waktu implementasi | 10 | Sistem diharapkan dapat dikembangkan dengan cepat. |
| **Total** | **100** | |

## 4. Matriks Keputusan

Penilaian menggunakan skala 1 sampai 5.

Keterangan:
- 1 = Sangat buruk
- 2 = Buruk
- 3 = Cukup
- 4 = Baik
- 5 = Sangat baik

| Kriteria | Bobot | Google Cloud | AWS | DigitalOcean | On-Premise |
|---|---:|---:|---:|---:|---:|
| Biaya | 25 | 4 | 3 | 4 | 2 |
| Kepatuhan dan lokasi data | 20 | 5 | 5 | 3 | 5 |
| Kemudahan operasional | 20 | 4 | 3 | 5 | 2 |
| Skalabilitas | 15 | 5 | 3 | 4 | 1 |
| Keamanan | 10 | 4 | 4 | 3 | 2 |
| Waktu implementasi | 10 | 5 | 3 | 5 | 2 |
| **Nilai Akhir** | **100** | **4,45** | **3,55** | **3,95** | **2,50** |

Rumus perhitungan:

Nilai akhir = Jumlah (Bobot × Skor) / 100.

### Alasan Penilaian

1. Google Cloud memperoleh nilai tinggi karena mendukung container, autoscaling, dan layanan database terkelola.
2. AWS memiliki layanan cloud yang lengkap, tetapi pengelolaan virtual machine membutuhkan konfigurasi lebih banyak.
3. DigitalOcean memiliki kemudahan pengelolaan aplikasi, tetapi pilihan lokasi region perlu dipertimbangkan.
4. On-Premise memberikan kendali terhadap server, tetapi membutuhkan perangkat dan tenaga operasional sendiri.

## 5. Uji Kepekaan

Uji kepekaan dilakukan dengan meningkatkan bobot biaya dari 25 menjadi 35.

Bobot kemudahan operasional dikurangi dari 20 menjadi 15, sedangkan bobot skalabilitas dikurangi dari 15 menjadi 10.

| Kriteria | Bobot Baru |
|---|---:|
| Biaya | 35 |
| Kepatuhan dan lokasi data | 20 |
| Kemudahan operasional | 15 |
| Skalabilitas | 10 |
| Keamanan | 10 |
| Waktu implementasi | 10 |
| **Total** | **100** |

Hasil perhitungan:

| Alternatif | Nilai Awal | Nilai Baru |
|---|---:|---:|
| Google Cloud | 4,45 | 4,40 |
| AWS | 3,55 | 3,50 |
| DigitalOcean | 3,95 | 3,95 |
| On-Premise | 2,50 | 2,50 |

Hasil uji kepekaan menunjukkan Google Cloud tetap memperoleh nilai tertinggi meskipun bobot biaya ditingkatkan.

Dengan demikian, keputusan pemilihan Google Cloud cukup stabil terhadap perubahan bobot kriteria tersebut.

## 6. Keputusan Akhir

Berdasarkan hasil matriks keputusan, alternatif yang dipilih adalah Google Cloud.

Rincian keputusan:

- Provider: Google Cloud.
- Model deployment: Public Cloud.
- Layanan aplikasi: Google Cloud Run.
- Database: Cloud SQL PostgreSQL.
- Penyimpanan file: Google Cloud Storage.
- Region target: Jakarta (asia-southeast2).

### Alasan Pemilihan

Google Cloud dipilih karena memperoleh nilai tertinggi sebesar 4,45. Selain itu, Cloud Run mendukung deployment aplikasi berbasis container dan dapat menyesuaikan kapasitas berdasarkan kebutuhan.

Penggunaan Cloud SQL PostgreSQL juga membantu mengurangi beban pengelolaan database secara mandiri.

## 7. Risiko Vendor Lock-in dan Exit Plan

Risiko vendor lock-in dapat terjadi karena sistem menggunakan layanan khusus dari Google Cloud.

Upaya mengurangi risiko tersebut:

1. Menggunakan container agar aplikasi lebih mudah dipindahkan.
2. Menggunakan PostgreSQL sebagai database agar data dapat diekspor.
3. Menyimpan file dalam format umum.
4. Mendokumentasikan konfigurasi infrastruktur.
5. Menyiapkan prosedur migrasi ke penyedia cloud lain apabila diperlukan.

## 8. Kondisi Peninjauan Ulang

Keputusan cloud akan ditinjau ulang apabila:

1. Jumlah pengguna meningkat secara signifikan.
2. Biaya operasional melebihi anggaran kampus.
3. Terjadi perubahan regulasi mengenai penyimpanan data.
4. Kebutuhan keamanan dan ketersediaan layanan meningkat.
5. Provider tidak lagi memenuhi kebutuhan sistem.

## 9. Kesimpulan

Berdasarkan perbandingan alternatif dan hasil matriks keputusan, Google Cloud menjadi pilihan utama untuk rancangan Sistem Pengaduan Fasilitas Kampus.

Kombinasi Cloud Run, Cloud SQL PostgreSQL, dan Cloud Storage diharapkan dapat mendukung pengelolaan aplikasi, database, serta penyimpanan bukti pengaduan secara terpisah.
# Analisis Kebutuhan Sistem
## Sistem Pengaduan Fasilitas Kampus

## 1. Gambaran Sistem

Sistem Pengaduan Fasilitas Kampus merupakan aplikasi berbasis web yang digunakan mahasiswa untuk melaporkan kerusakan atau permasalahan fasilitas kampus. Petugas sarana dan prasarana dapat menerima, memverifikasi, serta memperbarui status penanganan laporan.

## 2. Asumsi Beban Kerja

Perhitungan dilakukan menggunakan dua skenario, yaitu 1.000 pengguna dan 10.000 pengguna.

Asumsi yang digunakan:

- Pengguna terdaftar: 1.000 dan 10.000 pengguna.
- Pengguna aktif pada waktu puncak: 10% dari pengguna terdaftar.
- Setiap pengguna aktif menghasilkan 2 request per menit.
- Rata-rata ukuran data setiap request: 200 KB.
- Setiap pengguna membuat 2 laporan dengan foto setiap bulan.
- Rata-rata ukuran foto setiap laporan: 2 MB.
- Periode penyimpanan data: 12 bulan.

Asumsi tersebut merupakan estimasi awal untuk perancangan dan perlu divalidasi melalui pengujian aplikasi.

## 3. Perhitungan Workload

### A. Skenario 1.000 Pengguna

Pengguna aktif:
10% x 1.000 = 100 pengguna.

Request per detik:
100 x 2 / 60 = 3,33 RPS.

Estimasi kebutuhan CPU:
3,33 x 0,05 detik = 0,17 vCPU.

Dengan cadangan kapasitas, disiapkan sekitar 1 vCPU untuk beban awal.

Estimasi penyimpanan foto:
1.000 x 2 x 2 MB x 12 = 48.000 MB atau sekitar 48 GB per tahun.

Estimasi bandwidth:
3,33 x 200 KB = 666 KB/detik atau sekitar 0,67 MB/detik.

### B. Skenario 10.000 Pengguna

Pengguna aktif:
10% x 10.000 = 1.000 pengguna.

Request per detik:
1.000 x 2 / 60 = 33,33 RPS.

Estimasi kebutuhan CPU:
33,33 x 0,05 detik = 1,67 vCPU.

Dengan cadangan kapasitas, disiapkan sekitar 4 vCPU secara keseluruhan.

Estimasi penyimpanan foto:
10.000 x 2 x 2 MB x 12 = 480.000 MB atau sekitar 480 GB per tahun.

Estimasi bandwidth:
33,33 x 200 KB = 6.666 KB/detik atau sekitar 6,67 MB/detik.

## 4. Ringkasan Kebutuhan Infrastruktur

| Komponen | 1.000 Pengguna | 10.000 Pengguna |
|---|---:|---:|
| Pengguna aktif puncak | 100 | 1.000 |
| Request per detik | 3,33 RPS | 33,33 RPS |
| Estimasi CPU | 1 vCPU | 4 vCPU |
| Estimasi RAM | 1 GB | 4 GB |
| Penyimpanan foto/tahun | 48 GB | 480 GB |
| Bandwidth puncak | 0,67 MB/s | 6,67 MB/s |

Kebutuhan CPU dan RAM merupakan target kapasitas awal, bukan hasil pengukuran aplikasi. Kapasitas aktual harus disesuaikan berdasarkan hasil load testing.

## 5. Service Level Objective (SLO)

| Parameter | Target |
|---|---|
| Availability | Minimal 99,5% per bulan |
| Response time | p95 maksimal 2,5 detik |
| Error rate | Maksimal 1% |
| Backup database | Minimal 1 kali sehari |
| Pemulihan layanan | Target maksimal 4 jam |

## 6. Kebutuhan Fungsional

1. Mahasiswa dapat melakukan login ke dalam sistem.
2. Mahasiswa dapat membuat laporan kerusakan fasilitas dengan menyertakan deskripsi dan foto.
3. Petugas dapat melihat, memverifikasi, dan memperbarui status laporan.
4. Mahasiswa dapat melihat perkembangan status laporan yang telah dikirim.

## 7. Kebutuhan Nonfungsional

- Sistem dapat diakses melalui browser.
- Sistem memiliki autentikasi dan pembatasan hak akses.
- Data pengguna dan laporan harus dilindungi.
- Sistem dapat dikembangkan untuk menangani peningkatan jumlah pengguna.
- Sistem menyediakan pencadangan data secara berkala.

## 8. Catatan

Perhitungan di atas merupakan estimasi perencanaan, bukan hasil pengujian beban aktual. Implementasi dan pengujian dilakukan menggunakan data simulasi, bukan data pribadi mahasiswa yang sebenarnya.
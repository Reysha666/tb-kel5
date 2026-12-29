# Monitoring dan Operasional Sistem

- Status: Rancangan
- Proyek: Sistem Pengaduan Fasilitas Kampus
- Provider: Google Cloud
- Region: Jakarta (asia-southeast2)

## 1. Tujuan

Monitoring dan operasional dirancang untuk memastikan sistem pengaduan fasilitas kampus dapat berjalan dengan baik, mendeteksi gangguan lebih awal, serta membantu tim melakukan penanganan ketika terjadi masalah.

Dokumen ini merupakan rancangan operasional berdasarkan arsitektur yang telah disusun, bukan bukti bahwa seluruh layanan monitoring sudah diterapkan.

## 2. Komponen yang Dipantau

| Komponen | Aspek Pemantauan |
|---|---|
| Google Cloud Run | Ketersediaan aplikasi, penggunaan CPU dan memori, serta permintaan yang gagal |
| Cloud SQL PostgreSQL | Koneksi database, penggunaan CPU dan memori, serta keberhasilan backup |
| Google Cloud Storage | Ketersediaan penyimpanan dan kapasitas penggunaan |
| Aplikasi | Waktu respons, tingkat kesalahan, dan kondisi endpoint kesehatan |

Google Cloud Logging digunakan untuk mengumpulkan log aplikasi dan layanan. Google Cloud Monitoring digunakan untuk memantau metrik serta mengatur peringatan.

## 3. Indikator Pemantauan

Indikator pemantauan mengacu pada target layanan dalam dokumen kebutuhan sistem:

| Indikator | Target |
|---|---|
| Ketersediaan sistem | Minimal 99,5% per bulan |
| Waktu respons persentil ke-95 (p95) | Maksimal 2,5 detik |
| Tingkat permintaan gagal | Maksimal 1% |
| Backup database | Dilakukan setiap hari |
| Recovery Time Objective (RTO) | Maksimal 4 jam |

Selain indikator tersebut, tim perlu memantau penggunaan sumber daya aplikasi, kondisi koneksi database, dan kapasitas penyimpanan.

## 4. Peringatan (Alert)

Peringatan dirancang untuk membantu tim mengetahui kondisi yang membutuhkan pemeriksaan atau tindakan.

| Kondisi | Tindakan Awal |
|---|---|
| Aplikasi tidak dapat diakses | Periksa status layanan dan log aplikasi |
| Waktu respons melebihi target | Periksa penggunaan sumber daya dan proses aplikasi |
| Tingkat permintaan gagal melebihi target | Periksa log error dan koneksi layanan |
| Koneksi database bermasalah | Periksa status Cloud SQL dan koneksi aplikasi |
| Backup database gagal | Periksa konfigurasi dan riwayat backup |
| Kapasitas penyimpanan mendekati batas | Evaluasi penggunaan dan kebutuhan penyimpanan |

Ambang batas teknis untuk penggunaan CPU, memori, dan penyimpanan perlu ditentukan berdasarkan hasil pemantauan awal.

## 5. Prosedur Penanganan Gangguan

Apabila terjadi gangguan, tim melakukan langkah berikut:

1. Mengidentifikasi laporan gangguan atau peringatan dari sistem monitoring.
2. Memeriksa log untuk menemukan sumber permasalahan.
3. Menentukan komponen yang terdampak, seperti aplikasi, database, atau penyimpanan.
4. Melakukan tindakan perbaikan sesuai penyebab gangguan.
5. Menguji kembali fungsi sistem setelah perbaikan.
6. Mencatat penyebab, dampak, dan tindakan penyelesaian sebagai bahan evaluasi.

## 6. Backup dan Pemulihan

Database PostgreSQL direncanakan memiliki backup harian untuk mengurangi risiko kehilangan data.

Apabila terjadi kehilangan atau kerusakan data, tim melakukan pemulihan menggunakan backup yang tersedia. Proses pemulihan harus memperhatikan target RTO maksimal 4 jam sebagaimana ditetapkan dalam dokumen kebutuhan sistem.

Pengujian pemulihan backup perlu dilakukan secara berkala untuk memastikan data dapat digunakan kembali.

## 7. Keamanan Log

Pengelolaan log harus memperhatikan keamanan informasi dengan ketentuan:

- Tidak mencatat password, token, atau kredensial rahasia.
- Menghindari pencatatan data pribadi pengguna yang tidak diperlukan.
- Membatasi akses log hanya kepada pihak yang berwenang.
- Meninjau log secara berkala untuk mendeteksi aktivitas yang tidak wajar.

## 8. Evaluasi Operasional

Evaluasi dilakukan secara berkala dengan memperhatikan:

- Pencapaian target ketersediaan sistem.
- Waktu respons dan tingkat permintaan gagal.
- Kondisi database dan keberhasilan backup.
- Riwayat gangguan dan penyelesaiannya.
- Kebutuhan peningkatan kapasitas infrastruktur.

Hasil evaluasi digunakan sebagai dasar perbaikan dan pengembangan sistem selanjutnya.

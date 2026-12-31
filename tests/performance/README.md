# Laporan Pengujian Performa

## Tujuan
Pengujian dilakukan untuk mengetahui performa aplikasi Sistem Pengaduan Fasilitas Kampus ketika menerima sejumlah request secara bersamaan.

## Tools
- Grafana k6 v2.4.0
- Docker Compose
- PHP 8.4
- PostgreSQL 17

## Skenario Pengujian
- Virtual Users: 10
- Durasi: 30 detik
- Endpoint: GET /health
- Target: http://localhost:8080/health

## Hasil Pengujian

| Metrik | Hasil |
|---|---:|
| Total HTTP Requests | 300 |
| Request per Second | 9.80 |
| Average Response Time | 15.62 ms |
| Median Response Time | 10.03 ms |
| P90 Response Time | 28.05 ms |
| P95 Response Time | 42.51 ms |
| Maximum Response Time | 95.56 ms |
| Failed Requests | 0% |
| Checks Succeeded | 600/600 (100%) |

## Threshold
- HTTP request duration P95 < 500 ms: Passed
- HTTP request failed rate < 1%: Passed

## Kesimpulan
Berdasarkan hasil pengujian menggunakan Grafana k6 dengan
10 virtual users selama 30 detik, aplikasi berhasil menangani
300 HTTP requests dengan rata-rata waktu respons 15.62 ms.

Seluruh pemeriksaan berhasil dengan tingkat keberhasilan 100%
dan tidak ditemukan HTTP request yang gagal. Persentil ke-95
waktu respons sebesar 42.51 ms juga berada di bawah batas
500 ms yang ditentukan.

Dengan demikian, aplikasi memenuhi threshold performa pada
skenario pengujian ini. Hasil tersebut terbatas pada endpoint
/health dan belum mewakili pengujian seluruh fitur aplikasi.

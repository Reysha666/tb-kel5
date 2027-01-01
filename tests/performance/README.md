# Laporan Pengujian Performa

## 1. Tujuan

Pengujian dilakukan untuk mengetahui performa aplikasi Sistem Pengaduan Fasilitas Kampus ketika menerima request secara bersamaan.

## 2. Tools

- Grafana k6 v2.4.0
- Docker Compose
- PHP 8.4
- PostgreSQL 17

## 3. Skenario Pengujian

Pengujian dilakukan pada aplikasi lokal menggunakan endpoint `GET http://localhost:8080/health`.

| Jenis Pengujian | Virtual Users | Durasi |
|---|---:|---:|
| Smoke Test | 1 | 30 detik |
| Load Test | 25 | 1 menit |
| Load Test | 50 | 1 menit |
| Load Test | 100 | 1 menit |

## 4. Hasil Pengujian

| Jenis | VU | Total Request | Rata-rata (ms) | P95 (ms) | Error |
|---|---:|---:|---:|---:|---:|
| Smoke Test | 1 | 30 | 9.76 | 12.44 | 0.00% |
| Load Test | 25 | 1,456 | 38.96 | 39.75 | 0.00% |
| Load Test | 50 | 2,905 | 40.54 | 68.68 | 0.00% |
| Load Test | 100 | 5,317 | 136.55 | 335.26 | 0.00% |

## 5. Hasil Pemeriksaan

Seluruh pemeriksaan HTTP status 200 dan database OK berhasil.

| VU | Checks Berhasil | Checks Gagal |
|---:|---:|---:|
| 1 | 60 | 0 |
| 25 | 2,912 | 0 |
| 50 | 5,810 | 0 |
| 100 | 10,634 | 0 |

Target performa:
- P95 response time < 500 ms.
- HTTP request failed rate < 1%.

Keempat skenario memenuhi kedua threshold berdasarkan output terminal k6. Seluruh pemeriksaan berhasil tanpa check yang gagal.

## 6. Grafik P95 terhadap Virtual Users

Grafik tersedia pada `results/grafik-p95-vs-vu.svg`.

## 7. Kesimpulan

Aplikasi berhasil menangani pengujian hingga 100 virtual users. Pada pengujian 100 VU, tercatat 5.317 request dengan rata-rata waktu respons 136,55 ms dan P95 sebesar 335,26 ms. Error rate tercatat 0% dan seluruh pemeriksaan berhasil. Peningkatan jumlah virtual users menyebabkan kenaikan waktu respons, terutama pada 100 VU. Pengujian ini terbatas pada endpoint `/health` dan belum mewakili seluruh fitur aplikasi.

# ARSITEKTUR SISTEM
## Sistem Pengaduan Fasilitas Kampus

## 1. Gambaran Umum

Sistem Pengaduan Fasilitas Kampus merupakan aplikasi berbasis web yang digunakan mahasiswa untuk melaporkan kerusakan atau permasalahan fasilitas kampus.

Sistem ini membantu petugas sarana dan prasarana dalam menerima, memverifikasi, serta memperbarui status penanganan laporan. Admin kampus juga dapat mengelola akun pengguna dan data pengaduan.

Arsitektur sistem dirancang menggunakan layanan Google Cloud dengan region Jakarta (asia-southeast2).

## 2. Tujuan Arsitektur

Tujuan perancangan arsitektur sistem adalah:

1. Mempermudah mahasiswa dalam menyampaikan pengaduan fasilitas kampus.
2. Mempermudah petugas dalam mengelola dan memantau laporan.
3. Memisahkan komponen aplikasi, database, dan penyimpanan file.
4. Mendukung peningkatan kapasitas sistem ketika jumlah pengguna bertambah.
5. Menjaga keamanan dan ketersediaan data pengaduan.

## 3. Diagram C4 Level 1 - System Context

Diagram C4 Level 1 menggambarkan hubungan antara sistem dengan pengguna maupun layanan eksternal.

```mermaid
flowchart LR
    mahasiswa["Mahasiswa"]
    petugas["Petugas Sarana dan Prasarana"]
    admin["Admin Kampus"]

    sistem["SISTEM PENGADUAN FASILITAS KAMPUS"]

    sso["Sistem Login Kampus"]
    email["Layanan Email Kampus"]

    mahasiswa -->|"Mengirim pengaduan dan melihat status"| sistem
    petugas -->|"Memverifikasi dan memperbarui laporan"| sistem
    admin -->|"Mengelola akun dan data"| sistem

    sistem -.->|"Validasi identitas pengguna"| sso
    sistem -.->|"Mengirim notifikasi laporan"| email
```

### Penjelasan Diagram C4 Level 1

- Mahasiswa: pengguna yang mengirim laporan kerusakan fasilitas dan memantau status pengaduan.
- Petugas Sarana dan Prasarana: pengguna yang memverifikasi dan menangani laporan.
- Admin Kampus: pengguna yang mengelola akun dan data sistem.
- Sistem Pengaduan Fasilitas Kampus: aplikasi utama yang memproses seluruh aktivitas pengaduan.
- Sistem Login Kampus: layanan eksternal untuk membantu autentikasi pengguna.
- Layanan Email Kampus: layanan eksternal untuk mengirim pemberitahuan kepada pengguna.

## 4. Diagram C4 Level 2 - Container

Diagram C4 Level 2 menggambarkan komponen utama yang terdapat di dalam sistem beserta hubungan antar-komponen.

Rancangan deployment menggunakan Google Cloud dengan region Jakarta (asia-southeast2).

```mermaid
flowchart TB
    mahasiswa["Browser Mahasiswa"]
    petugas["Browser Petugas"]
    admin["Browser Admin"]

    subgraph cloud["Google Cloud - Region Jakarta (asia-southeast2)"]
        web["Web UI dan Backend API<br/>Google Cloud Run"]

        db[("Cloud SQL<br/>PostgreSQL")]

        storage[("Cloud Storage<br/>Foto Bukti Pengaduan")]

        monitoring["Cloud Logging<br/>dan Monitoring"]

        web -->|"Koneksi database"| db
        web -->|"Penyimpanan dan pengambilan foto"| storage
        web -->|"Log dan metrik aplikasi"| monitoring
    end

    sso["Sistem Login Kampus"]
    email["Layanan Email Kampus"]

    mahasiswa -->|"HTTPS"| web
    petugas -->|"HTTPS"| web
    admin -->|"HTTPS"| web

    web -.->|"Autentikasi pengguna"| sso
    web -.->|"Notifikasi pengaduan"| email
```

### Penjelasan Diagram C4 Level 2

#### A. Web UI dan Backend API

Merupakan komponen utama aplikasi yang menyediakan antarmuka pengguna dan memproses permintaan dari mahasiswa, petugas, serta admin.

Komponen ini dirancang menggunakan container aplikasi yang dijalankan melalui Google Cloud Run.

#### B. Cloud SQL PostgreSQL

Digunakan untuk menyimpan data utama sistem, seperti:

- Data akun pengguna.
- Data laporan pengaduan.
- Kategori fasilitas.
- Status penanganan laporan.
- Riwayat perubahan laporan.

#### C. Cloud Storage

Digunakan untuk menyimpan foto bukti kerusakan fasilitas yang dikirimkan oleh mahasiswa.

Penyimpanan foto dipisahkan dari database agar pengelolaan file lebih mudah.

#### D. Cloud Logging dan Monitoring

Digunakan untuk mencatat aktivitas aplikasi dan memantau kondisi layanan sehingga mempermudah proses pemeliharaan dan pemeriksaan apabila terjadi kesalahan.

#### E. Sistem Login Kampus

Merupakan layanan eksternal yang direncanakan untuk membantu proses autentikasi pengguna.

#### F. Layanan Email Kampus

Merupakan layanan eksternal yang direncanakan untuk mengirimkan notifikasi kepada pengguna mengenai perkembangan laporan pengaduan.

## 5. Teknologi yang Digunakan

| Komponen | Teknologi |
|---|---|
| Provider Cloud | Google Cloud |
| Region | Jakarta (asia-southeast2) |
| Aplikasi | Google Cloud Run |
| Database | Cloud SQL PostgreSQL |
| Object Storage | Google Cloud Storage |
| Monitoring | Cloud Logging dan Monitoring |
| Container | Docker |

## 6. Alur Kerja Sistem

Alur kerja Sistem Pengaduan Fasilitas Kampus adalah sebagai berikut:

1. Mahasiswa membuka aplikasi melalui browser.
2. Mahasiswa melakukan login ke dalam sistem.
3. Mahasiswa mengisi formulir pengaduan dan mengunggah foto kerusakan fasilitas.
4. Backend API memproses laporan yang dikirimkan.
5. Data laporan disimpan ke dalam Cloud SQL PostgreSQL.
6. Foto bukti disimpan ke dalam Cloud Storage.
7. Petugas membuka laporan dan melakukan verifikasi.
8. Petugas memperbarui status penanganan laporan.
9. Mahasiswa dapat melihat perkembangan status pengaduan.

## 7. Deployment Arsitektur

Rancangan deployment menggunakan model Public Cloud dengan layanan Google Cloud.

Komponen aplikasi dan data direncanakan menggunakan region Jakarta (asia-southeast2).

| Komponen | Layanan | Fungsi |
|---|---|---|
| Application | Cloud Run | Menjalankan aplikasi web dan backend API |
| Database | Cloud SQL PostgreSQL | Menyimpan data pengaduan |
| Storage | Cloud Storage | Menyimpan foto bukti |
| Monitoring | Cloud Logging | Mencatat aktivitas aplikasi |

## 8. Keamanan Sistem

Beberapa aspek keamanan yang direncanakan dalam sistem:

1. Menggunakan HTTPS untuk komunikasi aplikasi.
2. Menerapkan autentikasi pengguna.
3. Membatasi hak akses berdasarkan peran pengguna.
4. Membatasi akses terhadap database dan penyimpanan file.
5. Melakukan pencadangan database secara berkala.
6. Menggunakan data simulasi selama kegiatan praktikum.

## 9. Kesimpulan

Arsitektur Sistem Pengaduan Fasilitas Kampus dirancang menggunakan pendekatan container dan layanan cloud terkelola.

Pemisahan antara aplikasi, database, dan penyimpanan file diharapkan dapat mempermudah pengembangan serta pemeliharaan sistem.

Penggunaan Google Cloud Run, Cloud SQL PostgreSQL, dan Cloud Storage menjadi rancangan solusi untuk mendukung kebutuhan sistem dalam menangani laporan pengaduan fasilitas kampus.

Catatan: Diagram dan layanan cloud di atas merupakan rancangan arsitektur target, bukan bukti bahwa seluruh layanan sudah diimplementasikan.
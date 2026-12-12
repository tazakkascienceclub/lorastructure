# Lora Structure (lorastructure.scientaz.id)

Situs tiga bahasa (Indonesia, Inggris, Arab) untuk artikel penelitian "LoRaStructure: Infrastruktur Jaringan Sensor Nirkabel Jarak Jauh Menggunakan Mikrokontroler ESP32 untuk Sistem Pemantauan Terpadu", KMI Pondok Modern Tazakka. Berisi Beranda, Artikel (teks + PDF 18 halaman), Tim Peneliti (video), Institusi, Galeri, Testimoni, dan Dashboard.

Situs statis (HTML, CSS, JavaScript) tanpa proses build. Dipublikasikan dengan GitHub Pages (branch `main`, folder root) di domain `lorastructure.scientaz.id` (lihat `CNAME`).

## Backend (Supabase)

Proyek Supabase: **Website science** (`rxfmwgubbmwlyxeefbdk`). Skema ada di `supabase/lorastructure.sql`. Situs memanggil REST API dan Storage Supabase langsung dari `backend.js` memakai kunci *publishable* (publik, aman di browser). Jangan pernah memasukkan service_role / secret key ke repo ini.

| Objek | Isi | Aturan akses publik |
|---|---|---|
| Tabel `lorastructure_testimoni` | Testimoni tulisan atau video (nama, peran, bintang 1-5) | Kirim: boleh (status otomatis `menunggu`). Baca: hanya yang `disetujui`. Ubah/hapus: tidak. Maks. 20 kiriman per 10 menit. |
| Bucket `lorastructure-video` (privat) | File video testimoni | Unggah: boleh, maks. 15 MB, hanya mp4/webm/mov, maks. 10 video per jam, total bucket maks. 400 MB. Putar: hanya video yang testimoninya `disetujui` (lewat tautan sementara 1 jam). |

### Moderasi

- **Menyetujui testimoni:** Supabase -> Table Editor -> `lorastructure_testimoni` -> ubah kolom `status` dari `menunggu` ke `disetujui` (atau `ditolak`).
- **Video yang ditolak:** setelah menolak, hapus filenya di Storage -> `lorastructure-video` (nama file = kolom `video_path`) agar kuota tidak penuh.

## Mencoba di komputer

Jalankan `python3 -m http.server` di folder ini, lalu buka `http://localhost:8000`.

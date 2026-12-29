# 90 Hari Challenge - Habit Tracker (PWA)

Aplikasi **Habit Tracker 90 Hari Challenge** berbasis **Progressive Web App (PWA)** yang bisa diinstall ke layar utama HP/desktop dan digunakan secara offline. Seluruh progres tersimpan otomatis di `localStorage` perangkat Anda.

## Fitur Utama

- **Tracking 90 Hari** dalam 3 blok rapi (`Hari 1 - 30`, `Hari 31 - 60`, `Hari 61 - 90`) dengan kolom `No.` dan `Kebiasaan` yang tetap menempel (*sticky*) saat di-scroll di HP.
- **Ringkasan Progres Real-Time**: persentase keseluruhan, jumlah ceklis, progress bar per blok, dan ringkasan per kebiasaan (`#1 0/90`).
- **Kelola Kebiasaan Lengkap**: tambah kebiasaan baru, ubah nama, atur urutan (*drag & drop* di desktop atau tombol panah di HP), serta hapus kebiasaan dengan dialog konfirmasi.
- **Cadangkan & Pulihkan (JSON)**: ekspor progres ke file JSON dan pulihkan kembali di perangkat lain.
- **Siap Offline & Bisa Diinstall (PWA)**:
  - Service Worker otomatis (`vite-plugin-pwa`) dengan cache penuh untuk aset aplikasi & font.
  - Web App Manifest lengkap dengan ikon `192x192`, `512x512`, `maskable`, `apple-touch-icon` (PNG), dan `favicon`.
  - Tombol **Install Aplikasi** langsung di dalam antarmuka (termasuk panduan untuk iPhone/iPad Safari).
  - Indikator otomatis saat perangkat sedang offline.

## Menjalankan di Komputer Lokal

```bash
npm install
npm run dev
```

Untuk membuat build produksi:

```bash
npm run build
npm run preview
```

## Cara Upload & Deploy ke GitHub Pages

Proyek ini sudah dilengkapi workflow otomatis di `.github/workflows/deploy.yml` yang otomatis menyesuaikan *base path* dengan nama repository Anda.

1. Buat repository baru di GitHub (misalnya `90-hari-challenge`).
2. Upload atau push seluruh isi proyek ini ke branch `main`.
3. Buka **Settings → Pages** di repository GitHub Anda.
4. Pada bagian **Build and deployment → Source**, pilih **GitHub Actions**.
5. Tunggu beberapa saat hingga workflow selesai di tab **Actions**.
6. Aplikasi PWA Anda aktif di:
   `https://<username-github>.github.io/<nama-repository>/`

> Jika menggunakan Vercel atau Netlify, cukup hubungkan repository GitHub ini — `npm run build` akan otomatis menghasilkan folder `dist/` siap pakai tanpa konfigurasi tambahan.

# Bryna Kos — Landing Page Website

Website resmi **Bryna Kos**, hunian mahasiswa yang nyaman, praktis, dan strategis di Purwokerto, Jawa Tengah. Dibangun menggunakan React + Vite dengan desain modern minimalis bernuansa hangat.

## Informasi Utama Proyek

- **Main Administrator & Project Manager**: Wening
- **Tech Stack**: React.js, Vite, JavaScript, CSS, Lucide React, React Hooks
- **Bahasa Konten**: Bahasa Indonesia
- **Arsitektur Data**: Terpusat di `src/data/kosData.js` (tanpa backend, database, autentikasi, atau sistem pembayaran)

## Struktur Folder

```text
public/
  images/
    hero/
    rooms/
    facilities/
    gallery/
src/
  components/
    Navbar.jsx & Navbar.css
    Hero.jsx & Hero.css
    About.jsx & About.css
    Room.jsx & Room.css
    Facilities.jsx & Facilities.css
    Gallery.jsx & Gallery.css
    Rules.jsx & Rules.css
    Location.jsx & Location.css
    Contact.jsx & Contact.css
    Footer.jsx & Footer.css
    WhatsAppButton.jsx & WhatsAppButton.css
  data/
    kosData.js
  App.jsx
  main.jsx
  index.css
```

## Menjalankan Proyek Secara Lokal

Pastikan Node.js (disarankan v18+) dan npm sudah terpasang.

```bash
# 1. Masuk ke folder proyek
cd "BRYNA KOST_PROJECT"

# 2. Install seluruh dependensi
npm install

# 3. Jalankan server pengembangan (development)
npm run dev

# 4. Jalankan linter untuk cek kualitas kode
npm run lint

# 5. Bangun hasil produksi (output berada di folder dist/)
npm run build

# 6. Pratinjau hasil build produksi secara lokal
npm run preview
```

## Panduan Kolaborasi Tim (GitHub)

Wening bertugas sebagai **Main Administrator & Project Manager** yang mengelola struktur proyek, `src/data/kosData.js`, komponen `About` & `Room`, integrasi akhir di `src/App.jsx`, serta deployment. Anggota tim (Alta, Audi, Tiara) dapat mengembangkan atau memperbarui bagian komponen masing-masing secara terpisah tanpa menimbulkan konflik CSS maupun data.

### Aturan Kolaborasi

1. **Jangan langsung push ke `main`**. Buat branch baru untuk setiap fitur atau section:
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feat/nama-anggota-section
   ```
2. **Gunakan data terpusat**: Semua informasi bisnis (alamat, fasilitas, tata tertib, nomor WhatsApp, link Google Maps) wajib diambil dari `src/data/kosData.js`.
3. **Jaga isolasi CSS**: Gunakan prefix class sesuai nama komponen (misalnya `.facilities-*`, `.gallery-*`, `.rules-*`) agar tidak bertabrakan dengan komponen lain.
4. **Pertahankan ID navigasi**:
   - `#beranda` (`Hero`)
   - `#tentang` (`About`)
   - `#kamar` (`Room`)
   - `#fasilitas` (`Facilities`)
   - `#galeri` (`Gallery`)
   - `#tata-tertib` (`Rules`)
   - `#lokasi` (`Location`)
   - `#kontak` (`Contact`)
5. **Buka Pull Request (PR)** ke `main` setelah selesai dan pastikan `npm run lint` serta `npm run build` berjalan tanpa error sebelum direview dan di-merge oleh Wening.

## Deployment ke GitHub & Vercel

### 1. Push ke GitHub

```bash
git add .
git commit -m "feat: inisialisasi dan integrasi landing page Bryna Kos"
git branch -M main
git remote add origin <URL_REPOSITORY_GITHUB_ANDA>
git push -u origin main
```

### 2. Deploy ke Vercel

1. Masuk ke [vercel.com](https://vercel.com) menggunakan akun GitHub.
2. Klik **Add New... → Project** lalu pilih repository GitHub proyek ini.
3. Konfigurasi build (otomatis terbaca dari `vercel.json` & `vite.config.js`):
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Klik **Deploy**. Setiap perubahan yang di-merge ke branch `main` akan otomatis ter-deploy ulang oleh Vercel.

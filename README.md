# NusaFood
## Informasi Mahasiswa

- **Nama** : Muhammad Kevin
- **NIM** : 2410501040
- **Kelas** : B

## Deskripsi Aplikasi

NusaFood adalah web berbasis React.js (Frontend) dan ExpressJS (Backend) untuk menampilkan resep masakan nusantara. Web ini memungkinkan pengguna untuk melihat, menambah, dan menghapus resep masakan nusantara.

## Fitur yang Diimplementasikan

- **Tampilan Daftar Resep dengan Pagination**: Menggunakan custom hook `useRecipeFilter` (React) untuk *fetch* data resep dari API Endpoint `GET /resepUMKM`. Implementasi pagination di backend mereturn metadata pagination (`totalPages`), lalu frontend menggunakan komponen `Pagination.jsx` dengan state management.

- **Filter Pencarian**: Menggunakan komponen `FilterBar.jsx` dengan *dropdown* untuk Kategori dan Tingkat Kesulitan. State tersimpan di objek `filters` yang diatur oleh custom hook `useRecipeFilter`, lalu *fetch* ulang secara asinkron (Axios) ke server setiap terjadi perubahan filter.

- **Form Tambah Resep**: Menggunakan komponen `RecipeModal.jsx` sebagai *popup* untuk *input* resep baru. Implementasi *dynamic form fields* (memungkinkan pengguna menambah lebih dari 1 bahan & langkah) menggunakan state pada fungsi `addBahan()`, `removeBahan()`, `addLangkah()`, dan `removeLangkah()`.

- **Form Validation & Confirmation**: Frontend melakukan validasi dengan `isFormValid()` untuk memastikan *field* tidak kosong serta minimal 1 bahan & 1 langkah terisi. Terdapat `showConfirm` sebelum request dikirim via `axios.post`. Backend menambahkan validasi dengan middleware `validasiResep.js` yang mereturn HTTP 400 jika array `bahan` atau `langkah` kosong.

- **RESTful API Backend & Modular Routing**: Dibangun dengan Node.js/ExpressJS. Menggunakan pemisahan struktur *directory* pada `routes` (`resepRoutes.js`), `controllers` (`resepController.js`), dan `middlewares` (`validasiResep.js`). Mendukung endpoint untuk `GET`, `POST`, `PUT`, dan `DELETE`.

- **Database Auto-Creation**: Implementasi fungsi `createDatabaseIfNotExists` di `database.js` membuat *database* `resep_makanan_nusantara` apabila belum tersedia di instance MySQL lokal.

- **Responsive Grid & Toast UX**: Tampilan yang dioptimalkan untuk seluler diatur melalui CSS Grid layout pada `RecipeList.css`. Pengalaman pengguna diperkaya dengan *custom Toast Notification* (`showToast` di `App.jsx`) untuk memberikan *feedback success/error message* dengan animasi `slideIn`.

## Cara Menjalankan

Aplikasi ini terdiri dari dua bagian (Frontend dan Backend) yang harus dijalankan bersamaan. Pastikan MySQL lokal Anda (misal: XAMPP) sudah menyala sebelum menjalankan Backend.

### 1. Konfigurasi env

**Backend (`backend/.env`)**
Buat file `.env` di dalam folder `backend/` dan isi dengan konfigurasi koneksi MySQL berikut:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=resep_makanan_nusantara
DB_PORT=3306
NODE_ENV=development
```
*(Sesuaikan `DB_PASSWORD` jika MySQL Anda menggunakan password. Database akan terbuat otomatis jika belum ada).*

**Frontend (`frontend/.env`)**
Buat file `.env` di dalam folder `frontend/` dan isi dengan URL API backend:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 2. Menjalankan Backend Server

Buka terminal baru, navigasi ke direktori backend, lalu jalankan perintah:
```bash
cd backend
npm install
npm start
```
*(Terminal akan menampilkan indikator "MySQL Connected" dan "Database synced").*

### 3. Menjalankan Frontend Web

Buka tab terminal baru lainnya, navigasi ke direktori frontend, lalu jalankan:
```bash
cd frontend
npm install
npm start
```
Web akan otomatis terbuka di browser `http://localhost:3000`.

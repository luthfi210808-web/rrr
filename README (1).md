# Portofolio Raihan Fatahillah C

Website portofolio statis dengan HTML5, CSS3, dan Vanilla JavaScript. Tanpa framework dan tanpa backend.

## Struktur folder

```
portfolio/
├── index.html
├── vercel.json
├── css/style.css
├── js/script.js
├── assets/
│   ├── images/   (taruh profile.jpg di sini)
│   └── icons/
└── README.md
```

## Menjalankan di VS Code

1. Buka folder `portfolio` di VS Code.
2. Pasang ekstensi **Live Server** (Ritwick Dey).
3. Klik kanan `index.html`, pilih **Open with Live Server**.
4. Buka alamat yang muncul (biasanya `http://127.0.0.1:5500`).

Koneksi internet diperlukan untuk memuat Google Fonts dan ikon Lucide.

## Mengganti data

| Yang diganti | Lokasi |
|---|---|
| Foto profil | simpan sebagai `assets/images/profile.jpg` (rasio 4:5, di bawah 200 KB) |
| CV | simpan sebagai `assets/cv.pdf` |
| Email dan GitHub | cari `email@contoh.com` dan `github.com/username` di `index.html` |
| Skill non-teknis | bagian `#skills` (isinya data contoh, sesuaikan) |
| Proyek | salin blok `<article class="project">` di bagian `#projects` |
| Periode PKL dan pendidikan | bagian `#experience` |
| Warna | variabel di `:root` pada `css/style.css` |

Hanya isi pengalaman, prestasi, dan sertifikat yang benar-benar dimiliki.

## Form kontak

Form hanya memvalidasi input di browser. Untuk mengirim pesan sungguhan, hubungkan atribut `action` form ke layanan seperti Formspree atau Web3Forms, atau buat backend sendiri.

## Deploy ke Vercel

1. Buat repository baru di GitHub, lalu unggah isi folder `portfolio`:
   ```bash
   git init
   git add .
   git commit -m "Portofolio pertama"
   git branch -M main
   git remote add origin https://github.com/USERNAME/portfolio.git
   git push -u origin main
   ```
2. Buka [vercel.com](https://vercel.com) dan masuk dengan akun GitHub.
3. Klik **Add New > Project**, lalu pilih repository `portfolio`.
4. Biarkan **Framework Preset** pada *Other*, kosongkan Build Command dan Output Directory.
5. Klik **Deploy**. Setiap `git push` berikutnya akan memperbarui website otomatis.

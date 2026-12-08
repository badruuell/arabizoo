# Arabian Safari — مغامرة في حديقة الحيوان

Website pembelajaran mufradat Bahasa Arab bertema petualangan taman safari. Dibuat menggunakan HTML, CSS, dan JavaScript murni tanpa framework atau proses build.

## Isi pembelajaran

Terdapat **150 kartu mufradat** yang dibagi ke dalam 8 zona:

| Zona | Jumlah kartu |
|---|---:|
| Safari Predator | 18 |
| Safari Mamalia | 25 |
| Safari Hewan Menggemaskan | 17 |
| Safari Burung | 20 |
| Safari Reptil | 15 |
| Safari Dunia Air | 20 |
| Safari Serangga | 20 |
| Safari Malam | 15 |

Setiap kartu memuat ilustrasi emoji, tulisan Arab, transliterasi, arti bahasa Indonesia, serta contoh makanan hewan dalam bahasa Indonesia dan Arab. Beberapa hewan muncul di lebih dari satu zona jika relevan dengan tema zona tersebut.

## Fitur

- Reservasi pengunjung: nama, kelas, dan kendaraan.
- Tiket digital dengan kode unik.
- 8 zona pembelajaran dengan jumlah kartu kosakata yang ditampilkan otomatis.
- 150 kartu mufradat hewan, termasuk kategori predator/hewan buas.
- Tulisan Arab berharakat, transliterasi, dan arti bahasa Indonesia.
- Pengucapan Arab melalui Speech Synthesis browser jika suara Arab tersedia di perangkat.
- Efek suara interaktif sederhana berbasis Web Audio (bukan rekaman asli hewan).
- Kuis campuran, tebak makanan, kuis fasilitas, dan kuis per zona.
- Kuis per zona diperluas hingga 10 pertanyaan.
- Penilaian otomatis, hasil, predikat, dan cetak hasil.
- Layout responsif untuk desktop dan ponsel.
- Identitas pengunjung dan progres tersimpan lokal di browser.

## Menjalankan di komputer

Buka `index.html` dengan browser modern. Untuk pengalaman terbaik, gunakan VS Code + ekstensi Live Server.

## Deploy ke Vercel

1. Upload seluruh isi folder ini ke repository GitHub.
2. Pastikan `index.html` berada di root repository.
3. Import repository di Vercel.
4. Framework Preset: **Other**.
5. Build Command: kosongkan.
6. Output Directory: `.` (root).
7. Deploy.

File `vercel.json` sudah disertakan.

## Catatan audio dan penyimpanan

- Tombol suara memakai fitur text-to-speech browser; hasilnya bergantung pada ketersediaan voice Arab di perangkat.
- Tombol efek suara menggunakan nada sintetis sederhana, bukan rekaman asli hewan.
- Data reservasi dan progres disimpan di `localStorage` browser masing-masing. Belum ada akun online, sinkronisasi lintas perangkat, atau database server.

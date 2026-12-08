# Arabian Safari — مغامرة في حديقة الحيوان

Website pembelajaran mufrodat Bahasa Arab bertema petualangan taman safari. Dibuat menggunakan HTML, CSS, dan JavaScript murni (tanpa framework, database, atau proses build).

## Fitur
- Reservasi pengunjung: nama, kelas, dan kendaraan.
- Tiket digital dengan kode unik.
- 9 zona pembelajaran: predator, mamalia, hewan lucu, burung, reptil, hewan air, serangga, hewan malam, serta pemanjat & melata.
- Kartu mufrodat dengan tulisan Arab berharakat, transliterasi, arti, dan makanan hewan.
- Pengucapan Arab melalui Speech Synthesis browser (jika suara Arab tersedia di perangkat).
- Efek suara sederhana berbasis Web Audio untuk interaksi hewan.
- Kuis campuran, makanan hewan, kuis fasilitas, dan kuis per zona.
- Penilaian otomatis, hasil, predikat, dan cetak hasil.
- Layout responsif untuk desktop dan ponsel.
- Identitas pengunjung disimpan lokal di browser.

## Menjalankan di komputer
Cukup buka `index.html` dengan browser modern. Untuk pengalaman terbaik, gunakan VS Code + ekstensi Live Server.

## Upload ke GitHub
1. Ekstrak ZIP ini.
2. Buat repository baru di GitHub.
3. Upload semua isi folder (pastikan `index.html` ada di root repository).
4. Commit perubahan.

## Deploy ke Vercel
1. Masuk ke https://vercel.com/ lalu pilih **Add New → Project**.
2. Import repository GitHub.
3. Framework Preset: **Other**.
4. Build Command: kosongkan.
5. Output Directory: `.` (root).
6. Klik Deploy.

File `vercel.json` sudah disertakan.

## Catatan audio
- Tombol 🔊 memakai fitur text-to-speech browser untuk pengucapan bahasa Arab. Hasil suara bergantung pada ketersediaan voice Arab di perangkat.
- Tombol 🐾 memainkan efek nada sederhana yang dibuat secara lokal melalui Web Audio; ini bukan rekaman suara asli hewan.
- Tombol Tes Suara memainkan nada singkat untuk memeriksa audio perangkat.

## Penyimpanan dan privasi
Data reservasi disimpan di `localStorage` browser masing-masing. Belum ada akun online, sinkronisasi lintas perangkat, atau dashboard guru/server database.

## Pembaruan koleksi satwa
Koleksi diperluas dengan satwa yang diminta: singa Afrika/putih, harimau Sumatra/Benggala/putih, macan tutul Jawa, macan dahan, puma, beruang madu, buaya muara, senyulong, sanca, kobra, satwa endemik Indonesia, burung, satwa air, primata, komodo, dan lainnya.

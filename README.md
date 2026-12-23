# TechCareer Finder

Website tes peminatan dan rekomendasi karier Teknologi Informasi. Aplikasi berjalan sepenuhnya di browser tanpa akun, backend, database, atau API berbayar.

## Menjalankan

1. Buka folder `Website Peminatan`.
2. Buka `index.html` menggunakan browser modern.
3. Jawab 40 pertanyaan minat (5 untuk setiap dimensi) dan 6 skenario gaya kerja.
4. Jika jawaban valid pada suatu dimensi kurang dari 3, jawab pertanyaan klarifikasi tambahan yang muncul sebelum melihat hasil.

Pertanyaan klarifikasi adaptif tidak termasuk jumlah tes inti 46. Font DM Sans dan Space Grotesk dimuat dari Google Fonts; aplikasi tetap dapat dipakai dengan font pengganti jika offline.

## Isi project

- `index.html` — struktur halaman dan elemen antarmuka.
- `assets/styles.css` — tampilan responsif, scrollbar, animasi ringan, dan gaya cetak.
- `assets/app.js` — pertanyaan, katalog profesi, penyimpanan, penilaian, dan rekomendasi.
- `tests/scoring.test.js` — uji otomatis aturan data dan perhitungan skor menggunakan Node.js bawaan.

Jalankan pemeriksaan otomatis dengan `node --test tests/scoring.test.js`.

## Cara penilaian

Jawaban minat bernilai 1–5. Jawaban **Belum pernah mencoba / Belum tahu** disimpan sebagai jawaban yang sudah dijawab, tetapi tidak masuk rata-rata. Skor tiap dimensi dihitung dari jawaban valid yang tersedia. Jika jawaban validnya kurang dari tiga, tes menambahkan klarifikasi yang relevan; jika datanya tetap kurang, hasil memberi peringatan.

Skor minat profesi memakai bobot dimensi yang relevan dan hanya menghitung dimensi dengan data valid. Kekurangan jawaban tidak dihitung sebagai skor minat nol. Jika belum ada dimensi yang bisa dihitung, komponen minat menggunakan nilai tengah netral 50 dan UI menandai data yang belum cukup. Skor profesi tetap menggabungkan minat 88% dan preferensi gaya kerja 12%. Hasil diurutkan otomatis dan dua profesi tertinggi ditampilkan. Katalog berisi seluruh 48 profesi.

## Audit pemetaan profesi

Setiap profesi memiliki delapan bobot dalam urutan dimensi yang ditampilkan di tes. Pemeriksaan kode memastikan bobot numerik, tidak negatif, dan jumlahnya positif. Tiga pemetaan disesuaikan karena aktivitas inti profesinya lebih cocok dengan proporsi berikut:

- **A13 Data Analyst / Business Intelligence Analyst:** bobot dimensi Analisis Bisnis, Produk & Project Management diturunkan dari 4 ke 2. Peran ini terutama mengolah dan menjelaskan data (dimensi Data tetap 5); koordinasi keputusan mendukung pekerjaannya, tetapi bukan aktivitas inti product/project management.
- **B02 Penetration Tester / Ethical Hacker:** bobot Networking, Cloud, IoT & Robotics dinaikkan dari 1 ke 3 dan Software Development diturunkan dari 2 ke 1. Pengujian izin, layanan, dan permukaan serangan jaringan menjadi bagian penting; peran ini tidak terutama membangun perangkat lunak.
- **B09 Cybersecurity Governance, Risk & Compliance Analyst:** bobot Cybersecurity dinaikkan dari 4 ke 5 dan Analisis Bisnis, Produk & Project Management diturunkan dari 5 ke 4. Kontrol dan risiko keamanan adalah fokus utama, sementara koordinasi kebijakan dan pemangku kepentingan tetap relevan.

Bobot profesi lainnya dipertahankan setelah peninjauan aktivitas yang dicantumkan untuk tiap peran. Pemeriksaan ini merupakan audit konsistensi kode, bukan validasi psikometrik atau ilmiah.

## Penyimpanan progres

Progres baru disimpan dengan ID pertanyaan stabil pada `localStorage` versi 2. Jawaban dari format versi 1 dipindahkan berdasarkan urutan ID lama: 40 jawaban minat dan empat skenario gaya kerja tetap pada pertanyaan semula, sementara dua skenario baru mulai sebagai belum dijawab. Tombol **Ulangi Tes** menghapus kedua format penyimpanan.

Hasil adalah panduan eksplorasi, bukan keputusan mutlak tentang masa depan.

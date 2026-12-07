# Panduan Fitur — Kejuaraan Renang Pelajar Pro (v2.0.0)

> Cara memakai fitur aplikasi (panitia, pendaftar, publik). Untuk pemasangan, lihat **PANDUAN_INSTALASI.md**. Semua fitur sama dengan v1.6.7; menu baru di v2.0.0: **Sistem & Migrasi** (Super Admin).

## 1. Pasang
Lihat **PANDUAN_INSTALASI.md**. Ringkasnya:
- Backend (`backend/*.gs`) dipasang di Apps Script dan di-deploy sebagai Web App.
- Frontend (`frontend/`) di-push ke GitHub Pages.
- `js/config.js` diisi URL `/exec`.

## 2. Jenis akun
- **Sekolah, Klub, Pribadi (Mandiri)**: daftar akun sekali. Berkas (surat mandat/SK, foto, akte, surat sekolah atlet) diunggah satu kali dan tersimpan di akun.
- Pendaftaran berikutnya: klik nama atlet, pilih nomor lomba, unggah satu bukti bayar. Tanpa unggah ulang berkas.
- Akun Mandiri hanya boleh mendaftarkan satu atlet, yaitu dirinya sendiri (nama sama dengan nama akun).
- Tidak ada kuota atlet per nomor maupun per akun sekolah/klub. Batas yang tersisa: maksimal nomor per atlet (`max_individu`, bawaan 3, bisa diubah di Pengaturan Web).

## 3. Data atlet
Biodata atlet mencakup **Wilayah Sekolah (Kab/Kota)**, tampil di start list dan buku hasil sebagai "Asal Wilayah".

## 4. Super Admin
- **Akun & Berkas**: data pendaftar dipisah Mandiri, Klub, Sekolah. Tiap akun menampilkan biodata dan berkasnya.
- **Jadwal Acara**: jam tiap nomor dihitung otomatis dari jumlah peserta, jumlah seri (heat), menit per seri menurut jarak, dan jeda. Urutan acara otomatis. Hari, urutan, dan jam bisa diatur manual per nomor yang pendaftarannya dibuka. Reset mengembalikan ke otomatis. **Jeda istirahat**: klik “+ Istirahat” pada nomor yang diikuti istirahat (mis. Ishoma 45 menit); jam nomor berikutnya di hari itu bergeser otomatis, dan istirahat tampil di Jadwal web serta Buku Acara.
- **Dokumen & Logo**: unggah logo, centang tempatnya: Acara (buku acara), Hasil (buku hasil), Web (tampilan web). Urutan bisa diatur. Kop, tanda tangan, dan sampul diatur di sini.
- **Pengaturan Web**: tautan sosial media, batas daftar, minimal peserta, dan lainnya.
- **Tahapan Event**: PENDAFTARAN > VERIFIKASI > STARTLIST > BUKU_ACARA > PELAKSANAAN > SELESAI.
- **Impor Hasil Lama**, **Laporan & Excel**, **Pengguna**, **Log Audit**, **Tutup Event & Arsip**.

## 5. Buku acara dan buku hasil
Mengikuti contoh Meet Program dan Official Results.
- Kepala: label, judul, subjudul, waktu dan tempat, deretan logo.
- Tiap nomor: pil "EVENT n", judul bergaris bawah, perkiraan waktu.
- Buku acara: LANE, NAMA, KLS, ASAL KLUB/SEKOLAH, ASAL WILAYAH, ENTRY, per HEAT.
- Buku hasil: RANK, NAMA, KLS, ASAL, WILAYAH, WAKTU, KET. Tiga besar disorot. Ada pengesahan Referee (Wasit) dengan tanda tangan.

## 6. Operator dan wasit
- Operator mengisi hasil saat tahap PELAKSANAAN. Draf tersimpan otomatis.
- Wasit mengesahkan per nomor dengan tanda tangan di layar (tablet/ponsel). Tanda tangan kosong ditolak.

## 7. Sosial media di web
Instagram: kejuaraanrenangpelajarbulanan, krp_jabodetabek. YouTube: @renangbulananjakarta, @krpbdkijakarta8319. Dapat diubah di Pengaturan Web.

## 8. Kecepatan (v1.2.1)
Bagian ini sudah diperbarui untuk arsitektur Pro. Lihat **PANDUAN_INSTALASI.md → F. Performa & kuota**.

## 10. Baru di v1.3
- **Ubah nomor lomba peserta**: Super Admin > Akun & Berkas > Detail > tombol "Ubah nomor" di tiap nomor atlet. Gender harus cocok. Beda kelompok hanya bila dicentang "Izinkan beda kelompok". Nomor yang sudah punya hasil lomba tidak bisa dipindah (tarik hasilnya dulu). Jika start list sudah disusun, atlet dikeluarkan dari nomor lama, lalu jalankan ulang Susun Start List. Ada juga tombol hapus nomor.
- **Kata sandi akun**: tombol kunci di Akun & Berkas (pendaftar) dan tombol "Sandi" di Pengguna (panitia). Isi sandi sendiri atau kosongkan agar dibuat otomatis. Sandi lama tidak bisa dilihat karena disimpan terenkripsi (hash), jadi Super Admin menetapkan sandi baru lalu memberikannya ke pemilik akun.
- **Hapus akun**: satu per satu (ikon tempat sampah) atau banyak sekaligus (centang, lalu "Hapus terpilih"), dengan konfirmasi mengetik HAPUS. Atlet, nomor, dan berkasnya ikut terhapus. Atlet yang sudah punya hasil resmi disimpan sebagai arsip agar buku hasil, klasemen, dan rekor tetap utuh. Ada juga tombol nonaktifkan akun tanpa menghapus.
- **Buku Acara & Buku Hasil**: tata letak mengikuti contoh MEET PROGRAM / OFFICIAL RESULTS, tanpa tulisan "DISAHKAN OLEH REFEREE (WASIT)". Tanda tangan wasit tetap tampil di bawah tiap nomor.
- **Unduh buku lengkap**: setiap kali Super Admin membuat Buku Acara atau Buku Hasil (Dokumen & Logo atau Tahapan Event), versi terbaru langsung tersedia di Beranda, Jadwal & Start List, dan Beranda Akun peserta.
- **Arsip**: saat Tutup Event & Arsip tahap 3, buku acara dan buku hasil musim itu dipastikan terbit (dibuat otomatis bila belum ada). Halaman Arsip per musim tetap menyediakan unduhan PDF setelah musim baru dimulai.

## 11. Baru di v1.3.1
- **Estimasi waktu di Buku Acara**: di kanan tiap event tertulis "ESTIMASI 08:00 – 08:06 WIB", dan di baris tiap heat tertulis "± 08:03". Hitungannya dari menu Jadwal Acara (jam mulai, menit per seri, jeda, atau jam manual).
- **Ganti sandi akun**: Super Admin > Akun & Berkas > tombol **Sandi** di tiap baris, atau tombol **Ganti kata sandi** di dalam Detail. Untuk panitia: Pengguna > **Sandi**. Halaman masuk sekarang punya tautan **Lupa kata sandi?** yang mengarahkan peserta menghubungi panitia lewat WhatsApp/email (isi Kontak di Pengaturan Web).
- **Tahan ramai**: cache halaman publik melayani salinan terakhir saat data berubah (hanya satu eksekusi yang membaca Sheets). Script Properties juga dicache. Hasil Live diperbarui sesuai **Jeda pembaruan Hasil Live** (Pengaturan Web, bawaan 30 detik) dengan jeda acak, berhenti saat tab tidak dilihat, dan melambat saat server penuh. Permintaan yang ditolak karena server penuh dicoba ulang otomatis. Tombol Unduh PDF buku memakai tautan langsung Google Drive.

## 12. Kapasitas pengunjung (perkiraan)
Bagian ini sudah diperbarui untuk arsitektur Pro. Lihat **PANDUAN_INSTALASI.md → F. Performa & kuota**.

## 13. Modul Kurasi Puspresnas (v1.4)
Menu **Kurasi Puspresnas** (Super Admin) menyusun berkas pengajuan kurasi ajang talenta ke Pusat Prestasi Nasional. Acuannya: Pedoman Pengelolaan Ajang Talenta Peserta Didik (Puspresnas 2023), daftar 13 dokumen penyelenggara di FAQ Kurasi Prestasi, dan tiga prasyarat Instrumen 1A (juknis, struktur kepanitiaan, kualifikasi juri).

**Terisi otomatis dari aplikasi:** peserta terverifikasi, sebaran kab/kota dan provinsi, kelompok dan jenis kelamin, sekolah, nomor lomba, rasio juara : peserta, daftar juara, klasemen, rekor, persyaratan, biaya, dan jadwal.

**Yang Anda lengkapi (tersimpan otomatis per musim):**
- *Penyelenggara & Ajang*: nama lembaga, legalitas (akta, SK Kemenkumham), alamat, penanda tangan, nomor surat/SK, unggah tanda tangan dan cap, tingkat yang diajukan, tanggal, edisi, frekuensi, dan riwayat penyelenggaraan (bisa diisi dari arsip).
- *Panitia*: Panitia Pengarah (SC) dan Panitia Penyelenggara (OC). Tombol "Tambahkan susunan baku" mengisi jabatan standar, dan uraian tugas jabatan baku terisi otomatis.
- *Juri*: nama, peran, lisensi, nomor lisensi, instansi, asal wilayah, dan rekam jejak.
- *Pendukung*: sumber dana dan pernyataan nirlaba, penghargaan, mitra, tautan publikasi juara, liputan media, album foto (dari menu Dokumentasi), format nomor sertifikat, dan catatan monev.

**Tab Kesiapan** menunjukkan status ke-13 komponen, skor kesiapan, prasyarat Instrumen 1A, tingkat yang terpenuhi data peserta, serta ringkasan aturan kurasi (alur, aspek nilai, predikat bintang, helpdesk).

**Berkas yang diunduh (PDF, juga dalam satu paket ZIP):**
00 Daftar Periksa Kesiapan (internal) · 01 Surat Permohonan Kurasi · 02 Petunjuk Teknis Penyelenggaraan · 03 SK Panitia + uraian tugas · 04 SK Juri + kualifikasi + pakta integritas per juri · 05 Laporan Kepesertaan & Peta Sebaran · 06 SK Penetapan Pemenang + daftar juara + klasemen · 07 Laporan Pelaksanaan (sarpras & foto, pembiayaan, penghargaan, publikasi, liputan media, mitra, keberlanjutan, monev) · 08 Rekap Sertifikat Juara. Tersedia juga data Excel (peserta, pemenang, sebaran, juri) dan **piagam juara bernomor** per 25 lembar.

**Catatan penting:**
- Kurasi diajukan **setelah ajang selesai**, lewat aplikasi Kurasi Prestasi (kurasi-prestasi.kemendikdasmen.go.id) oleh operator pengusul. Modul ini menyiapkan berkas; formulir Instrumen 1A tetap diisi dan diunggah di aplikasi resmi.
- Berkas adalah draf profesional berbasis pedoman. Periksa isi, nomor, dan nama sebelum diunggah. Format resmi Puspresnas dapat berubah.
- Pakta integritas memerlukan meterai dan tanda tangan basah juri. Tanpa gambar tanda tangan pimpinan, cetak lalu tanda tangani dan pindai surat/SK.
- Aplikasi belum mencatat **kecamatan** peserta, sehingga syarat tingkat kabupaten/kota (≥4 kecamatan) tidak dapat dihitung otomatis. Tingkat provinsi (≥4 kab/kota) dan nasional (≥4 provinsi) dihitung otomatis.
- Data kurasi tidak tampil di portal publik.

## 15. Panduan operasional event (v1.5)
Menu **Panduan Event** (Super Admin) menampilkan langkah-langkah berikut. Status tiap langkah (Selesai / Berjalan / Belum) dihitung langsung dari data, lengkap dengan tombol ke menu terkait. Ada dua jalur: **pendaftaran online lewat web** dan **data pendaftar sudah ada (input manual)**.

**A. Persiapan**
1. *Atur identitas event* (Pengaturan Web): nama event, subjudul, tanggal, lokasi, nama musim (berbeda tiap event), kontak, rekening.
2. *Logo, kop & petugas* (Dokumen & Logo, Pengguna): unggah logo, buat akun Admin Input Data dan Wasit.
3. *Nomor lomba & kelompok* (Nomor Lomba): jarak, gaya, putra/putri, kelompok, biaya. Nonaktifkan yang tidak dipakai.
4. *Susunan acara & estimasi jam* (Jadwal Acara): jam mulai, menit per seri, jeda. Urutan/hari/jam bisa diatur manual per nomor.

**B. Pendaftaran — jalur online**
5. Buka pendaftaran dan bagikan tautan. 6. Verifikasi berkas & pembayaran. 7. Tutup pendaftaran (Tahapan Event → Verifikasi).

**B. Pendaftaran — jalur manual (data pendaftar sudah ada)**
5. *Pendaftaran Manual*: unduh templat, salin data lama, unggah, periksa, simpan. Satu atlet boleh satu baris per nomor, atau beberapa nomor dipisah titik koma (`105;107`, entry `00:42.15;NT`). Nomor bisa berupa nomor acara atau nama (`50m Gaya Bebas`). Bila nomornya belum ada, centang "buat nomor otomatis". Entri langsung **terverifikasi & lunas**. Sekolah/klub baru otomatis menjadi akun tanpa sandi (login `MNL00001` dst.); beri sandi di Akun & Berkas bila sekolah ingin masuk. Atlet dan entri yang sama tidak digandakan, jadi impor ulang aman. Peserta susulan bisa ditambah satu per satu di halaman yang sama.
6. Tutup pendaftaran online (Tahapan Event → Verifikasi) agar tidak ada pendaftar ganda.

**C. Menjelang hari H**
8. *Start list*: Tahapan Event → Start List. Seri & lintasan disusun otomatis dari entry time (NT di seri awal).
9. *Buku Acara*: Tahapan Event → Buku Acara. PDF lengkap dengan estimasi jam langsung terbit di web.
10. *Petugas*: uji akun operator & wasit di tablet. Atur jeda Hasil Live 30–60 detik.

**D. Hari H**
11. Tahapan Event → Pelaksanaan. Operator mengisi hasil (draf otomatis), lalu kirim ke wasit. Hasil tampil di Hasil Live.
12. Wasit mengesahkan dengan tanda tangan di layar. Rekor baru tercatat otomatis beserta nama event.

**E. Setelah lomba**
13. Buku Hasil, SK Pemenang, dan sertifikat (Dokumen & Logo).
14. Laporan & Excel serta Kurasi Puspresnas (opsional).
15. Tutup Event & Arsip (4 tahap). Musim baru memakai akun, atlet, dan rekor yang sama.

## 16. Data event lama & rekor (v1.5)
- **Impor Hasil Lama** kini menerima satu berkas Excel berisi **banyak event** sekaligus (kolom `musim`, `event`, `tanggal`, `lokasi`), memeriksa ribuan baris (per 500), menyimpan kelas atlet, nomor acara, dan **peringkat resmi** dari dokumen sumber. Impor ulang mengganti data lama (tidak menggandakan). Ada opsi langsung finalkan & hitung rekor berurutan menurut tanggal.
- **Rekor** mencatat **event tempat rekor dicetak** (nama event, tanggal, lokasi) dan rekor sebelumnya yang dipecahkan. Ini berlaku untuk rekor dari pengesahan wasit maupun dari impor. Halaman Rekor punya filter kelompok, putra/putri, dan pencarian.
- **Kelompok gabungan** event lain (mis. SMP Kelas 7-9) tetap satu daftar hasil di arsip. Untuk rekor, atlet dipisah sesuai kelompok aplikasi berdasarkan kelasnya.
- **Arsip publik** menampilkan nama event, tanggal, lokasi, klasemen, dan seluruh hasil per nomor (urut nomor acara), dengan pencarian nama atlet/sekolah.
- **Data tiga event Jabodetabek 2026** tersedia di berkas `Data_Arsip_KRP_Jabodetabek_2026.xlsx` (3.248 hasil):
  - 23 Mei 2026: 47 nomor, 954 hasil.
  - 8 Agustus 2026: 30 nomor, 1.002 hasil.
  - Series 2, 22 Agustus 2026: 52 nomor, 1.292 hasil.

  Cara memuat: Impor Hasil Lama → Unggah Excel → Periksa → biarkan kedua kotak tercentang → Simpan. Hasilnya **58 rekor** dengan nama event masing-masing.
- Catatan data sumber: Event 21 Series 2 tidak memiliki peringkat 4 di dokumen aslinya (dipertahankan). Satu waktu salah ketik (peringkat 17, Event 26 Series 2, "00;46.31") ditandai "Periksa" dan tidak dipakai untuk rekor. Dokumen 23 Mei tidak mencantumkan kelas, jadi kelompok dipetakan dari huruf A–E (A = SD 1-2 … E = SMP 8-9, terbukti dari atlet yang sama di event Agustus).
- Setelah memperbarui berkas, **jalankan `setupAppEnvironment()` sekali** agar judul kolom baru (kelas, peringkat resmi, event rekor) tertulis di Sheets. Aplikasi juga menambahkannya otomatis saat impor pertama.

## 17. Event & Nomor Pertandingan (v1.6)
Menu Super Admin **Event & Nomor Lomba** punya tiga tab.

**Tab Event**
- Daftar event: nama, tanggal, status (Draf, Akan datang, Berlangsung, Selesai), kuota (terisi / kuota), dan status pendaftaran. Klik label pendaftaran (Dibuka/Ditutup) untuk membuka atau menutup cepat.
- **Tambah event / Ubah**: 7 bagian.
  1. Identitas: nama, kode musim, tingkat (Kab/Kota, Provinsi, Nasional, Internasional), wilayah, penyelenggara.
  2. Waktu & tempat: tanggal, kolam, alamat, kab/kota, tautan peta.
  3. Teknis: kolam 25 m atau 50 m, jumlah lintasan, minimal peserta per nomor, sistem lomba, aturan start, peraturan, waktu NT.
  4. Pendaftaran: waktu buka & tutup (WIB), kuota atlet, nomor per atlet (minimal–maksimal; sama = wajib), jenis akun yang boleh mendaftar, biaya paket per atlet atau per nomor, tanggal buku acara, technical meeting.
  5. Kelompok peserta: centang kelompok dan beri huruf (A–F). Bisa menambah kelompok gabungan (mis. SMP 7–9). Label di web & buku acara: "Kelompok A (SD Kelas 1-2)", "Kelompok A", atau "SD Kelas 1-2".
  6. Pembayaran & kontak: rekening (hanya tampil di akun peserta), konfirmasi pembayaran, kontak panitia, grup WhatsApp, tautan pendaftaran lain.
  7. Ketentuan: persyaratan, ketentuan lomba, biaya, penghargaan, perenang terbaik, protes, kesehatan, lain-lain. Tampil di halaman publik **Info Lomba**.
- Event baru bisa **menyalin** pengaturan dan susunan nomor dari event lain (seri berikutnya).
- **Aktifkan**: satu event aktif di web. Beranda, Info Lomba, jadwal, dan akun peserta beralih ke event itu. Data event lain tetap tersimpan dan bisa diaktifkan lagi.
- Hapus event: hanya event yang tidak aktif. Pendaftaran terkait tidak ikut terhapus. Gunakan status "Selesai" untuk mengarsipkan.

**Tab Nomor pertandingan**
- Pilih event, saring per kelompok, gender, status (Dibuka, Ditutup, Dibatalkan, Peserta < minimal, Kuota penuh).
- **Generator nomor**: centang gaya × jarak per kelompok; tiap centang = nomor putra & putri. Urutan nomor acara "per gaya lalu kelompok" (gaya penomoran KRP) atau "per kelompok".
- **Dibuka** = peserta bisa memilih nomor ini di akunnya. **Ditutup** = tetap dipertandingkan tanpa pendaftar baru. **Dibatalkan** = tidak dipertandingkan (pindahkan pesertanya lewat Akun & Berkas).
- Aksi massal: buka, tutup, batalkan, pulihkan, pindah hari, kuota, hapus. **Rapikan nomor** menomori ulang tanpa celah (sebelum Buku Acara terbit).

**Tab Akun demo**
- Membuat 3 akun uji coba dengan satu kata sandi: Sekolah (`99990001`, 4 atlet SMP 7–9), Klub (`DEMO-KLUB`, 8 atlet kelas 1–6 & 10–11), Mandiri (`demo.mandiri@krp.test`, 1 atlet kelas 4). Masuk lewat tab "Sekolah / Klub / Pribadi".
- Entri akun demo tidak pernah masuk start list, tetapi ikut terhitung kuota. **Hapus akun demo sebelum pendaftaran ditutup.**

**Di akun peserta**
- Beranda akun menampilkan **Nomor lomba dibuka untuk atlet Anda**, per kelompok & gender atlet, beserta aturan (mis. wajib 3 nomor, paket Rp 300.000, batas waktu).
- Saat mendaftar, hanya nomor kelompok & gender atlet yang muncul; nomor ditutup/penuh terlihat tetapi tidak bisa dipilih. Jumlah minimal–maksimal nomor dan kuota dicek di layar dan di server.
- Mode paket: total biaya per atlet = harga paket.

**Halaman publik Info Lomba** (menu atas dan tombol di beranda): fakta event, nomor per kelompok (Putra/Putri, status, sisa kuota), ketentuan lengkap, kontak & grup WhatsApp. Rekening tidak ditampilkan di sini.

**Pengaturan Web** kini hanya untuk tampilan beranda, media sosial, logo, jeda hasil live, dan poin klasemen. Identitas event, pendaftaran, rekening, dan kontak diatur di Event & Nomor Lomba.

**Tutup Event & Arsip** tahap 4 bisa langsung mengaktifkan event berikutnya dari daftar event.

## 18. Event 27–28 November 2026 (pedoman KRP Short Course Series II)
1. Buka **Event & Nomor Lomba** → klik **Pasang event ini** pada kotak pedoman (centang "Langsung aktifkan").
2. Isi yang terpasang: Jumat–Sabtu 27–28 Nov 2026, Kolam Renang Gelanggang Remaja Jakarta Selatan (Jl. Bulungan No. 1 Blok C), kolam 25 m, Kelompok A–F, 136 nomor, wajib 3 nomor, paket Rp 300.000, minimal 5 peserta per nomor, tutup 20 Nov 2026 12.00 WIB, Buku Acara 26 Nov 2026, rekening BCA a.n. Nadila, konfirmasi Nadila 082327874782, grup WhatsApp, tautan bit.ly, serta seluruh ketentuan, penghargaan, perenang terbaik, protes, dan klausul kesehatan.
3. Susunan acara (bisa diubah di tab Nomor atau Jadwal Acara):
   - Hari 1 (#1–68): 200 IM C–F, 50 Bebas A–F, 25 Dada A, 100 Punggung B–F, 50 Kupu A–F, 200 Bebas C–F, 100 Dada B–F, 25 Punggung A, 25 Bebas A, 400 Bebas F.
   - Hari 2 (#69–136): 100 IM A–B, 50 Dada A–F, 100 Bebas B–F, 25 Kupu A, 50 Punggung A–F, 200 Dada D–F, 100 Kupu B–F, 200 Punggung D–F, 200 Kupu D–F.
   - Tiap kelompok: putra lalu putri.
4. Periksa **Penyelenggara** dan **jumlah lintasan** (tidak tercantum di pedoman; diisi 8).
5. Masukkan pendaftar yang sudah ada: menu **Pendaftaran Manual** → unggah ekspor formulir apa adanya, atau isi `Template_Pendaftar_KRP_Short_Course_Series_II_2026.xlsx`. Judul kolom formulir (Nama Peserta, Jenis Kelamin, Kelas/Kelompok, Asal Sekolah, Nomor Lomba 1–3, Waktu Terbaik 1–3, Nama & HP Pendaftar) dikenali otomatis. Kelas boleh angka romawi (VII, X). Atlet kurang dari 3 nomor diberi peringatan.
6. Pendaftar baru tetap bisa lewat web sampai 20 Nov 12.00 WIB. Setelah itu: Tahapan Event → Verifikasi → Start List → Buku Acara.
7. Rekor kolam 25 m dicatat terpisah dari rekor kolam 50 m (halaman Rekor punya filter kolam).

## 19. Beranda portal (v1.6.1)
- Web utama bernama **Kejuaraan Renang Pelajar** (portal). Nama event aktif tampil di kartu event, Info Lomba, dan buku acara/hasil.
- Ubah nama portal, teks kecil di bawahnya, baris emas judul beranda, dan tagline di **Pengaturan Web**.
- Beranda: judul portal, kartu event aktif (status, tanggal, tempat, Detail event), 4 statistik (atlet, sekolah/klub, nomor, medali), hitung mundur ke penutupan pendaftaran (atau ke hari lomba), dan **Kalender musim**.
- Kalender musim berisi event aktif plus event lain yang diumumkan. Di Event & Nomor Lomba, klik ikon megafon pada event yang belum aktif untuk **Umumkan di kalender beranda** (klik lagi untuk menyembunyikan). Event draf tidak tampil.
- Palet baru: biru laut dalam, aqua, oranye koral, dan emas; judul memakai huruf Barlow Condensed.

## 20. Susun acara dinamis (v1.6.2)
Menu **Jadwal Acara** → tab **Susun acara** (tab **Tabel & jam manual** tetap ada untuk jam manual).
- Papan per hari: **seret & lepas** nomor untuk mengubah urutan atau memindah hari. Di HP pakai tombol ↑ ↓ dan pilihan H1/H2.
- Estimasi jam mulai–selesai tiap nomor dan tiap hari dihitung ulang langsung (dari jumlah peserta × seri).
- **Batalkan** nomor yang tidak bisa dilaksanakan (ikon ✕) atau sekaligus **Batalkan semua < 5 peserta** (aktif setelah pendaftaran ditutup). Nomor batal masuk baki "Dibatalkan"; klik **Pulihkan** untuk mengembalikan.
- **Urutkan otomatis** tiap hari: nomor lama, per gaya, per kelompok, atau jarak pendek dulu. **Tambah hari** bila lomba lebih dari 2 hari.
- **Simpan susunan**: centang "Urutkan ulang nomor acara" agar nomor jadi #1, #2, … tanpa celah sesuai susunan. Setelah Buku Acara terbit, urutan masih bisa diubah tetapi nomor acara tidak diganti; terbitkan ulang Buku Acara.
- Nomor yang dibatalkan otomatis tertutup untuk pendaftaran dan hilang dari jadwal, start list, dan Buku Acara. Bila ada pesertanya, aplikasi memberi peringatan: pindahkan peserta lewat Akun & Berkas.

## 21. Rekor short course & long course, klaim prestasi (v1.6.3)
**Rekor terpisah per kolam**
- Rekor kolam 25 m (short course) dan kolam 50 m (long course) selalu dicatat terpisah. Halaman Rekor punya dua tab: *Long course · kolam 50 m* dan *Short course · kolam 25 m*.
- Event di web: jenis kolam diatur di pengaturan event (bagian Teknis).
- Arsip hasil lama: lihat bagian 22.

**Klaim prestasi**
- Akun sekolah, klub, atau mandiri: buka **detail atlet** → kartu **Riwayat prestasi KRP**. Hasil lama yang cocok (nama & jenis kelamin; dicek juga sekolah/klub dan kelas) muncul di bawahnya. Centang lalu **Klaim**.
- Cocok kuat (nama sama + sekolah/klub sama + kelas sesuai tahun ajaran) langsung tercatat. Selain itu menunggu persetujuan panitia.
- Beranda akun menampilkan pemberitahuan bila ada hasil lama yang cocok.
- Panitia (Super Admin & Admin Pendaftaran): menu **Klaim Prestasi** untuk mengesahkan/menolak, dengan tanda kecocokan nama, sekolah/klub, dan kelas.
- Satu hasil hanya bisa dimiliki satu atlet. Prestasi tercatat tampil di biodata atlet dan profil publik (medali ikut dihitung).
- Catatan: impor ulang arsip dengan opsi "ganti" menghapus tautan klaim pada arsip itu.

## 22. Impor hasil lama 25 m dan 50 m dalam satu arsip (v1.6.4)
- Di **Impor Hasil Lama → 1. Siapkan data**, kotak paling atas **Jenis kolam data ini**: pilih *Long course · kolam 50 m* atau *Short course · kolam 25 m* **sebelum** mengunggah/menempel data. Lalu unggah dan klik **Periksa data**; hasil periksa menampilkan kolamnya.
- Bila lupa memilih, pilihan kolam muncul lagi (wajib) di formulir simpan setelah Periksa data.
- Alternatif: templat Excel kini punya kolom `kolam` (isi `50` atau `25`). Bila kolom itu terisi, isinya yang dipakai, jadi satu berkas bisa memuat kedua kolam. Berkas lama tanpa kolom ini tetap bisa dipakai.
- Urutan untuk dua berkas: pilih 50 m → unggah berkas long course → Simpan; lalu pilih 25 m → unggah berkas short course → Simpan.
- Data 25 m dan 50 m disimpan, diperingkat, dan dicatat rekornya **terpisah**, walaupun nama arsip (musim) sama.
- Opsi **Ganti data lama** hanya mengganti data dengan nama arsip **dan** kolam yang sama. Impor 50 m lalu impor 25 m → keduanya tetap ada.
- Daftar **Arsip tersimpan** menampilkan bagian per kolam (mis. "Kolam 50 m · 1292 baris") dengan tombol **jadi 25 m / jadi 50 m** (bila salah pilih) dan tombol hapus untuk kolam itu saja.
- Halaman Arsip publik punya tab **Semua kolam / Long course · 50 m / Short course · 25 m**, dan setiap nomor diberi label kolamnya.
- **Nama arsip = identitas arsip.** Data dengan nama arsip (kolom `musim` atau isian "Nama arsip") yang sama dianggap event yang sama. Mulai versi ini, bila nama itu sudah dipakai event lain (nama event/tanggal berbeda, atau tidak bisa dibandingkan), hasil periksa memberi peringatan dan mengusulkan nama baru di kolom **Disimpan ke arsip**. Ubah nama itu sesuai keinginan. Untuk tetap menggabungkan, ketik nama lama dan centang **Gabungkan ke arsip yang sudah ada**.
- Impor 50 m dan 25 m dari event yang **sama** (nama event/tanggal sama) tetap masuk ke satu arsip tanpa peringatan.
- Menghapus seluruh arsip kini juga menghapus info event lamanya, jadi nama arsip bisa dipakai ulang dengan judul event baru.
- **Rekor dari arsip selalu dihitung ulang dari data arsip saat ini** setiap kali arsip difinalkan, dihapus, atau dipindah kolam. Rekor dari arsip yang sudah dihapus tidak tertinggal lagi. Tombol **Hitung ulang rekor dari arsip** (di bawah daftar Arsip tersimpan) melakukan hal yang sama secara manual.
- Arsip lama yang tergabung atau tertimpa sebelum versi ini: hapus arsipnya, lalu impor ulang dua kali (sekali pilih 50 m, sekali pilih 25 m), lalu **Finalkan**.

## 23. Hari pelaksanaan: input cepat, buku, kerja bersamaan, pengunjung ramai (v1.6.5)
**Input hasil dengan keyboard** (menu Input Hasil)
- Ketik waktu lalu **Enter** atau **↓** → pindah ke atlet berikutnya (kolom yang sama, lintas seri). **↑** ke atlet sebelumnya. **Shift+Enter** juga naik.
- **→ / ←** pindah antar kolom Status · Waktu · Keterangan. Di kotak waktu yang berisi teks, panah kanan/kiri berpindah kolom saat kursor di ujung (atau isi sedang terpilih).
- Isian yang nonaktif (mis. waktu saat status DQ) otomatis dilewati. Isi kotak terpilih saat dimasuki, jadi langsung ketik untuk mengganti.
- Status diganti dengan mengetik huruf: O = OK, D = DQ/DNS/DNF (tekan berulang).

**Kop buku acara & buku hasil di setiap halaman**
- Buku dipecah per halaman oleh sistem; setiap halaman diawali kop (judul kejuaraan, waktu, tempat, logo).
- Nomor yang terpotong ke halaman berikutnya diberi judul "(LANJUTAN)", judul kolom, dan judul heat "(lanjutan)".
- Di **Dokumen & Logo → Judul buku**, pilihan **Isi per halaman**: Normal (bawaan), Rapat, atau Longgar. Pilih **Longgar** bila ada halaman PDF tanpa kop (tanda halaman terlalu penuh). Buat ulang PDF setelah mengubah.

**Kerja bersamaan (Admin Input Data, Super Admin, Wasit)**
- Setiap nomor punya *versi*. Simpan draf, Kirim ke Wasit, Tarik, dan Sahkan hanya berhasil bila data di layar masih versi terbaru. Bila orang lain sudah mengubah lebih dulu, muncul dialog **Data bentrok** berisi siapa dan jam berapa. Tidak ada data yang tertimpa diam-diam.
- Pilihan di dialog: **Muat data terbaru** (isian Anda disimpan sebagai cadangan; tombol **Pulihkan isian saya** muncul di atas tabel) atau **Timpa dengan isian saya** (hanya bila status masih draf).
- Layar Input Hasil dan Pengesahan memeriksa perubahan tiap 20 detik. Admin mendapat peringatan; layar wasit otomatis menampilkan hasil terbaru bila berubah sebelum ditandatangani, sehingga yang disahkan selalu sama dengan yang dilihat wasit.
- Hasil yang sudah **dikirim ke wasit** tidak bisa ditimpa dari layar lain; tarik dulu bila perlu perbaikan.
- Kirim/sahkan yang terulang karena koneksi putus tidak dihitung dobel dan tidak dianggap bentrok.
- Setiap simpan/kirim/tarik/sah dicatat di sheet **TBL_HASIL_JURNAL** (hanya ditambah, tidak pernah ditimpa) untuk pemulihan bila perlu.
- Penulisan ulang tabel kini menulis data baru dulu baru membersihkan sisa, sehingga sheet tidak pernah kosong walau eksekusi terhenti.
- Saran operasional: satu nomor diisi oleh satu Admin Input Data (bagi per hari/sesi atau per nomor ganjil/genap); wasit cukup satu perangkat per meja; gunakan Wi-Fi/hotspot khusus panitia, terpisah dari penonton.

**Pengunjung ramai (mis. 3.000 orang)**
- Apps Script membatasi **30 eksekusi bersamaan per akun pemilik**. Semua pengunjung web publik dilayani akun pemilik, jadi yang menentukan adalah jumlah permintaan per detik, bukan jumlah orang.
- Hasil Live sudah hemat: data diambil dari cache (bukan Sheets), jeda pembaruan diatur panitia (bawaan 30 dtk) ±20% acak, berhenti saat tab tidak dilihat, dan otomatis melambat saat server sibuk/gagal.
- Baru: server mengukur kepadatan pengunjung per menit dan menyuruh browser memperlambat pembaruan (60/90/120 dtk) saat ramai.
- Disarankan pada hari H: atur **Jeda pembaruan Hasil Live** ke 45–60 detik; terbitkan PDF hasil per sesi; tampilkan hasil di layar venue dari satu perangkat; minta penonton tidak memuat ulang halaman berulang-ulang.

## 24. Klasemen tahunan, bersihkan data percobaan, Excel buku acara (v1.6.6)
**Klasemen tahunan**
- Halaman **Klasemen** kini default menampilkan **Klasemen Medali [tahun]**: akumulasi medali semua event KRP yang tanggalnya di tahun itu (event di web yang hasilnya sudah disahkan + arsip hasil lama yang sudah difinalkan).
- Setiap 1 Januari klasemen otomatis mulai dari nol (dihitung menurut tanggal event, tanpa perlu tombol).
- Tahun sebelumnya tetap bisa dibuka lewat pilihan **Tahun** (ditandai "arsip").
- Di atas tabel tampil daftar event yang dihitung. Tab **Event berjalan** tetap menampilkan klasemen event yang sedang aktif seperti sebelumnya.
- Tahun event diambil dari tanggal mulai event (Event & Nomor Lomba) atau tanggal arsip impor. Pastikan tanggalnya benar.

**Bersihkan data percobaan** (Event & Nomor Lomba → tombol *Bersihkan data percobaan*, khusus Super Admin)
- Centang event yang datanya dihapus. Terhapus: pendaftaran nomor, start list, hasil, pengesahan wasit, jurnal hasil, dokumen, dan rekor dari hasil event tersebut (rekor kembali ke pemegang sebelumnya).
- Opsi **Hapus juga event & nomornya**. Event yang sedang aktif tidak dihapus, tetapi dikosongkan dan kembali ke tahap Pendaftaran dengan pendaftaran ditutup. Ubah datanya atau buat event baru lalu aktifkan; setelah itu event lama bisa dihapus.
- Opsi akun peserta: jangan hapus / hapus akun uji coba (DEMO-…) / hapus SEMUA akun peserta & atlet.
- Arsip hasil lama (Impor Hasil Lama) dan akun panitia tidak disentuh.
- Wajib mengetik HAPUS. Sebelum menghapus, sistem membuat **salinan spreadsheet** di Drive (folder dokumen) sebagai cadangan.

**Excel buku acara**
- Tombol **Excel buku acara** ada di halaman **Input Hasil** (Admin Input Data & Super Admin) dan di **Dokumen & Logo**.
- Isi: sheet *Semua*, sheet per hari (bila lebih dari 1 hari), dan sheet *Daftar Nomor*. Kolom: hari, estimasi jam heat, no. acara, nomor, kelompok, gender, heat, lane, BIB, nama, kelas, asal, wilayah, entry, serta kolom kosong **Waktu / Status / Keterangan** untuk pencatatan cadangan.
- Selalu dibuat dari start list terbaru; unduh ulang bila start list berubah.

## 25. Tata letak buku & reset event pedoman (v1.6.7)
**Buku acara & buku hasil**
- Halaman A4 diisi sepenuh mungkin (margin 12 mm × 10 mm). Kop tetap di setiap halaman.
- **Satu heat tidak pernah terpisah halaman**: bila heat berikutnya tidak muat, heat itu pindah utuh ke halaman berikutnya (sisa ruang paling banyak setinggi satu heat). Judul nomor tidak pernah tertinggal sendirian di bawah halaman.
- Buku hasil: baris terakhir selalu satu halaman dengan kotak tanda tangan wasit; nomor yang berlanjut diberi "(LANJUTAN)".
- Kolom asal hanya **ASAL SEKOLAH** (nama klub tetap tersimpan di database, tidak dicetak). Halaman klasemen di buku hasil hanya klasemen sekolah. Excel buku acara juga hanya memuat sekolah.
- Jarak antarbaris sedang (± 5,8 mm per baris). Pengaturan **Isi per halaman** tetap ada: Rapat / Normal / Longgar.

**Reset ulang event Short Course Seri II 2026**
- Menu **Event & Nomor Lomba** → ikon ⟳ pada baris event tersebut → pilih nasib akun peserta → ketik RESET.
- Hasil: pengaturan event + 136 nomor dipasang ulang persis dari pedoman; pendaftaran nomor, start list, susunan acara, hasil, pengesahan, dan dokumen event ini dihapus. Bila event ini aktif, langsung aktif lagi di tahap Pendaftaran dengan pendaftaran dibuka (tutup 20 Nov 2026 12.00 WIB).
- Salinan spreadsheet dibuat otomatis di Drive sebelum reset.
- Alternatif dari editor Apps Script: jalankan fungsi `resetEventSeriII()` (akun peserta tidak dihapus).

## 26. Jeda istirahat, keamanan dashboard, dan aplikasi tanpa jeda (v2.0.0)
**Jeda istirahat di jadwal.** Jadwal Acara → **+ Istirahat** pada nomor yang diikuti istirahat. Jam nomor berikutnya bergeser otomatis; istirahat tampil di Buku Acara, Start List per hari, dan Jadwal web.

**Keamanan (Sistem & Migrasi → Keamanan).**
- Status rahasia tanpa membuka nilainya: kunci sesi, akses darurat (sudah diganti atau masih sandi awal), database aktif, kunci Supabase tersamar.
- **Ganti sandi darurat** dari dashboard (minimal 12 karakter, huruf + angka, konfirmasi sandi Anda). Sesi darurat lama otomatis keluar.
- **Keluarkan semua pengguna**: semua perangkat harus masuk ulang. Pakai bila HP/laptop panitia hilang.
- Setiap panitia bisa **Ganti kata sandi** sendiri (menu kiri bawah).
- Percobaan masuk darurat yang gagal tercatat di Log Audit (tanpa sandi). Terkunci 15 menit setelah 5 kali salah.

**Pindah menu tanpa menunggu.**
- Panel panitia: setelah panel tampil, data semua menu diambil saat browser senggang (digabung 1–3 eksekusi server). Klik menu langsung tampil, lalu diperbarui diam-diam.
- Portal publik: data menu diambil saat kursor berhenti di menu atau jari menyentuh tautan, jadi halaman sudah siap saat diklik. Hasil Live yang pernah dibuka langsung tampil dari salinan terakhir.
- Input Hasil & Pengesahan Wasit: dua nomor berikutnya diambil di latar, jadi pindah nomor terasa seketika. Bila data di server ternyata lebih baru saat Anda sudah mengetik, muncul peringatan "Muat data terbaru" (isian tidak hilang).
- Aplikasi terbuka seketika pada kunjungan berikutnya (berkas disimpan service worker dengan sidik versi). Saat ada pembaruan di GitHub, pengguna melihat tawaran **Muat ulang**.

**Supabase lebih aman.** `pindaiSupabase` (cek tanpa menulis), pemeriksaan isi per tabel dengan sidik (bukan hanya jumlah baris) saat pindah maupun saat kembali ke Sheets.

## 27. Susunan acara dari awal sampai akhir + Simulasi program (v2.0.0)
**Susunan induk.** Menu **Jadwal Acara → Susun acara** berisi seluruh nomor (termasuk yang belum ada pendaftar). Atur urutannya dari acara pertama sampai terakhir kapan saja, walau pendaftaran masih dibuka:
- Ketik angka di kotak urutan pada kartu nomor (mis. `12`, lalu Enter) untuk memindahkannya ke urutan ke-12, lintas hari. Seret & lepas, tombol naik/turun, dan pilihan hari tetap bisa dipakai.
- **Bagi hari seimbang**: urutan tidak berubah, batas antarhari digeser agar durasi tiap hari kurang lebih sama.
- Selama pendaftaran, menyimpan susunan **tidak** mengubah nomor acara yang dilihat pendaftar dan **tidak** menutup pendaftaran nomor mana pun. Kartu nomor yang belum ada pesertanya diberi tanda "kosong · akan dilewati".

**Nomor acara final otomatis.** Saat pendaftaran ditutup lalu start list disusun (Tahapan Event), aplikasi:
1. melewati nomor sesuai aturan yang dipilih: **tanpa peserta** (bawaan), atau **peserta kurang dari minimal**, atau tidak ada;
2. menomori ulang acara #1, #2, … mengikuti susunan induk; hari yang kosong dirapatkan;
3. menghapus start list nomor yang dilewati, dan melaporkan entri yang perlu dipindahkan bila ada.
Dasar hitungnya semua pendaftaran yang belum ditolak (yang masih menunggu verifikasi tetap dihitung), tanpa akun uji coba. Setelah Buku Acara terbit, nomor final terkunci.

**Simulasi program.** Tab **Simulasi program** menampilkan program final sebelum diterapkan: nomor acara, peserta, seri, jam mulai–selesai tiap nomor, istirahat, jam selesai tiap hari, dan daftar nomor yang dilewati. Semua dihitung langsung di browser, termasuk susunan yang belum disimpan.
- Skenario: *pendaftar saat ini* atau *perkiraan akhir* (pendaftar × faktor, mis. 1,5).
- Dasar: semua pendaftar atau hanya yang sah & lunas.
- Coba jam mulai, jeda antarnomor, dan **selesai paling lambat** (hari yang lewat batas ditandai merah).
- **Unduh Excel** untuk rapat panitia; **Simpan aturan & jam** menyimpan aturan nomor final, jam mulai, jeda, dan batas selesai.
- **Terapkan nomor final** aktif setelah pendaftaran ditutup (sebelum Buku Acara terbit). Hasil server sama persis dengan simulasi (diuji: nomor, urutan, dan jam identik).

## 28. Database & kuota Supabase, Nomor Peserta, susun ulang dari awal (v2.1.0)
**Sudah memakai Supabase atau belum?** Buka **Sistem & Migrasi → Database & kuota Supabase**. Kartu ini menampilkan:
- **Database aktif**: *Google Sheets* atau *Supabase*. App baru memakai Supabase setelah dipindahkan. Sebelum itu Supabase memang kosong, dan semua data tetap di spreadsheet.
- **Koneksi Supabase**: *Belum diatur* (Script Properties `SUPABASE_URL`/`SUPABASE_SERVICE_KEY` kosong), *Terhubung*, atau *Gagal* beserta alasannya (mis. kunci salah).
- Tombol **Pindai** (tanpa menulis) dan **Pindahkan ke Supabase** (wajib kata sandi Anda). Pindahkan menyalin semua tabel, memeriksa isinya baris demi baris, lalu langsung memakai Supabase. Bila ada yang tidak cocok, app tetap memakai Sheets. Setelah pindah tersedia **Kembali ke Google Sheets** dan **Kosongkan cache tabel**.

**Rekap kuota** (pilih paket Free/Pro):
- **Ukuran database** dibaca langsung dari PostgreSQL, dibandingkan batas paket (Free 500 MB, Pro 8 GB). Perlu fungsi `krp_kuota`: jalankan ulang `SETUP_SUPABASE.sql` versi 2.1.0 (aman diulang).
- **Egress** (data keluar) bulan ini dan **jumlah permintaan** ke Supabase (bulan ini & hari ini), dihitung Apps Script setiap memanggil Supabase. Angka ini perkiraan isi respons; angka resmi ada di tombol **Halaman Usage Supabase**.
- Bulan lalu ikut ditampilkan. Penyimpanan berkas & MAU tidak dipakai (berkas di Google Drive, login lewat Apps Script). Proyek Free dijeda bila seminggu tanpa aktivitas; trigger pemanasan menyentuh database minimal tiap jam sehingga proyek tetap aktif.
- **Rincian per tabel**: jumlah baris (Sheets & Supabase) dan ukuran tiap tabel.

**Nomor Peserta (menu baru Super Admin).** Semua atlet beserta nomor lombanya, baik yang mendaftar lewat akun sekolah/klub/mandiri maupun yang diinput manual panitia:
- Cari nama/BIB/sekolah/klub/akun; saring per nomor, kelompok, jenis kelamin, *input manual panitia*, *melebihi batas*, *kurang dari minimal*, atau *belum punya nomor*.
- **Tambah nomor**: pilih nomor (sekelompok, atau centang *izinkan beda kelompok*), seed time, *sudah lunas*, *hitung biaya*, dan *abaikan batas nomor & kuota* bila memang disengaja. Tetap bisa dipakai setelah pendaftaran ditutup.
- **Pindah** ke nomor lain (seed time ikut diubah), **Seed** (ubah seed time, `NT` untuk tanpa waktu), dan **hapus** nomor.
- Setelah start list tersusun, centang **Susun ulang start list nomor ini** agar perubahan langsung masuk seri & lintasan. Tombol *Susun ulang start list #X* juga muncul saat menyaring satu nomor.
- Nomor yang sudah punya hasil lomba terkunci. Nomor yang sudah disahkan wasit tidak bisa ditambah peserta.
- Tombol **Tambah nomor** juga ada di **Akun & Berkas → Detail** tiap atlet. Semua perubahan tercatat di Log Audit.

**Susun ulang dari awal, juga setelah pendaftaran ditutup.** Di **Jadwal Acara → Susun acara**:
- Tombol **Susun ulang dari awal**:
  - *Kembalikan susunan sebelum nomor final*: semua nomor (termasuk yang dilewati karena kosong) kembali ke hari & urutan semula. Susunan ini disimpan otomatis setiap kali nomor final diterapkan.
  - *Susun otomatis dengan pola*: urutkan seluruh nomor per gaya & jarak, per kelompok, jarak pendek dulu, atau nomor saat ini, lalu bagi ke N hari dengan durasi seimbang. Bisa mengikutkan nomor yang dibatalkan dan menghapus jam manual.
  - Hasilnya tampil di papan dan **belum tersimpan** sampai Anda klik simpan.
- Setelah pendaftaran ditutup (termasuk bila batas waktu sudah lewat walau tahap masih Pendaftaran), tombol menjadi **Simpan & terapkan nomor final**. Nomor kosong dilewati dan acara dinomori #1… mengikuti papan; angka oranye di kartu menunjukkan nomor finalnya. Hapus centang *Terapkan nomor final* bila ingin menomori semua nomor tanpa melewati yang kosong.
- Setelah Buku Acara terbit (dan belum ada hasil lomba): **Buka kunci nomor acara** (ketik BUKA). Tahap kembali ke Start List, acara bisa disusun & dinomori ulang, lalu terbitkan ulang Buku Acara dari Tahapan Event. Buku Acara lama tetap tampil sampai yang baru terbit.

## 29. Revisi peserta setelah start list terbit (v2.1.1)
Setelah start list (bahkan Buku Acara) terbit, pendaftar tidak bisa mengubah data lagi. Revisi yang mereka minta dikerjakan Super Admin di menu **Nomor Peserta**:
- **Ubah data**: nama, jenis kelamin, kelas, tanggal & tempat lahir, NISN, sekolah, klub, kab/kota, provinsi, No. HP. Hanya isian yang berubah yang disimpan, dan nilai lama → baru tercatat di Log Audit. Start list, input hasil, hasil, dan ID card langsung memakai data baru. Jenis kelamin hanya bisa diganti setelah nomor lomba yang tidak sesuai dipindah. Bila kelas berubah ke kelompok lain, nomor yang kini beda kelompok disebutkan.
- **Seed**: bawaan *Perbarui waktunya saja — seri & lintasan tetap*. Waktu di start list langsung berubah tanpa menggeser atlet lain. Pilih *Susun ulang seri & lintasan* bila ingin seeding ulang nomor itu. Persetujuan pengajuan seed time juga ikut memperbarui start list.
- **Tambah nomor** / **Pindah**: pilihan *Masuk start list*:
  - *Sisipkan ke lintasan kosong* (bawaan) — mulai seri 1, lintasan tengah dulu; bila semua penuh dibuat seri baru di belakang. Atlet lain tidak berpindah, jadi cocok setelah Buku Acara dibagikan. Juga bisa saat pelaksanaan, selama nomor itu belum punya hasil.
  - *Susun ulang semua seri nomor ini* (sebelum pelaksanaan).
  - *Jangan dulu*.
  Saat dipindah, lintasan atlet di nomor lama menjadi kosong.
- Setiap kartu nomor menampilkan posisinya di start list (*seri · lintasan*).
- Setelah revisi pada tahap Buku Acara atau pelaksanaan, buat ulang PDF di **Dokumen & Logo → Buku Acara / Start List**.

## 30. Batas ubah data akun peserta (v2.1.2)
Akun peserta (sekolah/klub/mandiri) boleh mengubah data **hanya sampai start list terbit**. Setelah itu, perubahan hanya dilakukan Super Admin.

| Tahap | Akun peserta | Admin Pendaftaran | Super Admin |
|---|---|---|---|
| Pendaftaran | Daftar atlet & nomor, perbaiki berkas, ajukan perubahan | Verifikasi, putuskan pengajuan | Semua |
| Verifikasi (pendaftaran ditutup) | Perbaiki berkas bila diminta, **ajukan perubahan** (dulu ditolak) — tidak bisa daftar atlet/nomor baru | Verifikasi, putuskan pengajuan | Semua |
| Start List, Buku Acara, Pelaksanaan, Selesai | **Hanya melihat.** Tombol *Ajukan perubahan* hilang, formulir pengajuan nonaktif, dan beranda menampilkan pesan "Start list sudah terbit… hubungi panitia". | Hanya bisa **menolak/minta klarifikasi** pengajuan yang tersisa. Menyetujui pengajuan dan mengubah status verifikasi ditolak. | Ubah data, seed, tambah/pindah/hapus nomor di **Nomor Peserta**; menyetujui pengajuan yang masuk sebelum start list |

- Kunci juga berlaku saat event dikunci, walau tahap masih Verifikasi.
- Pengajuan yang terkirim sebelum start list tetap tampil di menu **Pengajuan** dan tetap bisa diputuskan Super Admin.
- Tahap tidak bisa mundur dari Start List ke Verifikasi, jadi kunci ini berlaku sampai musim selesai. *Buka kunci nomor acara* di Jadwal Acara hanya mengembalikan ke tahap Start List, sehingga peserta tetap terkunci.
- Aturan ini dicek di server. Peserta tidak bisa melewatinya walau tampilan lama masih terbuka di HP-nya.

## 31. Aturan seri start list (v2.2.0)
Seri disusun dari catatan waktu entri, bukan dibagi rata lagi:
- Perenang tercepat di **seri terakhir**, berikutnya di seri sebelumnya, dan seterusnya. Peserta tanpa waktu (NT) di seri awal.
- Seri terakhir dan seri-seri sebelumnya **diisi penuh** sesuai jumlah lintasan.
- **Seri 1 berisi sisa** peserta, minimal **3 perenang**. Bila sisa kurang dari 3, kekurangannya diambil dari seri 2.
- Dalam setiap seri, yang tercepat di lintasan tengah (8 lintasan: 4, 5, 3, 6, 2, 7, 1, 8).

| Peserta (8 lintasan) | Seri 1 | Seri 2 | Seri 3 |
|---|---|---|---|
| 5 | 5 | – | – |
| 9 | 3 | 6 | – |
| 14 | 6 | 8 | – |
| 16 | 8 | 8 | – |
| 17 | 3 | 6 | 8 |
| 18 | 3 | 7 | 8 |

Start list yang sudah disusun dengan aturan lama tidak berubah sendiri. Untuk menerapkan aturan baru: **Tahapan Event → Susun ulang start list** (sebelum Buku Acara), atau tarik ulang lalu **Terbitkan ulang start list** dengan centang *Susun ulang seri & lintasan*. Sisip ke lintasan kosong (Nomor Peserta) tetap mengisi seri 1 lebih dulu, sehingga atlet lain tidak berpindah.

## 32. Tarik ulang start list & Buku Acara (v2.2.0)
Super Admin bisa menarik start list atau Buku Acara yang sudah terbit untuk direvisi, selama **belum ada hasil lomba**.
1. **Tahapan Event → Tarik ulang untuk revisi** (tersedia di tahap Start List, Buku Acara, dan Pelaksanaan yang belum punya hasil). Isi alasan dan ketik TARIK.
2. Yang terjadi:
    - Tahap kembali ke **Start List**; bila dari Buku Acara, nomor acara bisa disusun ulang di Jadwal Acara.
    - Portal (Start List, Jadwal) dan profil atlet tidak menampilkan seri & lintasan, dan menampilkan "Start list sedang direvisi panitia".
    - PDF Buku Acara/Start List disembunyikan dari portal.
    - Data start list **tetap tersimpan**. Akun peserta tetap tidak bisa mengubah data (beranda mereka menampilkan "sedang direvisi").
3. Revisi di **Nomor Peserta** (ubah data, seed, tambah/pindah/hapus nomor) dan, bila perlu, **Jadwal Acara**.
4. Terbitkan kembali:
    - **Terbitkan ulang start list**: centang *Susun ulang seri & lintasan* (bawaan) untuk menyusun semua nomor dari data terbaru; hapus centang bila start list sudah dirapikan manual dan ingin diterbitkan apa adanya.
    - **Terbitkan Buku Acara**: membuat PDF baru dan otomatis mengakhiri penarikan (start list ikut tampil apa adanya).
- Penarikan dan penerbitan ulang tercatat di Log Audit (START_TARIK, START_TERBIT_ULANG) beserta alasannya.

## 33. Best Swimmer (v2.3.0)
Menu **Best Swimmer** hanya ada di akun Super Admin. Modul ini menghitung perenang terbaik tiap **kelompok putra dan putri** dari hasil yang **sudah disahkan wasit**.

**Urutan peringkat**
1. Medali. Bawaan: **Emas dulu** (emas terbanyak, lalu perak, lalu perunggu, seperti klasemen). Bisa diganti ke **Total medali** di bagian atas modul.
2. Bila medali sama: **poin rekor nasional** terbesar.
    - Poin tiap nomor = 1000 × (rekor nasional ÷ waktu)³, rumus poin World Aquatics dengan rekor nasional Indonesia sebagai acuan. Waktu sama dengan rekor = 1000 poin; makin jauh dari rekor, makin kecil.
    - Poin semua nomor yang diikuti atlet di kelompok itu dijumlahkan.
    - Rekor dicari menurut kolam nomor lomba (SCM/LCM), gender, jarak, dan gaya. Bila kolam itu tidak punya rekornya (mis. 100 m gaya ganti di kolam 50 m), dipakai rekor kolam lain.
    - **Nomor 25 m** memakai split 25 m dari rekor 50 m gaya yang sama bila tercatat (mis. 50 m bebas putra SCM: split 10.61). Bila tidak ada split, dipakai separuh rekor 50 m.

Contoh: Andi meraih 2 emas, Bima 1 emas 3 perak. Dengan *Emas dulu*, Andi di atas. Dengan *Total medali*, Bima (4 medali) di atas. Bila dua atlet sama-sama punya 2 medali, yang poinnya lebih besar menang.

**Calon 3 besar** tampil otomatis per kelompok, lengkap dengan medali, total poin, dan rincian tiap nomor (waktu, rekor acuan, poin). Peringkat 4–10 bisa dibuka di bawahnya. Bila ada nomor yang belum disahkan, jumlahnya ditampilkan karena belum ikut dihitung.

**Kirim gelar**
- Klik **Kirim gelar** pada atlet (biasanya peringkat 1), isi **nama event**, lalu kirim. Pilih juga apakah email pemberitahuan dikirim ke penanggung jawab sekolah/klub.
- Gelar tampil sebagai lencana **Best Swimmer** di profil atlet pada portal publik, di detail atlet pada akun sekolah/klub, dan sebagai ucapan selamat di beranda akun itu.
- Satu gelar per kelompok per musim. Mengirim ke atlet lain meminta konfirmasi lalu mengganti penerima. **Cabut** menghapus gelar dari profil.
- Semua pengiriman dan pencabutan tercatat di Log Audit.

**Rekor nasional acuan**
- Data bawaan: 69 rekor nasional perorangan (SCM & LCM, putra & putri) dari file ekspor World Aquatics per 25 November 2026, status *Approved*. Rekor berstatus *Pending* tidak dipakai.
- Memperbarui: buka halaman rekor nasional World Aquatics dari tautan di modul, pilih Gender dan Pool, klik **Export**, lalu **Impor file World Aquatics** (beberapa file sekaligus boleh). Nomor yang tidak ada di file tetap memakai rekor lama. **Kembalikan data bawaan** membatalkan impor.

## 34. Start List di portal: daftar per atlet (v2.3.1)
Halaman **Start List** di portal publik kini berbentuk daftar per atlet. Satu baris = satu atlet di satu nomor lomba, dengan kolom **Nama, Kelompok, Asal Sekolah, Kelas, Nomor Lomba, Catatan Waktu** (entry time; NT bila tanpa waktu).
- Seri dan lintasan tidak ditampilkan di halaman ini. PDF Buku Acara, Start List per Hari, dan Excel buku acara tetap memakai format seri & lintasan untuk petugas lomba.
- Bawaan diurutkan menurut nama, sehingga semua nomor yang diikuti seorang atlet tampil berurutan. Bisa diubah ke **Urut nomor lomba** (di tiap nomor, catatan waktu tercepat lebih dulu).
- Saring dengan kolom cari (nama atlet/sekolah), kelompok, putra/putri, dan nomor lomba. Tombol **Start list** di halaman Jadwal langsung membuka daftar nomor itu beserta tautan ke hasilnya.
- Daftar tampil setelah start list disusun. Saat start list ditarik untuk revisi, halaman menampilkan pemberitahuan "sedang direvisi".
- Di HP, tiap baris tampil sebagai kartu ringkas: nama dan catatan waktu di atas, nomor lomba, lalu kelompok · sekolah · kelas.

## 35. Catatan waktu dari kejuaraan sebelumnya (v2.3.2)
Saat akun sekolah/klub mendaftarkan atlet ke sebuah nomor (**Daftar Nomor Lomba**), catatan waktu atlet di nomor yang sama dari kejuaraan sebelumnya otomatis masuk sebagai entry time.
- **Nomor yang sama** = jarak dan gaya yang sama (mis. 50 m gaya dada), tanpa melihat kelompok. Dipakai catatan **tercepat** di kolam yang sama dengan nomor itu; bila belum ada, dipakai catatan dari kolam lain (keterangan kolamnya ditampilkan).
- **Sumber catatan**: hasil resmi yang sudah disahkan wasit (status OK) dari musim mana pun, dan hasil kejuaraan lama di **Klaim Prestasi** yang klaimnya sudah sah. Hasil yang belum disahkan atau klaim yang masih menunggu tidak dipakai.
- Di bawah kotak waktu tampil "Catatan sebelumnya 00:45.10 · nama kejuaraan". Peserta **boleh mengubah** waktunya bila ada catatan yang lebih baru, tetapi **tidak bisa mengosongkan atau mengisi NT**. Pemeriksaan ini juga dilakukan di server; bila kotak terkirim kosong, catatan sebelumnya yang dipakai.
- Atlet tanpa riwayat di nomor itu tetap boleh mengosongkan (NT) seperti sebelumnya.
- Aturan ini hanya untuk akun peserta. Super Admin (Nomor Peserta, Pendaftaran Manual) tetap bisa mengisi NT bila perlu.

## 36. Buku Acara lebih rapat (v2.3.3)
Tata letak Buku Acara dan Start List per Hari dibuat lebih rapat agar halaman lebih sedikit:
- Jarak antarbaris, judul nomor, judul kolom, dan baris heat diperkecil; ukuran huruf nama atlet tetap.
- Kop di setiap halaman lebih ringkas (huruf judul lebih kecil, logo 36 px), tetapi tetap memuat nama kejuaraan, sub judul, waktu & tempat, dan logo.
- Buku Hasil ikut lebih rapat karena memakai gaya tabel yang sama.

**Isi per halaman buku** (sejak v2.3.4 di Dokumen & Logo → Tata letak halaman buku, lihat §37):
| Pilihan | Perilaku |
|---|---|
| **Penuh** (bawaan) | Halaman diisi sampai penuh. Bila sebuah heat tidak muat, heat itu berlanjut ke halaman berikutnya dengan judul nomor "(LANJUTAN)", judul kolom, dan "HEAT n (LANJUTAN)". Tiap potongan selalu berisi minimal 2 lintasan. |
| **Seri utuh** | Satu heat tidak pernah dipotong; heat yang tidak muat pindah utuh ke halaman berikutnya. Halaman sedikit lebih banyak. |
| **Longgar** | Seperti Seri utuh dengan cadangan ruang lebih besar. Pilih bila ada halaman yang tercetak tanpa kop. |

Pengaturan lama "Normal" dan "Rapat" otomatis memakai **Penuh**.

Contoh uji 436 lintasan di 48 nomor: sebelumnya 22 halaman; kini 16 halaman (Penuh, rata-rata 93% halaman terisi) atau 18 halaman (Seri utuh).

Setelah memasang, buat ulang PDF di **Dokumen & Logo → Buku Acara / Start List per Hari**; PDF lama tidak berubah sendiri.

## 37. Tata letak halaman buku (v2.3.4)
Super Admin mengatur sendiri tampilan setiap halaman Buku Acara, Start List per Hari, dan Buku Hasil di **Dokumen & Logo → Tata letak halaman buku**.

| Pengaturan | Pilihan | Pengaruh |
|---|---|---|
| **Margin (mm)** | Atas, Bawah, Kiri, Kanan; masing-masing 5–30 mm (bawaan 12 / 12 / 10 / 10) | Jarak isi dari tepi kertas A4. Margin kecil = lebih banyak baris per halaman. |
| **Ukuran huruf isi** | Kecil · Sedang (bawaan) · Besar | Huruf tabel atlet, judul kolom, judul heat, dan judul nomor ikut berubah. |
| **Jarak antarbaris** | Rapat · Normal (bawaan) · Lega | Ruang atas-bawah tiap baris tabel. |
| **Isi per halaman** | Penuh (bawaan) · Seri utuh · Longgar | Sama seperti §36. Pilihan ini dipindah ke kartu ini. |
| **Kop di halaman berikutnya** | Lengkap (bawaan) · Ringkas | **Lengkap:** kop penuh (judul, sub judul, waktu & tempat, logo) di setiap halaman. **Ringkas:** kop penuh hanya di halaman pertama tiap hari; halaman berikutnya cukup satu baris (label + nama kejuaraan), sehingga muat beberapa baris atlet lagi. |

**Cara memakai**
1. Ubah nilai. Halaman mini di kiri langsung menunjukkan area isi (ukuran dalam mm) dan perkiraan jumlah baris atlet di halaman pertama.
2. Pilih **Buku Acara** atau **Buku Hasil**, lalu klik **Pratinjau**. Tampil lembar A4 per halaman dari data terbaru, lengkap dengan jumlah halaman dan rata-rata isi halaman. Garis putus-putus menandai batas area isi. Logo dan tanda tangan tampil sebagai kotak abu-abu agar pratinjau cepat.
3. Pratinjau **tidak menyimpan** apa pun. Klik **Simpan pengaturan ini** di jendela pratinjau atau **Simpan** di kartu.
4. **Kembalikan bawaan** mengisi formulir dengan nilai awal; klik Simpan untuk menerapkannya.
5. Buat ulang PDF di **Buat dokumen**. PDF yang sudah terbit tidak berubah sendiri.

**Pemotongan halaman tetap tepat** untuk setiap pilihan. Tinggi baris, judul, dan kop dihitung dari ukuran huruf, jarak, dan lebar halaman. Lebar huruf dihitung per karakter, jadi nama/sekolah panjang, judul nomor panjang, dan judul kolom yang turun baris karena margin lebar ikut diperhitungkan. Lebar logo diambil dari ukuran gambar aslinya.

Uji 436 lintasan di 48 nomor dengan 180 kombinasi (3 ukuran huruf × 3 jarak × 5 setelan margin antara 5 dan 30 mm × 2 kop × Penuh/Seri utuh): tidak ada halaman yang meluap.
| Tata letak | Halaman |
|---|---|
| Bawaan (Sedang, Normal, margin 12/12/10/10, kop lengkap) | 16 (sama dengan v2.3.3) |
| Sedang, Normal, kop ringkas | 15 |
| Kecil, Rapat | 13 |
| Kecil, Normal, margin 5 mm, kop ringkas | 12 |
| Besar, Lega | 22 |

Pengaturan tersimpan di Konfigurasi Portal: `buku_margin`, `buku_huruf`, `buku_jarak`, `buku_isi`, `buku_kop`. Tidak perlu tabel atau kolom baru, jadi cukup ganti Kode.gs dan Api.gs.

## 38. Riwayat & Portofolio kejuaraan (v2.4.0)
Portal punya halaman baru **Riwayat** (menu atas, menggantikan "Arsip"). Halaman ini berisi portofolio setiap edisi kejuaraan, terbaru di atas.

**Isi halaman Riwayat**
- Ringkasan: jumlah edisi (sejak tahun pertama), total partisipasi atlet, total sekolah/klub, rekor tercipta, dan jumlah edisi terkurasi Puspresnas beserta predikat tertinggi.
- **Riwayat kurasi Puspresnas**: tahun, edisi, predikat bintang, nomor SK/surat, dan bukti (sertifikat atau tautan). Hanya edisi berstatus *Terkurasi* yang tampil.
- Satu kartu per edisi: foto sampul, nama, tanggal, lokasi, tingkat, kolam, ringkasan, angka (atlet, sekolah/klub, nomor lomba, medali, rekor baru), 3 besar juara umum dengan medali, klub terbaik, Best Swimmer, tombol **Hasil & klasemen** (membuka arsip hasil edisi itu), Buku Hasil/Buku Acara, dan tautan tambahan.
- Kotak cari muncul bila edisi lebih dari 4. Tautan lama `#/arsip` otomatis dibuka sebagai Riwayat; halaman hasil per edisi tetap sama.

**Data otomatis (tanpa input)**
| Sumber | Masuk sebagai | Tampil di portal |
|---|---|---|
| Hasil yang diunggah di **Impor Hasil Lama** | Edisi baru dengan nama event, tanggal, lokasi, kolam, jumlah atlet, sekolah/klub, nomor, medali, juara umum, dan rekor dari arsip itu | Setelah arsip **difinalkan** (sebelumnya berstatus draf) |
| Hasil web yang disahkan wasit | Edisi musim itu, termasuk Best Swimmer yang sudah dikirim dan Buku Hasil/Acara yang dipublikasikan | Saat sudah ada hasil resmi |
| Event yang ditutup / berstatus Selesai | Edisi dengan data event (nama, tanggal, venue, tingkat, penyelenggara) | Ya |

Angka ikut berubah bila hasil diperbarui, diimpor ulang, atau dihapus.

**Menu Super Admin → Portofolio**
1. Daftar semua edisi, termasuk draf dan yang disembunyikan, dengan sumber datanya. Arsip yang belum difinalkan ditandai.
2. **Sakelar Tampil** menentukan edisi mana yang muncul di halaman Riwayat. Isian bisa disimpan tanpa mengubah sakelar: edisi draf tetap mengikuti aturan bawaan dan tampil sendiri setelah difinalkan.
3. **Ubah** membuka formulir edisi:
   - Identitas: nama, edisi ke-, tanggal mulai/selesai, lokasi, penyelenggara, tingkat, kolam.
   - Angka & juara: atlet, sekolah/klub, nomor lomba, juara umum.
   - Ringkasan (maks 800 karakter), foto sampul (diperkecil otomatis), dan sampai 4 tautan (video, berita, album, media sosial).
   - **Kurasi Puspresnas**: status (Belum diajukan / Sedang dikurasi / Terkurasi / Tidak lolos), predikat, tahun, nomor SK/surat, tautan bukti, dan unggah sertifikat/SK (PDF/JPG).
   Kolom yang dikosongkan memakai data otomatis; nilai otomatis tampil samar di kolom itu.
4. **Tambah edisi manual** untuk kejuaraan sebelum aplikasi dipakai. Wajib nama dan tanggal mulai (atau tahun di nama edisi).
5. Tombol ↺ menghapus isian sebuah edisi otomatis (kembali ke data otomatis). Tombol 🗑 menghapus edisi manual. Foto dan sertifikatnya ikut dipindah ke sampah Drive.

**Predikat kurasi** mengikuti hasil kurasi cabang ajang Puspresnas yang berlaku sejak September 2024: Bintang 5 (Istimewa), Bintang 4 (Sangat Baik), Bintang 3 (Baik), Bintang 2 (Cukup Baik), Bintang 1 (Kurang Baik), dan Tidak ada peringkat. Status *Terkurasi* wajib memilih predikat. Status lain tidak tampil di portal.

**Kurasi Puspresnas → Penyelenggara & Ajang → Riwayat penyelenggaraan**: tombol **Isi dari Portofolio** menambahkan edisi yang tampil (tahun, edisi ke-, tempat, jumlah peserta), kecuali musim yang sedang dikurasi. Baris yang sudah ada tidak digandakan.

Data portofolio disimpan di Konfigurasi Portal (kunci berawalan `_pf_`, satu baris per edisi, tidak ikut tampil di data publik). Tidak ada tabel atau kolom baru dan `SETUP_SUPABASE.sql` tidak berubah. Foto sampul disimpan di folder Galeri, sertifikat di folder Dokumen; keduanya dibagikan "siapa saja yang memiliki link" agar bisa tampil di portal.

## 39. Rekap & data event yang sudah ditutup (v2.5.0)
Menu Super Admin **Rekap & Data Event**. Pilih event di kotak **Event** (event berjalan, event yang sudah ditutup, atau arsip hasil yang diunggah). Pilihan ini ikut dipakai di Laporan, Kurasi, dan Sertifikat.

| Tab | Isi | Yang bisa disunting |
|---|---|---|
| Rekap | Angka event, juara umum sekolah & klub, pemecah rekor beserta rekor sebelumnya, Best Swimmer, juara umum per kelompok. Unduh **Excel rekap** atau **PDF Rekap Kejuaraan** | – |
| Peserta | Semua peserta dengan sekolah/klub, wilayah, dan nomor yang diikuti | Biodata atlet (nama, sekolah, klub, wilayah, kelas, tanggal lahir, NISN). Arsip impor: nama/sekolah berubah di semua barisnya |
| Hasil | Hasil per nomor dengan peringkat & medali | Event ditutup: koreksi waktu/status (peringkat & medali nomor itu dihitung ulang; nomor yang terkait rekor dikunci). Arsip impor: ubah, tambah, hapus baris (peringkat, medali, rekor dihitung ulang). Event berjalan: lewat Input Hasil & Pengesahan Wasit |
| Info & berkas | Nama, tanggal, lokasi event arsip; tautan ke Event & Nomor Lomba dan Portofolio | Info event arsip impor |

Setiap perubahan tercatat di Log Audit. Rekap juga tampil di portal (**Riwayat → Rekap**) untuk edisi yang tampil, dengan calon Best Swimmer yang belum ditetapkan tidak ikut ditampilkan.

## 40. Sertifikat digital ber-QR (v2.5.0)
Menu Super Admin **Sertifikat**. Lima jenis dibuat otomatis dari data event: **Juara 1–3 per nomor**, **Peserta**, **Best Swimmer** (yang sudah ditetapkan), **Juara Umum** (1–3 sekolah dan klub), dan **Pemecah Rekor**.

1. **Penerbitan**: jumlah penerima per jenis, sakelar **Terbit**, format nomor ({NO} urutan, {TAHUN} musim; juara memakai format kurasi {EV}.{R}/KRP/{TAHUN}), **Daftar** (nomor & kode tiap penerima, unduh satuan), dan **Unduh semua** (PDF, 150 halaman per berkas).
2. **Desain**: pilih jenis, unggah templat dari Canva (PNG/JPG A4 mendatar/tegak; diubah otomatis ke JPG ≤ 2200 px) atau pakai desain bawaan (bingkai navy-emas dengan logo dokumen). Geser kotak isian di pratinjau; klik kotak untuk mengubah teks (dengan kode isian seperti {NAMA}, {PERINGKAT}, {NOMOR}, {WAKTU}, {AJANG}), huruf (Helvetica/Times, biasa/tebal), ukuran, warna, rata, lebar, jumlah baris, huruf kapital. Tombol panah menggeser halus. **Salin tata letak dari…** memakai susunan jenis lain. **Unduh contoh PDF** memakai 3 penerima pertama.
3. **Tanda tangan & stempel**: sampai 2 penanda tangan (nama, jabatan, NIP) dengan gambar tanda tangan PNG transparan, plus stempel. Bawaan diambil dari penanda tangan di menu Kurasi.
4. **Unggah manual**: sertifikat yang dibuat di luar aplikasi (PDF/JPG/PNG maks 5 MB). Pilih penerima dari daftar peserta agar tersambung ke profil atlet dan akun sekolah/klubnya, atau ketik nama bebas (mis. peserta event lama). Bisa disembunyikan/ditampilkan dan dihapus.

**Isi sesuai ketentuan kurasi**: identitas penyelenggara, nomor sertifikat, nama, capaian ("Juara 1 • Medali Emas"), cabang, nama ajang, tingkat, waktu & tempat, tanda tangan & stempel. Best Swimmer dan Juara Umum memuat catatan kesetaraan (bisa dimatikan).

**QR verifikasi**: setiap sertifikat memuat QR dan kode 10 karakter (huruf awal J/P/B/U/R). Kode dibuat dari Script Property `SERT_KUNCI` (dibuat otomatis, jangan dihapus/diubah karena kode lama jadi tidak dikenal) sehingga tetap sama walau PDF diunduh ulang atau format nomor diganti. Memindai QR membuka halaman portal `#/s/KODE` yang menampilkan rincian sertifikat asli, atau "tidak ditemukan" untuk kode palsu. Verifikasi berlaku untuk semua sertifikat walau belum diterbitkan di portal.

**Di portal & akun**: menu publik **Sertifikat** (cari nama minimal 3 huruf, unduh PDF, cek kode), kartu **Sertifikat** di profil atlet, dan menu **Sertifikat** di akun sekolah/klub. Hanya jenis yang diterbitkan yang tampil. Saat hasil musim berjalan disembunyikan, sertifikat juara/best/rekor ikut tersembunyi; saat klasemen disembunyikan, sertifikat juara umum ikut tersembunyi.

PDF dibuat di browser (tanpa pustaka luar): latar dipakai bersama sehingga 50 sertifikat ±300 KB. Teks memakai font standar PDF; huruf beraksen didukung.

## 41. Berkas kurasi tambahan & perkiraan nilai Instrumen 1A (v2.5.0)
- **Berkas baru**: 09 Daftar Nama Peserta (A4 mendatar: nama, jenis kelamin, kelompok, sekolah/klub, wilayah, nomor & catatan waktu), 10 Infografis Sebaran Wilayah (sekolah & atlet per kab/kota, kelompok, sekolah terbanyak; sekolah dihitung unik), 11 Rekap Hasil Kejuaraan. Paket ZIP kini berisi berkas 00–11.
- **Infografis PNG 1600×900** (tab Unduh Berkas) untuk Instagram/situs sebagai bukti publikasi.
- **Kurasi event mana pun**: pilih event di kotak Event. Event arsip impor dikurasi dari data arsipnya; identitas ajang (nama, tanggal, tempat, tingkat) terisi dari event itu.
- **Perkiraan nilai Instrumen 1A** di tab Kesiapan: 15 komponen dengan bobot (penyelenggaraan ajang 45: kepanitiaan, unsur panitia, tingkatan seleksi, sarpras, pembiayaan, penghargaan, liputan media, publikasi juara, mitra; cabang ajang 55: kualifikasi juri, dokumen standar, asal juri, keragaman peserta, konsistensi frekuensi, jumlah peserta) dan **Langkah prioritas** berurut dari tambahan nilai terbesar, dengan tombol Lengkapi. Isian baru **Tahapan seleksi** di tab Penyelenggara & Ajang. Ringkasan perkiraan juga dicetak di berkas 00.
- Perkiraan ini alat bantu internal, bukan rubrik resmi. Nilai akhir kurasi = 50% penyelenggaraan + 50% kebernilaian yang dinilai kurator; Bintang 5 = 85–100.

## 42. Saran nama sekolah & Data Sekolah (v2.5.0)
- Saat mengetik nama sekolah (daftar akun, tambah atlet, Pendaftaran Manual, sunting atlet), muncul daftar sekolah yang sudah terdata (akun sekolah, data atlet, arsip hasil) beserta kab/kota dan jumlah atlet. Klik untuk memakai nama baku; kab/kota ikut terisi bila kosong. Nama yang mirip ("SMP N 1" vs "SMPN 1", salah ketik satu huruf) dikenali, tetapi angka yang berbeda tidak dianggap sama.
- Menu Super Admin **Data Sekolah**: kelompok nama yang kemungkinan sekolah yang sama, centang lalu **Gabungkan** ke nama baku (bisa diketik ulang). Penggabungan mengubah nama di data atlet, akun sekolah, arsip hasil, dan rekor; klasemen & rekap langsung memakai nama baku. Tabel semua nama dengan **Ganti nama**.

## 43. Sakelar publikasi hasil & klasemen (v2.5.0)
Super Admin → **Tahapan Event** → kartu **Publikasi di portal**: dua sakelar untuk musim berjalan.
- **Hasil lomba**: Hasil Live, hasil di profil atlet, rekor baru, medali di beranda, arsip & rekap musim ini.
- **Klasemen medali & juara umum**: klasemen event & tahunan, 3 besar di beranda dan Riwayat.
Portal menampilkan pemberitahuan "sedang tidak ditampilkan". Panel panitia tetap melihat semuanya; event sebelumnya tidak terpengaruh. Saat pindah ke musim baru, kedua sakelar kembali menyala.

## 44. Menu lengkap di HP (v2.5.0)
Di layar sempit, tombol **Menu** di kanan atas membuka seluruh menu publik (sama dengan laptop) plus Masuk/Daftar atau Buka Panel. Kaki halaman juga memuat semua menu.

**Perubahan database v2.5.0**: tabel `TBL_DOKUMEN` mendapat kolom `atlet_id`, `penerima`, `asal`, `judul`, `kategori` untuk sertifikat manual. Mode Google Sheets: kolom ditambah otomatis. Mode Supabase: **jalankan ulang `SETUP_SUPABASE.sql`** (aman diulang); bila lupa, unggah sertifikat manual akan menolak dengan pesan pengingat. Pengaturan sertifikat disimpan di Konfigurasi Portal (kunci `_sert_<musim>`), kunci kode QR di Script Property `SERT_KUNCI`.

## 45. Rekap & Data Event: sebaran wilayah, kelompok putra/putri, jumlah sekolah, pilih bagian (v2.6.0)
Super Admin → **Rekap & Data Event** → tab **Rekap**.
- **Ringkasan**: atlet (putra · putri), sekolah & klub, kab/kota & provinsi, nomor lomba & entri, medali, rekor baru.
- **Sebaran Wilayah Sekolah**: jumlah sekolah (dihitung unik) dan atlet per kab/kota, dengan baris total dan bilah proporsi.
- **Rekap Kelompok Pelajar · Putra & Putri**: per kelompok (A–F/kelas) jumlah atlet, entri, nomor, dan medali emas/perak/perunggu untuk putra dan putri.
- **Jumlah Sekolah & Klub**: total sekolah, klub, kab/kota, plus daftar sekolah peserta (kab/kota, jumlah atlet) dan daftar klub.
- **Pilih yang ditampilkan & diunduh**: centang bagian (Ringkasan angka, Sebaran wilayah, Kelompok putra/putri, Jumlah & daftar sekolah, Juara umum, Pemecah rekor, Best Swimmer, Juara per kelompok). Tombol **Kepesertaan saja** memilih 4 bagian kepesertaan; **Semua** memilih semuanya. Pilihan diingat di peramban ini.
- **Excel rekap** hanya berisi lembar yang dipilih; **PDF Rekap Kejuaraan** (berkas kurasi 11) juga hanya memuat bagian yang dipilih, dengan penomoran bagian A, B, C… menyesuaikan.
- Halaman Rekap publik ikut menampilkan sebaran & kelompok; medali per kelompok disembunyikan bila sakelar hasil lomba dimatikan.

## 46. Hapus akun lebih aman (v2.6.0)
- **Pratinjau dampak** sebelum menghapus (menu Akun & Berkas → Hapus): jumlah akun, atlet tanpa hasil resmi, pendaftaran nomor per musim, posisi start list, pengajuan, dan berkas yang **akan dihapus permanen**; serta atlet yang **disimpan sebagai arsip**, hasil resmi, rekor, klasemen, rekap, sertifikat, dan arsip hasil yang **tetap aman**.
- **Cadangan otomatis**: menghapus 5 akun atau lebih membuat salinan database di folder Arsip terlebih dahulu (`Cadangan_SebelumHapusAkun_…`). Bila cadangan gagal, penghapusan dibatalkan.
- **Atlet arsip tersambung lagi**: atlet yang punya hasil resmi disimpan sebagai ARSIP saat akunnya dihapus. Bila didaftarkan ulang (akun baru atau Pendaftaran Manual) dengan **NISN yang sama**, atau **nama + tanggal lahir yang sama** (impor manual: juga nama + sekolah/klub yang sama), data atlet lama dihidupkan kembali sehingga riwayat hasil, rekor, dan BIB tetap menyatu. Ringkasan impor manual menampilkan jumlah atlet yang tersambung.
- Jawaban singkat "apakah data pertandingan hilang bila semua akun sekolah dihapus?": hasil resmi, rekor, klasemen, rekap, sertifikat, dan arsip hasil impor **tidak hilang**. Yang hilang permanen: akun, atlet tanpa hasil resmi, pendaftaran nomor, posisi start list, pengajuan, dan berkas unggahan.

## 47. Buka Event dari Pedoman (v2.6.0)
Super Admin → **Buka Event dari Pedoman** (juga tombol di Event & Nomor Lomba).
1. **Unduh templat Bintang 5** (`pedoman/Template_Pedoman_KRP.docx`). Templat mengikuti 14 hal mendasar Pedoman Pengelolaan Ajang Talenta Puspresnas: penyelenggara & kepanitiaan (SC, OC, tim penyusun pedoman, tim monev), dewan juri (kompetensi, kualifikasi, keterwakilan, pakta integritas), kepesertaan & kelompok, metode & nomor lomba, penilaian, penghargaan, pembiayaan nirlaba, sosialisasi/publikasi/pendataan, mitra & sarana, protes, kesehatan, integritas, keberlanjutan & monev, jadwal, pengesahan, dan lampiran pakta integritas juri. Berisi contoh lengkap 136 nomor KRP.
2. **Isi & unggah** .docx (Word, Google Docs → Unduh .docx, atau LibreOffice). Jangan ubah judul BAB/sub-bab dan judul kolom tabel. Paragraf "Petunjuk:" dan isian "Isi …" diabaikan. Dokumen dibaca di peramban, tidak dikirim mentah ke server.
3. **Periksa**: kelompok, susunan nomor (satu baris boleh "C, D, E, F" + "Putra & Putri", "A s.d. C", "Semua"; nomor acara otomatis), ketentuan Info Lomba (persyaratan, ketentuan lomba, perenang terbaik, penghargaan, pembayaran, protes, kesehatan, ketentuan lain), narahubung & rekening, kelengkapan event, dan **Kesiapan kurasi Bintang 5** (legalitas, SC/OC, ≥5 juri berlisensi dari ≥3 wilayah, penyusun tidak merangkap juri, tujuan & tahapan, penghargaan, nirlaba & sumber dana, kanal publikasi, monev, riwayat, cakupan peserta per tingkat). Data utama bisa disunting langsung; server memeriksa ulang otomatis tanpa menulis.
4. **Terbitkan**: lampirkan PDF pedoman (disarankan, maks 10 MB), pilih **Aktifkan & buka pendaftaran** atau **Simpan sebagai draf**, opsi **Isi Data Kurasi** (isian kosong tidak menimpa) dan **Ganti event dengan kode yang sama** (hanya bila belum ada pendaftar). Kelompok yang rentang kelasnya belum ada di master dibuat otomatis.
- PDF pedoman tampil sebagai tombol **Unduh Pedoman** di Info Lomba dan di Dokumen resmi beranda. Kartu **Lampirkan / ganti PDF pedoman event aktif** untuk event yang sudah berjalan.
- Dokumen bebas (bukan dari templat) tetap dibaca sebisanya: judul BAB satu/dua baris, judul tebal "A. …", tabel butir tanpa baris judul, tanggal "20 Februari 2027", "20–21 Februari 2027", "28/02/2027 jam 17:00". Nomor estafet dilewati (belum didukung).

## 48. Unduh sertifikat sebagai ZIP (pembaruan 4 Desember 2026)
Satu berkas ZIP berisi satu PDF per sertifikat, sehingga mudah dibagikan ke tiap atlet atau sekolah.
- **Super Admin → Sertifikat → Penerbitan**: setiap jenis punya tombol **Unduh ZIP** (satu PDF per penerima) dan **PDF gabungan** (semua dalam satu PDF untuk dicetak). Di jendela **Daftar**, ketik nama/sekolah/klub lalu **Unduh ZIP yang tampil** untuk mengambil sebagian saja (mis. satu sekolah).
- **Nama berkas di dalam ZIP**:
  - Juara: `Nama Penerima - Acara 12 50m Gaya Bebas Putra - SD Kelas 3-4.pdf` (nama + nomor lomba; atlet yang juara di beberapa nomor mendapat satu berkas per nomor).
  - Peserta: `Nama Peserta.pdf`. Bila ada nama kembar, ditambah asal sekolah/klub: `Ahmad Fauzi (SDN Satu).pdf`.
  - Best Swimmer: `Nama - Best Swimmer SD Kelas 3-4 Putra.pdf`; Juara Umum: `Nama Sekolah - Juara Umum 1 Sekolah.pdf`; Pemecah Rekor: `Nama - Rekor <nomor lomba>.pdf`.
  - Karakter yang tidak boleh ada di nama berkas (`/ \ : * ? " < > |`) diganti spasi.
- Nama ZIP: `Sertifikat_Juara_<musim>.zip`, `Sertifikat_Peserta_<musim>.zip`, dan seterusnya. ZIP di atas ±180 MB dipecah otomatis menjadi `_bagian_1`, `_bagian_2`.
- **Akun sekolah/klub → Sertifikat Atlet** dan **halaman publik Sertifikat** (hasil cari): tombol **Unduh semua (ZIP)** mengunduh semua sertifikat yang tampil, termasuk sertifikat unggahan manual.
- Unduh satu sertifikat (tombol Unduh) kini memakai pola nama yang sama.
- ZIP dibuat di peramban; tidak menambah beban server. Sekitar 300 sertifikat selesai dalam beberapa detik di laptop.

## 49. Koreksi isian sertifikat: nama & sekolah salah ketik (v2.6.1)
Super Admin → **Sertifikat** → **Penerbitan** → **Daftar** (jenis mana pun) → ikon **pensil** di baris penerima.
- Ubah **Nama di sertifikat** dan/atau **Asal sekolah/klub**, lalu **Simpan**. Baris diberi tanda **dikoreksi** dan menampilkan data aslinya.
- Koreksi untuk atlet berlaku di **semua sertifikatnya pada event itu** (juara, peserta, best swimmer, rekor). Sertifikat tanpa data atlet (arsip impor lama, juara umum) dikoreksi per sertifikat.
- Pada sertifikat juara yang asalnya "Sekolah / Klub", cukup ubah bagian yang salah; bagian lain tetap.
- Centang **Ganti juga di semua sertifikat yang asalnya "…"** untuk membetulkan nama sekolah/klub yang sama di semua sertifikat event itu sekaligus (koreksi massal).
- **Kembalikan ke data asli** menghapus koreksi perorangan; **Batalkan koreksi massal asal** menghapus koreksi massal untuk semua penerima.
- Yang ikut memakai isian terkoreksi: unduh PDF/ZIP, halaman publik Sertifikat, akun sekolah/klub, dan halaman cek QR. Pencarian publik tetap menemukan nama lama maupun nama baru.
- Yang **tidak** berubah: kode QR & nomor sertifikat (sertifikat yang sudah dicetak tetap sah), data atlet, hasil lomba, start list, dan berkas kurasi. Untuk memperbaiki di semua dokumen sekaligus, ubah biodata di **Rekap & Data Event → Peserta** atau gabungkan nama sekolah di **Data Sekolah**.
- KPI **Isian dikoreksi** di tab Penerbitan menunjukkan jumlah koreksi event itu. Setiap koreksi tercatat di log audit.

## 50. SK Pemenang versi Word (v2.6.2, isi lampiran diperbarui di v2.6.4)
SK Penetapan Pemenang bisa diunduh sebagai **PDF** atau **Word (.docx)**.
- **Kurasi** → tab **Unduh Berkas** → kartu **Berkas 06 SK Penetapan Pemenang** → tombol **PDF** atau **Word**. Paket ZIP berkas kurasi juga berisi versi Word-nya.
- **Dokumen & Logo** → kartu **SK Pemenang** → tombol **PDF** atau **Word**. Berkas tersimpan di folder Dokumen Drive dan bisa diunduh ulang dari riwayat. SK tidak diterbitkan ke web publik.
- Kedua tempat memakai **format resmi yang sama**: kop surat, KEPUTUSAN/NOMOR/TENTANG, Menimbang–Mengingat, diktum KESATU–KELIMA, dan tanda tangan (gambar tanda tangan & cap bila diunggah, format PNG/JPG).
- Identitas (nama lembaga, jabatan & nama pimpinan, nomor SK pemenang, kota & tanggal surat, logo, tanda tangan, cap) diambil dari **Kurasi → Penyelenggara & Ajang**. Bila nama lembaga kosong, dipakai nama kejuaraan dari Pengaturan.
- Setiap lampiran diawali halaman baru dengan kepala lampiran di kanan atas (LAMPIRAN, KEPUTUSAN, NOMOR, TANGGAL, TENTANG), judul di tengah, dan diakhiri tanda tangan.
- **Lampiran I — Daftar Pemenang per Nomor Lomba**: satu tabel bersambung, dikelompokkan per kelompok umur lalu per acara. Kolom: Juara (berwarna medali), Nama peserta, Satuan pendidikan / klub, Kab/Kota, Waktu, No. sertifikat. Juara yang memecahkan rekor diberi tanda REKOR. Baris satu acara tidak terpotong antarhalaman.
- **Lampiran II — Pemecah Rekor Kejuaraan**: per kelompok umur. Kolom: Nomor lomba (dengan jenis kolam), Nama peserta, Satuan pendidikan / klub, Waktu baru, Rekor sebelumnya (waktu, pemegang, tahun; "rekor pertama" bila belum ada), No. sertifikat. Rekor yang dipecahkan lagi di acara yang sama diberi keterangan "kemudian terlampaui". Bila tidak ada rekor terpecahkan, lampiran memuat keterangan itu.
- **Lampiran III — Best Swimmer**: gelar resmi yang sudah dikirim dari menu **Best Swimmer → Kirim gelar**, per kelompok umur (Putra, Putri). Kolom: Kategori, Nama peserta, Satuan pendidikan / klub, Emas, Perak, Perunggu, Poin, No. sertifikat, plus catatan aturan penetapan (urutan emas atau total medali, sesuai pengaturan Best Swimmer). Bila gelar belum dikirim, lampiran memuat petunjuk untuk menetapkannya.
- Nama, satuan pendidikan/klub, dan nomor sertifikat diambil dari daftar sertifikat, jadi **koreksi isian sertifikat** (bagian 49) ikut tampil di SK.
- SK tidak lagi memuat matriks pemenang dan klasemen juara umum. Klasemen tetap tersedia di Rekap, Result Book, dan sertifikat Juara Umum.
- Versi Word bisa disunting bebas (misalnya mengisi nomor SK atau menyesuaikan diktum) sebelum dicetak dan ditandatangani. Kepala tabel berulang di tiap halaman, judul lampiran muncul di panel Navigasi Word, dan nomor halaman ada di kaki halaman.
- Tidak perlu izin Google tambahan maupun pengaturan baru: berkas Word dirakit langsung oleh Apps Script.

## 14. Batasan
- Uji v1.6 dilakukan di simulasi Apps Script (backend 71 cek, tampilan 46 cek, seluruh uji lama lulus), belum di Apps Script sungguhan.
- Hanya nomor perorangan (tanpa estafet), notifikasi hanya lewat email. Tautan WhatsApp dibuka manual oleh admin.
- Jam hanya perkiraan. Atur menit per seri di Jadwal Acara.
- Mengikuti kuota Apps Script (email harian, waktu eksekusi). Berkas maksimal 5 MB.
- Belum diuji pada Sheets, Drive, dan Gmail sungguhan. Uji dengan data contoh sebelum dipakai.

# PRD — Marshall Satriani Portfolio

**Project:** Personal Developer Portfolio  
**Owner:** Marshall Satriani Faturachman  
**Role Target:** Fullstack Developer  
**Status:** Planning — Awaiting Approval  
**Design Direction:** Cyberpunk  
**Technology:** HTML5, CSS3, Vanilla JavaScript  
**Animation Level:** Moderate  
**Initial Release:** Static website

---

## 1. Project Overview

Website personal portfolio untuk menampilkan profil profesional, kemampuan teknis, pengalaman, dan proyek yang telah dikerjakan oleh Marshall Satriani Faturachman sebagai Fullstack Developer.

Website berfungsi sebagai media personal branding dan pendukung pencarian kerja. Konten harus menggambarkan pengalaman serta kemampuan yang benar-benar dimiliki.

## 2. Project Objectives

- Membangun personal branding profesional.
- Menampilkan kemampuan web development secara jujur dan terstruktur.
- Memperlihatkan proyek nyata beserta kontribusi dan teknologi yang digunakan.
- Menampilkan pendidikan, pengalaman magang, dan aktivitas organisasi yang relevan.
- Memudahkan recruiter atau pengunjung menghubungi pemilik portofolio.

## 3. Target Audience

- Recruiter dan HR.
- Perusahaan teknologi.
- Software Developer.
- Calon klien.
- Komunitas teknologi.

## 4. Target User Experience

Pengunjung harus dapat:
- Memahami identitas dan fokus profesional pemilik dalam beberapa detik.
- Menjelajahi bagian profil, skills, projects, dan experience dengan mudah.
- Memahami kontribusi pemilik pada setiap proyek.
- Membuka tautan kontak dan tautan eksternal yang tersedia.
- Mengakses website dengan nyaman melalui desktop, tablet, dan mobile.

## 5. Website Sections

### 5.1 Navbar
- Identitas berupa nama atau monogram.
- Tautan ke section utama: Home, About, Skills, Projects, Experience, Contact.
- Navigasi menuju section yang sesuai.
- Mobile navigation yang dapat dibuka dan ditutup.
- CTA Contact.
- Status aktif atau indikator section boleh ditambahkan jika tidak mengganggu.

**Acceptance criteria:**
- Semua tautan navigasi mengarah ke target yang benar.
- Mobile menu berfungsi dengan keyboard dan pointer.
- Menu tidak menutupi konten secara tidak semestinya.
- Focus state dan status menu dapat dipahami pengguna keyboard dan assistive technology.

### 5.2 Hero Section
- Nama: Marshall Satriani Faturachman.
- Role: Fullstack Developer.
- Deskripsi singkat yang profesional dan faktual.
- CTA View Projects.
- CTA Contact Me.
- Elemen visual cyberpunk yang mendukung identitas developer, bukan mengalahkan keterbacaan konten.

**Acceptance criteria:**
- Nama, role, dan pengantar terlihat jelas pada tampilan awal.
- CTA menuju section atau tautan yang benar.
- Teks tetap terbaca pada layar kecil.
- Visual hero tidak menghalangi CTA atau mengurangi keterbacaan.

### 5.3 About Me
- Profil singkat.
- Latar belakang pendidikan Sistem Informasi, Universitas Widyatama.
- Ketertarikan pada web development.
- Ringkasan pendekatan dan pengalaman mengembangkan aplikasi.

**Acceptance criteria:**
- Informasi sesuai riwayat asli.
- Tidak ada klaim pengalaman atau pencapaian yang belum terverifikasi.

### 5.4 Technical Skills
Kelompokkan kemampuan berdasarkan kategori:
- Frontend.
- Backend.
- Database.
- Development tools dan environment.

Tampilkan hanya teknologi yang benar-benar dipahami dan dapat dijelaskan saat wawancara. Tingkat kemampuan tidak boleh dilebih-lebihkan. Git dan GitHub tidak perlu dicantumkan sebagai skill inti jika belum dikuasai; tautan profil GitHub dapat ditampilkan sebagai tautan eksternal apabila sudah siap.

### 5.5 Projects
Project yang direncanakan untuk ditampilkan:
- Sistem Inventory Bibit Kelapa Sawit.
- Website Perpustakaan.
- Project berbasis Laravel.

Setiap project sebaiknya menampilkan:
- Nama dan ringkasan project.
- Masalah atau kebutuhan yang ditangani.
- Peran dan kontribusi pribadi.
- Fitur utama.
- Teknologi yang digunakan.
- Screenshot yang relevan.
- Link demo atau repository hanya jika tersedia dan dapat diakses.

**Acceptance criteria:**
- Kontribusi individu dibedakan dari pekerjaan tim.
- Teknologi dan fitur sesuai implementasi sebenarnya.
- Link yang tidak tersedia tidak dibuat-buat.
- Screenshot tidak menampilkan data sensitif.

### 5.6 Experience
- Pengalaman magang di Sekretariat DPRD Provinsi Jawa Barat.
- Pengalaman organisasi himpunan mahasiswa, Departemen Kominfo.
- Tampilkan periode, posisi, dan tanggung jawab secara ringkas jika datanya tersedia.

### 5.7 Contact
- Email.
- LinkedIn.
- GitHub jika profil siap ditampilkan.
- CTA untuk menghubungi pemilik.

**Acceptance criteria:**
- Email menggunakan alamat yang benar.
- Tautan eksternal mengarah ke profil yang benar.
- Tidak ada tombol kontak yang hanya bersifat dekoratif.

## 6. Design Direction — Cyberpunk

### 6.1 Visual Identity
- Dark-first interface dengan latar utama deep black atau near-black.
- Neon cyan sebagai aksen utama.
- Electric purple/violet sebagai aksen sekunder.
- Magenta atau warna kontras tambahan hanya sebagai aksen terbatas.
- Typography modern, tegas, dan mudah dibaca; gunakan font display seperlunya untuk heading dan font yang nyaman untuk body.
- Grid, garis teknis, panel, border, glow, dan detail futuristik dapat digunakan secara selektif.
- Gunakan visual hierarchy dan whitespace agar website tetap terlihat profesional.
- Warna dan elemen dekoratif tidak boleh mengurangi kontras teks.


### 6.2 Design Principles
- Cyberpunk menjadi identitas visual, bukan alasan untuk memenuhi layar dengan efek neon.
- Prioritaskan keterbacaan dan hierarki informasi.
- Hindari terlalu banyak glow, gradient, efek glitch, dan dekorasi bergerak.
- Gunakan komponen visual yang konsisten.
- Jangan mengorbankan performa demi efek visual.
- Hindari visual yang terlalu menyerupai dashboard admin; website tetap merupakan personal portfolio.
- Gunakan accent color untuk menyorot elemen penting, bukan seluruh teks.
- Desain desktop menjadi titik awal eksplorasi, tetapi layout harus adaptif untuk mobile.

### 6.3 Animation — Moderate
Animasi yang diperbolehkan:
- Smooth scrolling untuk navigasi section, bila tidak mengganggu reduced-motion.
- Reveal sederhana ketika section masuk viewport.
- Hover dan focus transition pada tombol, tautan, dan kartu.
- Transisi mobile navigation.
- Micro-interactions yang memberi umpan balik.
- Entrance animation singkat pada hero jika mendukung hierarchy dan tidak menunda akses ke konten.

Batasan:
- Hindari animasi terus-menerus yang mengganggu.
- Hindari parallax berat dan efek yang menyebabkan layout bergeser.
- Hindari animasi yang membuat teks sulit dibaca atau interaksi tertunda.
- Hormati preferensi `prefers-reduced-motion`.
- Konten utama harus tetap dapat diakses jika animasi tidak berjalan.
- Utamakan opacity dan transform untuk motion sederhana.
- Jangan menambahkan glitch animation secara terus-menerus; jika digunakan, harus singkat dan terbatas.

### 6.4 Design Tokens (Initial Direction)
Nilai final akan ditentukan dan diuji pada tahap Design System. Arah awal:
- Background: deep black / near-black.
- Surface: dark blue-gray atau charcoal.
- Primary accent: neon cyan.
- Secondary accent: electric purple/violet.
- Optional accent: magenta dalam penggunaan terbatas.
- Text: off-white untuk primary dan muted gray untuk secondary.
- Border: subtle dark surface border, dengan accent border untuk state tertentu.
- Glow: restrained, digunakan pada focus/hover/selected state.

Jangan menganggap contoh arah warna di atas sebagai token final sebelum review visual.

## 7. Technical Requirements

- HTML5 semantic.
- CSS3 tanpa Tailwind CSS.
- Vanilla JavaScript tanpa framework frontend.
- Pisahkan HTML, CSS, dan JavaScript.
- Gunakan ES Modules untuk JavaScript modular.
- Tidak menambahkan dependency tanpa alasan dan persetujuan.
- Website tahap awal berupa portfolio statis; backend dan database tidak diperlukan kecuali kebutuhan baru disepakati.
- Jalankan melalui local development server selama pengembangan dan pengujian.

## 8. Non-Functional Requirements

- Responsive untuk desktop, tablet, dan mobile.
- Performance yang baik dan aset dioptimalkan.
- Struktur kode mudah dibaca dan dipelihara.
- Accessibility dasar: semantic HTML, alt text, keyboard access, focus state, dan kontras warna.
- SEO dasar: title, meta description, heading terstruktur, dan metadata yang relevan.
- Tidak ada tautan atau tombol yang rusak.
- Tidak ada error JavaScript yang belum ditangani.
- Motion tidak boleh menjadi syarat untuk mengakses informasi atau menggunakan fitur.

## 9. Project Constraints

- Informasi harus berdasarkan pengalaman dan project asli.
- Tidak mengarang skill, pengalaman, peran, angka, maupun pencapaian.
- Tidak menampilkan informasi pribadi yang tidak diperlukan.
- Tidak membuat fitur berlebihan.
- Hindari dependency yang tidak diperlukan.
- Perubahan terhadap keputusan desain, stack, atau struktur harus dibahas sebelum diterapkan.
- Jangan mulai coding sebelum dokumen perencanaan disetujui.

## 10. Success Criteria

Project dianggap siap dipublikasikan ketika:
- Seluruh section utama tersedia dan memiliki konten yang telah diverifikasi.
- Navigasi dan CTA berfungsi.
- Tampilan responsive pada ukuran layar utama.
- Animasi berjalan wajar dan menghormati reduced-motion.
- Tidak ada tautan rusak atau error console yang diketahui.
- Informasi project menjelaskan peran dan kontribusi secara akurat.
- Website dapat dijalankan dan dipublikasikan dengan dokumentasi yang memadai.
- Visual Cyberpunk konsisten, tetapi tetap profesional dan readable.

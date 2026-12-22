/**
 * Satu sumber konten portofolio Tugas 2 (Pengembangan Portofolio, Prodi SI).
 *
 * Susunan mengikuti Template Baku Prodi SI:
 * 01 Sampul · 02 Profil + Matriks Kompetensi · 03 Karya PB · 04 Studi Kasus CB · 05 Sertifikasi · 06 Kontak
 *
 * Teks di dalam [kurung siku] WAJIB diganti dengan data asli.
 * Jangan isi metrik yang tidak benar-benar terukur.
 */

export type TabId = "beranda" | "profil" | "pb" | "cb" | "penutup";
export type NavIcon = "beranda" | "profil" | "pb" | "cb" | "daun";

export interface PageInfo {
  href: string;
  code: string;
  title: string;
  tab: TabId;
}

export const PAGES: PageInfo[] = [
  { href: "/", code: "01", title: "Beranda", tab: "beranda" },
  { href: "/profil", code: "02", title: "Profil & Kompetensi", tab: "profil" },
  { href: "/karya-pb", code: "03", title: "Karya Project Based", tab: "pb" },
  { href: "/studi-kasus-cb", code: "04", title: "Studi Kasus Case Based", tab: "cb" },
  { href: "/sertifikasi", code: "05", title: "Sertifikasi", tab: "penutup" },
  { href: "/kontak", code: "06", title: "Kontak", tab: "penutup" },
];

export interface NavItem {
  id: TabId;
  label: string;
  icon: NavIcon;
  href: string;
  /** Jika ada, ikon membuka menu pilihan, bukan langsung pindah halaman. */
  menu?: { label: string; description: string; href: string }[];
}

/** Lima ikon = lima bagian template. */
export const NAV_ITEMS: NavItem[] = [
  { id: "beranda", label: "Beranda", icon: "beranda", href: "/" },
  { id: "profil", label: "Profil", icon: "profil", href: "/profil" },
  { id: "pb", label: "Karya PB", icon: "pb", href: "/karya-pb" },
  { id: "cb", label: "Studi Kasus CB", icon: "cb", href: "/studi-kasus-cb" },
  {
    id: "penutup",
    label: "Kontak",
    icon: "daun",
    href: "/kontak",
    menu: [
      { label: "Sertifikasi", description: "Sertifikat pelatihan dan kegiatan", href: "/sertifikasi" },
      { label: "Kontak", description: "Email, LinkedIn, GitHub", href: "/kontak" },
    ],
  },
];

export const PROFILE = {
  fullName: "Yayang Sahidan",
  shortName: "Sahid",
  program: "Prodi Sistem Informasi",
  campus: "ITB STIKOM Bali",
  location: "Denpasar, Bali",
  role: "Frontend Developer & UI Designer",
  /** Template Halaman 01: satu kalimat nilai jual. */
  tagline: "Mahasiswa Sistem Informasi yang membangun website dan prototipe UI.",
  portfolioYear: "2026",
  profileImage: "/images/profile-split.jpg",
  batikNote: "Batik Patrakomala, motif bunga batik khas Bandung",
  /** Alasan palet 60-30-10 (dari kain batik), ditampilkan di Beranda. */
  paletteNote: "Palet dari kain batik: latar gelap kain, koral bunga, hijau daun",
  /** Pilar 3: asal bentuk 5 ikon navigasi. */
  iconNote: "Ikon navigasi dari ornamen Patrakomala: bunga, kelopak, kuncup, benang sari, dan daun",
  /** Template Blok A: ringkasan eksekutif 3–4 kalimat. */
  executiveSummary: [
    "Saya mahasiswa Sistem Informasi di ITB STIKOM Bali.",
    "Saya berfokus pada frontend development dan UI design.",
    "Saya membangun website dan prototipe UI, termasuk website galeri untuk Uswa JMD Art.",
    "Saya berbasis di Denpasar, Bali.",
  ],
  contactStatus: "Terbuka untuk proyek frontend dan UI design.",
  /** Kanal repositori (template): kode sumber website portofolio ini. */
  repository: { display: "github.com/YayangSahidan/tugas_portfolio_dua", href: "https://github.com/YayangSahidan/tugas_portfolio_dua" },
  contacts: {
    email: { label: "Email", display: "yayangsahidan08@gmail.com", href: "mailto:yayangsahidan08@gmail.com" },
    linkedin: { label: "LinkedIn", display: "linkedin.com/in/Yayangsahidan", href: "https://www.linkedin.com/in/Yayangsahidan" },
    github: { label: "GitHub", display: "github.com/YayangSahidan", href: "https://github.com/YayangSahidan" },
  },
};

/**
 * Matriks kompetensi (Blok B1 dan B2 template). Tanpa bar persentase:
 * template melarang grafik seperti "80% HTML".
 */
export const COMPETENCY = [
  {
    title: "Technical",
    icon: "pb" as NavIcon,
    groups: [
      { label: "Bahasa & framework", items: ["HTML & CSS", "JavaScript", "React / Next.js", "Three.js", "Java (Swing)"] },
      { label: "Tools", items: ["Git & GitHub", "VS Code", "Chrome DevTools", "PageSpeed Insights", "MySQL", "NetBeans"] },
    ],
  },
  {
    title: "Analytical & Design",
    icon: "cb" as NavIcon,
    groups: [
      { label: "Desain antarmuka", items: ["Figma", "Prototyping", "Canva"] },
      { label: "Analisis sistem", items: ["UML Use Case", "ERD notasi Chen", "Black box testing", "Evaluasi heuristik"] },
    ],
  },
];

export interface CaseArtifact {
  /** Kosongkan selama gambar belum ada; kartu tempat gambar akan tampil. */
  src?: string;
  width?: number;
  height?: number;
  figure: string;
  placeholder: string;
  caption: string;
  /** Artefak berupa tabel HTML (bukan gambar), mis. rancangan skenario uji. */
  table?: { columns: string[]; rows: string[][] };
}

export interface CaseStudy {
  /** Anchor halaman, mis. "pb-1". */
  id: string;
  kind: "PB" | "CB";
  badge: string;
  title: string;
  course: string;
  year: string;
  role: string;
  toolsLabel: string;
  tools: string[];
  /** S: 3 kalimat padat. */
  situation: string;
  /** T: tanggung jawab spesifik dan target. */
  task: string;
  /** A: 3 poin kata kerja aktif, diawali kata kunci tebal. */
  actions: { lead: string; text: string }[];
  /** R: kartu KPI terukur. */
  results: { value: string; label: string }[];
  artifacts: [CaseArtifact, CaseArtifact];
  repo: { label: string; href?: string };
  /** Tautan dokumen pendukung, tampil sebelum tombol repo. */
  extraLinks?: { label: string; href: string }[];
  /** Catatan kejujuran (keterbatasan), tampil di bawah tombol tautan. */
  note?: string;
}

export const CASE_PB: CaseStudy = {
  id: "pb-1",
  kind: "PB",
  badge: "PROJECT BASED · 01",
  title: "SIKOM: Sistem Informasi Manajemen Kegiatan dan Organisasi Mahasiswa",
  course: "Rekayasa Perangkat Lunak",
  year: "2025",
  role: "Perancang Use Case & ERD, tim 6 orang",
  toolsLabel: "Teknik & tools",
  tools: ["UML Use Case", "ERD notasi Chen", "MySQL (tim)"],
  situation:
    "Organisasi mahasiswa masih mengelola pendaftaran anggota dan kegiatan lewat formulir kertas atau Google Form yang tidak terintegrasi. Data anggota, kegiatan, iuran, dan laporan tersimpan terpisah, sehingga pengurus sulit memantau kegiatan. Pihak kampus juga membutuhkan laporan kegiatan dan keuangan organisasi yang tersusun dan akuntabel.",
  task: "Dalam tim penyusun Dokumen Perancangan Perangkat Lunak (DPPL) SIKOM, saya bertanggung jawab memodelkan kebutuhan fungsional dan struktur data. Targetnya: use case yang memetakan peran setiap pengguna, dan ERD yang menjadi dasar basis data.",
  actions: [
    { lead: "Memetakan", text: "3 aktor (Mahasiswa, Pengurus Organisasi, Pihak Kampus) ke 9 use case, lengkap dengan relasi «include» dan «extend»." },
    { lead: "Merancang", text: "ERD notasi Chen dengan 9 entitas dan 12 relasi, termasuk 6 relasi banyak-ke-banyak (M:N) seperti Mahasiswa mendaftar Kegiatan." },
    { lead: "Menetapkan", text: "atribut kunci tiap entitas (NIM, IdOrganisasi, IdKegiatan, dan lainnya) sebagai dasar normalisasi tabel." },
    { lead: "Merevisi", text: "use case dan ERD pada 2026 agar selaras dengan DPPL dan skema SQL: arah «extend» dibetulkan, aktor Anggota ditambahkan, foreign key dikeluarkan dari atribut, dan Transaksi dijadikan entitas." },
  ],
  results: [
    { value: "11", label: "use case untuk 4 aktor (revisi dari 9 use case)" },
    { value: "15", label: "relasi pada ERD 10 entitas (revisi dari 12 relasi)" },
    { value: "13", label: "tabel MySQL yang dibangun tim dari ERD" },
  ],
  artifacts: [
    {
      src: "/images/pb/usecase-sikom-revisi.png",
      width: 2400,
      height: 1760,
      figure: "Gambar 1.1",
      placeholder: "Use Case Diagram",
      caption: "Use case SIKOM versi revisi 2026: 4 aktor dan 11 use case, arah «extend» dibetulkan, aktor Anggota ditambahkan",
    },
    {
      src: "/images/pb/erd-sikom-revisi.png",
      width: 3280,
      height: 2180,
      figure: "Gambar 1.2",
      placeholder: "Skema ERD",
      caption: "ERD SIKOM notasi Chen versi revisi 2026: 10 entitas dan 15 relasi, diselaraskan dengan deskripsi entitas DPPL dan skema SQL tim",
    },
  ],
  repo: {
    label: "Buka dokumen DPPL",
    href: "https://docs.google.com/document/d/1zhdI4pWDMh3uE-1j3YJ0OzRKeHc0AoRo/edit?usp=sharing&ouid=108257642262045535522&rtpof=true&sd=true",
  },
};

export const CASE_CB: CaseStudy = {
  id: "cb-1",
  kind: "CB",
  badge: "CASE BASED · 01",
  title: "SILFA: Sistem Informasi Pelaporan Kerusakan Fasilitas Kampus",
  course: "Analisis dan Perancangan Sistem",
  year: "2025",
  role: "UI Designer, tim 6 orang",
  toolsLabel: "Teknik & tools",
  tools: ["Prototipe UI", "Activity Diagram (tim)", "Matriks keterlacakan"],
  situation:
    "Laporan kerusakan fasilitas kampus masih disampaikan secara manual, sehingga data berisiko hilang dan informasi yang diterima bagian Sarana dan Prasarana (Sarpras) kurang tepat. Penanganan satu laporan melibatkan lima pihak: pelapor, Sarpras, Kepala Sarpras, teknisi, dan admin kampus. Tanpa sistem terpadu, progres perbaikan sulit dipantau dan hasilnya tidak tersimpan sebagai arsip.",
  task: "Dalam tim 6 orang, saya bertanggung jawab merancang antarmuka SILFA. Targetnya: menerjemahkan alur laporan lima aktor, dari pengajuan sampai verifikasi dan perbaikan, ke dalam layar yang sesuai peran masing-masing.",
  actions: [
    { lead: "Merancang", text: "11 layar prototipe untuk 5 aktor, mengikuti urutan alur di sequence diagram tim: lapor, teruskan, verifikasi, perbaikan." },
    { lead: "Menerjemahkan", text: "titik keputusan alur ke dalam UI: tombol Kirim untuk Sarpras, Terima/Tolak untuk Kepala Sarpras, dan Terima/Menunggu untuk teknisi." },
    { lead: "Menyediakan", text: "bukti di setiap tahap: unggah foto pada form pelaporan, serta tanggal, biaya, dan foto pada form bukti perbaikan teknisi." },
    { lead: "Mengevaluasi", text: "pada 2026 kesesuaian 11 layar terhadap 7 kelompok kebutuhan fungsional dengan matriks keterlacakan, lalu mencatat celahnya." },
  ],
  results: [
    { value: "11", label: "layar prototipe untuk 5 aktor" },
    { value: "7/7", label: "kelompok kebutuhan fungsional punya layar" },
    { value: "5", label: "celah tercatat untuk iterasi berikutnya" },
  ],
  artifacts: [
    {
      src: "/images/cb/silfa-alur-prototipe.png",
      width: 2400,
      height: 1609,
      figure: "Gambar 2.1",
      placeholder: "Alur laporan dalam prototipe",
      caption: "Alur laporan SILFA dalam 4 layar prototipe: pelapor mengirim, Sarpras meneruskan, Kepala Sarpras memverifikasi, teknisi mengunggah bukti",
    },
    {
      src: "/images/cb/silfa-matriks-keterlacakan.png",
      width: 2400,
      height: 864,
      figure: "Gambar 2.2",
      placeholder: "Matriks keterlacakan",
      caption: "Matriks keterlacakan 7 kelompok kebutuhan fungsional terhadap 11 layar (disusun 2026): 2 terpenuhi penuh, 5 dengan celah",
    },
  ],
  repo: {
    label: "Buka dokumen Tugas APS",
    href: "https://docs.google.com/document/d/1NBoGIK2r9CRp41Hh5z1VOx_wDSeO2aEl/edit?usp=share_link&ouid=108257642262045535522&rtpof=true&sd=true",
  },
};

/** PB-2: dua dokumen tugas RPL individu (Maret dan Mei 2025). Skenario uji belum dijalankan. */
/** PB-2: UAS Pemrograman Berorientasi Objek (Januari 2026), direvisi dan diuji ulang Desember 2026. */
export const CASE_PB2: CaseStudy = {
  id: "pb-2",
  kind: "PB",
  badge: "PROJECT BASED · 02",
  title: "Aplikasi Desktop Data Mata Kuliah (Java Swing + MySQL)",
  course: "Pemrograman Berorientasi Objek",
  year: "2026",
  role: "Programmer, individu",
  toolsLabel: "Teknik & tools",
  tools: ["Java Swing", "MySQL (JDBC)", "NetBeans"],
  situation:
    "Untuk UAS Pemrograman Berorientasi Objek (Januari 2026), saya membangun aplikasi desktop Java yang mengelola data mata kuliah di database MySQL db_akademik: kode, nama, SKS, dan semester. Saat dievaluasi ulang pada Desember 2026, versi UAS punya 3 masalah: JAR hasil build tidak membuka jendela karena method main() kosong, aplikasi berhenti dengan NullPointerException saat database mati, dan semua query SQL bercampur di kelas form.",
  task: "Secara individu, saya membuat fitur tampil, cari, tambah, edit, dan hapus data. Target revisi: aplikasi terbuka dari JAR, tidak berhenti mendadak saat database mati, kode dipisah sesuai prinsip OOP, dan setiap fitur terbukti lewat uji ke database nyata.",
  actions: [
    { lead: "Membangun", text: "form Swing di NetBeans dengan 5 fungsi: tampil, cari sambil mengetik, tambah, edit, dan hapus dengan konfirmasi (Gambar 3.1)." },
    { lead: "Mengamankan", text: "semua query dengan PreparedStatement, sehingga input seperti ' OR '1'='1 dibaca sebagai teks, bukan perintah SQL." },
    { lead: "Memisahkan", text: "kode menjadi 3 lapisan: form untuk tampilan, model MataKuliah untuk aturan validasi, dan MataKuliahDAO untuk semua SQL." },
    { lead: "Menguji", text: "14 skenario fungsional ke database nyata, termasuk Kode MK dobel, SKS di luar 1 sampai 6, dan tanda kutip pada nama (Gambar 3.2)." },
  ],
  results: [
    { value: "14/14", label: "skenario uji fungsional lulus (database nyata, Des 2026)" },
    { value: "5", label: "fungsi: tampil, cari, tambah, edit, hapus" },
    { value: "3", label: "lapisan kode terpisah: form, model, DAO (sebelumnya 1 kelas)" },
  ],
  artifacts: [
    {
      src: "/images/pb/pbo-data-matakuliah.png",
      width: 1002,
      height: 762,
      figure: "Gambar 3.1",
      placeholder: "Tampilan aplikasi",
      caption: "Form Data Mata Kuliah saat dijalankan, berisi 8 baris data contoh fiktif (kode CTH)",
    },
    {
      figure: "Gambar 3.2",
      placeholder: "Tabel hasil uji",
      caption: "Hasil 14 skenario uji fungsional pada database MariaDB (22 Des 2026). Data uji dihapus lagi setelah pengujian.",
      table: {
        columns: ["No", "Butir uji", "Kondisi uji", "Hasil yang diharapkan", "Hasil"],
        rows: [["1", "Tampil data", "Buka aplikasi setelah impor SQL", "8 baris data contoh tampil urut kode", "Lulus"], ["2", "Pencarian", "Kata kunci \"basis\" (huruf kecil)", "1 hasil: CTH201 Basis Data", "Lulus"], ["3", "Pencarian", "Kata kunci kode \"CTH3\"", "2 hasil semester 3", "Lulus"], ["4", "Tambah data", "Kode UJI01, SKS 3, semester 5", "Data tersimpan dan bisa dicari", "Lulus"], ["5", "Tambah data", "Kode UJI01 dimasukkan lagi", "Ditolak: \"Kode MK UJI01 sudah dipakai\"", "Lulus"], ["6", "Validasi", "SKS diisi \"tiga\"", "Ditolak: SKS harus berupa angka", "Lulus"], ["7", "Validasi", "SKS 0 dan SKS 7", "Ditolak: SKS harus 1 sampai 6", "Lulus"], ["8", "Validasi", "Semester 9", "Ditolak: Semester harus 1 sampai 8", "Lulus"], ["9", "Validasi", "Kode 11 karakter", "Ditolak: Kode MK maksimal 10 karakter", "Lulus"], ["10", "Validasi", "Nama MK hanya spasi", "Ditolak: Nama MK wajib diisi", "Lulus"], ["11", "Edit data", "UJI01: nama baru, SKS 2, semester 6", "Perubahan tersimpan", "Lulus"], ["12", "Keamanan input", "Pencarian ' OR '1'='1", "Dibaca sebagai teks: 0 hasil", "Lulus"], ["13", "Keamanan input", "Nama MK berisi tanda kutip (Jum'at)", "Tersimpan apa adanya", "Lulus"], ["14", "Hapus data", "Hapus UJI01 dan UJI03", "Data hilang, data contoh tetap 8", "Lulus"]],
      },
    },
  ],
  repo: { label: "Lihat repositori GitHub", href: "https://github.com/YayangSahidan/uas-pbo-matakuliah" },
  note: "Catatan: versi UAS (Januari 2026) belum memisahkan model dan DAO. Perbaikan dilakukan Desember 2026 dan dicatat di README repositori.",
};

/** CB-2: Kerja Praktek di The Mesa Bali (laporan KP, Desember 2026). Rancangan belum diimplementasikan. */
export const CASE_CB2: CaseStudy = {
  id: "cb-2",
  kind: "CB",
  badge: "CASE BASED · 02",
  title: "Redesain Antarmuka Beranda & Menu themesabali.com",
  course: "Kerja Praktek",
  year: "2026",
  role: "IT Trainee divisi IT The Mesa Bali, individu",
  toolsLabel: "Teknik & tools",
  tools: ["Evaluasi Heuristik", "PageSpeed Insights", "Figma"],
  situation:
    "themesabali.com adalah situs informasi utama The Mesa Bali, bar-club di Berawa, Canggu. Observasi 14 Desember 2026: Beranda seluler memuat 38,1 MB (35,9 MB gambar), poster 2.250 px tampil 277 px, dan 0 dari 23 gambar memakai lazy loading. Skor Performance seluler PageSpeed Insights 42. CSS punya 13 aturan animasi, tetapi 0 berjalan saat digulir. Tombol FOOD MENU dan DRINKS MENU membuka satu folder Google Drive berisi 3 PDF, 18 halaman.",
  task: "Sebagai IT Trainee di divisi IT, saya menganalisis halaman Beranda dan Menu, lalu merancang ulang antarmukanya sebagai prototipe Figma. Batasan: tanpa implementasi ke situs yang berjalan. Alur reservasi meja, Megatix, dan backend berada di luar ruang lingkup.",
  actions: [
    { lead: "Mengukur", text: "Beranda dengan skrip Console Chrome DevTools (emulasi 375 px) dan PageSpeed Insights." },
    { lead: "Memetakan", text: "7 temuan ke 10 heuristik Nielsen; 3 evaluator menilai keparahan skala 0 sampai 4 secara mandiri." },
    { lead: "Merumuskan", text: "9 kebutuhan rancangan K-01 s.d. K-09, mis. target sentuh minimal 44 px dan gambar WebP + lazy." },
    { lead: "Merancang", text: "wireframe, mockup, dan prototipe Beranda serta Menu ukuran 375 dan 1440 px di Figma." },
  ],
  results: [
    { value: "6,6×", label: "tinggi mockup Beranda seluler per layar, turun dari 14× (5.384 vs 11.707 px)" },
    { value: "0 PDF", label: "menu tampil sebagai teks di rancangan: 6 kategori Food, 8 kategori Drinks" },
    { value: "9", label: "kebutuhan rancangan K-01 s.d. K-09 dari temuan terukur" },
  ],
  artifacts: [
    {
      src: "/images/cb/mesa-menu-google-drive.png",
      width: 1058,
      height: 249,
      figure: "Gambar 4.1",
      placeholder: "Kondisi awal halaman Menu",
      caption: "Kondisi awal (14 Des 2026): tombol FOOD dan DRINKS MENU membuka satu folder Google Drive berisi 3 berkas PDF. Sumber: Laporan KP, Gambar L.4",
    },
    {
      src: "/images/cb/mesa-menu-mockup.png",
      width: 1440,
      height: 584,
      figure: "Gambar 4.2",
      placeholder: "Mockup halaman Menu",
      caption: "Mockup halaman Menu desktop 1440 px: tab Food/Drinks dan navigasi 6 kategori, isi menu tampil sebagai teks. Sumber: potongan Laporan KP, Gambar 4.5",
    },
  ],
  extraLinks: [
    {
      label: "Buka laporan KP",
      href: "https://drive.google.com/file/d/1GTmVnhl98lVbAR8-L7c5SLWrwHVag0m-/view?usp=share_link",
    },
  ],
  repo: {
    label: "Buka prototipe Figma",
    href: "https://www.figma.com/proto/0YAPqinQcn5IFtapw3H3tJ/Untitled?node-id=39-3532&p=f&t=6P708zvTLVH6gVLj-1&scaling=min-zoom&content-scaling=fixed&pageid=2%3A3&starting-point-node-id=42%3A6592&show-proto-sidebar=1",
  },
  note: "Catatan: rancangan belum diimplementasikan, jadi dampak ke ukuran halaman dan waktu muat belum diukur.",
};

/** Urutan tampil: minimal 2 PB dan 2 CB (syarat tugas). */
export const CASES_PB: CaseStudy[] = [CASE_PB, CASE_PB2];
export const CASES_CB: CaseStudy[] = [CASE_CB, CASE_CB2];

/** 05 · Sertifikasi. Hanya sertifikat yang filenya ada dan relevan dengan Sistem Informasi. */
export interface Certification {
  title: string;
  issuer: string;
  date: string;
  credential?: string;
  detail?: string;
  src: string;
  width: number;
  height: number;
}

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Certificate in Supply Chain Associate",
    issuer: "Logical Operations",
    date: "12 Februari 2026",
    credential: "Credential ID 181045027",
    src: "/images/sertifikat/sertif-supply-chain.jpg",
    width: 1400,
    height: 1082,
  },
  {
    title: "Project Integration Methodology of Excellence",
    issuer: "Logical Operations",
    date: "14 Agustus 2025",
    src: "/images/sertifikat/sertif-pime.jpg",
    width: 1400,
    height: 1082,
  },
  {
    title: "Applied Microsoft Office",
    issuer: "Trust Training Partners (Microsoft Partner), bersama ITB STIKOM Bali",
    date: "6 Oktober 2024",
    credential: "No. 24LJ00462",
    detail: "Skor: Word 2019 90 · Excel 2019 86,67 · PowerPoint 2019 76,67",
    src: "/images/sertifikat/sertif-microsoft-office.jpg",
    width: 1400,
    height: 973,
  },
];

/** Folder Google Drive berisi file asli semua sertifikat (akses: hanya lihat). */
export const CERT_FOLDER = {
  label: "Lihat semua sertifikat di Google Drive",
  href: "https://drive.google.com/drive/folders/1Rl7iP8pLrv6QiJjJ7Ra4q51CH1O5aXZ-?usp=sharing",
};

/** Seminar dan kegiatan kampus yang berkaitan dengan TI (sertifikat partisipasi), tampil sebagai dropdown. */
export interface ActivityCertificate {
  src: string;
  width: number;
  height: number;
  /** Diisi bila satu kegiatan punya lebih dari satu sertifikat. */
  label?: string;
}

export interface Activity {
  name: string;
  role: string;
  organizer: string;
  date: string;
  certificates: ActivityCertificate[];
}

export const ACTIVITIES: Activity[] = [
  { name: "INFINITY PROGRESS 2025: Beyond Limits, Within Reach", role: "Peserta expo", organizer: "UKM PROGRESS ITB STIKOM Bali", date: "26 Okt 2025",
    certificates: [{ src: "/images/sertifikat/kegiatan/infinity-progress-2025.jpg", width: 1400, height: 990 }] },
  { name: "FANTASI 2025 (Fantastic Competition and Seminar HIMAPRODI SI)", role: "Sekretaris panitia & peserta seminar", organizer: "HIMAPRODI Sistem Informasi", date: "20 Mar 2025",
    certificates: [
      { src: "/images/sertifikat/kegiatan/fantasi-2025-sekretaris.jpg", width: 1400, height: 990, label: "Sekretaris panitia" },
      { src: "/images/sertifikat/kegiatan/fantasi-2025-peserta.jpg", width: 1400, height: 990, label: "Peserta seminar" },
    ] },
  { name: "Seminar Nasional CTF Slashroot 8.0: Secure Today Safe Tomorrow", role: "Peserta", organizer: "UKM KSL ITB STIKOM Bali", date: "8 Nov 2024",
    certificates: [{ src: "/images/sertifikat/kegiatan/slashroot-ctf-8.jpg", width: 1400, height: 990 }] },
  { name: "Webinar Tingkat Nasional SYNOFEST", role: "Peserta", organizer: "UKM SYNTAX ITB STIKOM Bali", date: "8–9 Nov 2024",
    certificates: [{ src: "/images/sertifikat/kegiatan/synofest-2024.jpg", width: 1169, height: 827 }] },
  { name: "Seminar Nasional INFINITY 2024: Future Career Paths in the Programming World", role: "Peserta", organizer: "UKM PROGRESS ITB STIKOM Bali", date: "27 Okt 2024",
    certificates: [{ src: "/images/sertifikat/kegiatan/infinity-2024.jpg", width: 1263, height: 893 }] },
  { name: "Mahakarya Multimedia #10: Harmoni Perjalanan Karya", role: "Peserta pameran", organizer: "UKM Multimedia ITB STIKOM Bali", date: "20 Sep 2024",
    certificates: [{ src: "/images/sertifikat/kegiatan/mahakarya-multimedia-10.jpg", width: 1400, height: 990 }] },
  { name: "RADEON#01: Travel Through Time With Technology", role: "Peserta seminar", organizer: "UKM RADE ITB STIKOM Bali", date: "23 Agu 2024",
    certificates: [{ src: "/images/sertifikat/kegiatan/radeon-01.jpg", width: 1263, height: 893 }] },
];

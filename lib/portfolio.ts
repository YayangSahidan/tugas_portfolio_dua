/**
 * Satu sumber konten portofolio Tugas 2 (Pengembangan Portofolio, Prodi SI).
 *
 * Susunan mengikuti Template Baku Prodi SI:
 * 01 Sampul · 02 Profil + Matriks Kompetensi · 03 Karya PB · 04 Studi Kasus CB · 05 Kontak
 * (Halaman Sertifikasi dihapus: belum ada sertifikat yang relevan.)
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
  { href: "/kontak", code: "05", title: "Kontak", tab: "penutup" },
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
  { id: "penutup", label: "Kontak", icon: "daun", href: "/kontak" },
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
      { label: "Bahasa & framework", items: ["HTML & CSS", "JavaScript", "React / Next.js", "Three.js"] },
      { label: "Tools", items: ["Git & GitHub", "VS Code"] },
    ],
  },
  {
    title: "Analytical & Design",
    icon: "cb" as NavIcon,
    groups: [
      { label: "Desain antarmuka", items: ["Figma", "Prototyping", "Canva"] },
      { label: "Analisis sistem", items: ["UML Use Case", "ERD notasi Chen"] },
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
}

export interface CaseStudy {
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
}

export const CASE_PB: CaseStudy = {
  kind: "PB",
  badge: "PROJECT BASED",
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
  kind: "CB",
  badge: "CASE BASED",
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

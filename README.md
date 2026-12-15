# Portofolio Digital Tugas 2 · Yayang Sahidan

Portofolio digital Prodi Sistem Informasi ITB STIKOM Bali (mata kuliah Pengembangan Portofolio),
dengan identitas visual Batik Patrakomala.

## Jalankan di lokal

```bash
pnpm install
pnpm dev
```

Buka http://localhost:3000.

## Mengisi konten

Semua teks dan data ada di satu file: `lib/portfolio.ts`.
Teks di dalam `[kurung siku]` wajib diganti dengan data asli:

- `CASE_PB`: karya Project Based (STAR, metrik, artefak, link repo)
- `CASE_CB`: studi kasus Case Based
- `CERTIFICATIONS`: sertifikat dengan tahun dan nomor kredensial
- `COMPETENCY`: baris "Analisis sistem"

Gambar artefak taruh di `public/images/`, lalu isi `src`, `width`, `height` pada artefak terkait.

## Halaman

| Route | Isi (template Prodi SI) |
|---|---|
| `/` | 01 Sampul & identitas |
| `/profil` | 02 Profil eksekutif & matriks kompetensi |
| `/karya-pb` | 03 Studi kasus Project Based |
| `/studi-kasus-cb` | 04 Studi kasus Case Based |
| `/sertifikasi` | 05 Sertifikasi |
| `/kontak` | 06 Kontak |

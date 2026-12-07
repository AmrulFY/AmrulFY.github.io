# Portfolio: Amrul Fadhil Yofan

Situs portfolio statis dengan Astro 5. Konten proyek ditulis dalam Markdown, dan situs di-deploy otomatis ke GitHub Pages di https://amrulfy.github.io.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # hasil di dist/
npm run preview  # menyajikan dist/ secara lokal
npm run lint     # ESLint
npm run check    # astro check (tipe dan skema konten)
npm run format   # Prettier
```

## Deploy

1. GitHub, Settings, Pages, Source: **GitHub Actions**.
2. Push ke `main`. Workflow `.github/workflows/deploy.yml` membangun situs dan men-deploy-nya ke Pages.
3. Setiap pull request dicek oleh `.github/workflows/ci.yml`: lint, `astro check`, build, cek tautan (lychee), dan Lighthouse CI (ambang di `.lighthouserc.json`).

## Menambah atau mengubah proyek

Satu file per proyek di `src/content/projects/`. Skemanya ada di `src/content.config.ts`.

**Proyek di indeks** (satu baris di "Everything else"):

```yaml
---
title: 'Weather time series forecasting'
year: 2024
kind: 'Dicoding course' # di indeks disingkat jadi Work, Personal, atau Course
status: 'Done'
link: https://github.com/AmrulFY/... # opsional, membuat seluruh baris bisa diklik
---
```

Label di kolom kanan mengikuti jenis tautan: `github.com` jadi "Repo", `huggingface.co` jadi "Model", dan domain lain (aplikasi yang sudah di-deploy) jadi "Demo". Saat di-hover, label berubah jadi nama repo atau model, atau domain demo.

**Proyek unggulan** (studi kasus di "Selected work", dengan route trace):

```yaml
---
title: Judul proyek
year: 2026
kind: Work
status: Production
featured: true
order: 1 # urutan di Selected work
summary: Satu kalimat yang tampil di bawah judul.
stack: [Python, LangGraph, FastAPI]
trace:
  routes: # opsional, hanya jika rute punya percabangan
    - { id: fast, label: Fast path }
    - { id: llm, label: LLM router }
  steps:
    - { label: Question }
    - { label: Agent writes filters, llm: true } # llm: true digambar sebagai kotak
    - label: Router # langkah bercabang, satu label per rute
      variants:
        - { route: fast, label: Slot fast path }
        - { route: llm, label: LLM router, llm: true }
  metrics:
    - at: 3 # nomor langkah yang diukur (mulai dari 1)
      route: fast # opsional, hanya tampil di rute ini
      label: fast path precision
      from: 83% # opsional, nilai awal
      to: 100%
      note: satu baris konteks
      flat: false # true jika hasilnya tidak membaik (warna ink, bukan aksen)
---
Isi Markdown di sini tampil di dalam "Overview" (<details>). Cukup 1 sampai 2 paragraf ringkas.
```

Aturan konten:

- Angka hanya dari dokumen sumber. Jangan menambah angka yang tidak tercatat di sana.
- Teks dalam bahasa Inggris, tanpa em dash atau en dash.
- Nama perusahaan tidak ditampilkan.

## Data situs

`src/data/site.ts` berisi nama, peran, email, tautan, menu navigasi, dan isi Background (riwayat, talks, tools).

## Struktur

```
src/
  assets/ft.png            foto profil, dioptimasi otomatis ke AVIF/WebP
  components/
    Nav.astro              navbar sticky: rute baca (scroll spy) dan tombol tema
    Hero.astro             headline dan foto yang sejajar dengannya
    Portrait.astro         foto hitam putih, bingkai rute, jam Jakarta Selatan
    CaseStudy.astro        proyek unggulan: judul, ringkasan, rute, Overview
    RouteTrace.astro       signature UI: rute request dan angka yang disematkan ke langkahnya
    ProjectIndex.astro     indeks satu baris per proyek
    Background.astro       grid riwayat, talks, tools
    Contact.astro, Footer.astro
  content/projects/*.md    satu file per proyek
  content.config.ts        skema konten (zod)
  data/site.ts             data situs
  layouts/Base.astro       meta, Open Graph, JSON-LD, font, inisialisasi tema
  pages/index.astro, 404.astro
  styles/tokens.css        warna, font, ukuran
  styles/global.css        reset, tipografi, tautan, kepala section
public/  cv.pdf, og.png (1200x630), favicon.svg, robots.txt
```

## Desain

- Font: Hanken Grotesk (teks) dan IBM Plex Mono (label kecil), di-self-host lewat Fontsource.
- Satu warna aksen oranye, mode terang dan gelap.
- Bahasa visual: titik dan garis dari route trace. Lingkaran berarti langkah kode, kotak berarti panggilan LLM. Pola yang sama dipakai di navbar, tombol tema, tautan, Overview, dan foto.
- Semua animasi pendek, tidak berulang, dan dimatikan oleh `prefers-reduced-motion`.

Catatan desain dan plan disimpan lokal di `design/` (tidak di-commit).

## Analytics (opsional)

Nonaktif secara default. Untuk mengaktifkan, buka komentar salah satu snippet di `src/layouts/Base.astro` (Plausible atau GoatCounter) dan isi domain atau kode counter-nya.

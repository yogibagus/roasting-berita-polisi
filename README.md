# 🔥 Roasting Berita Polisi

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Next.js](https://img.shields.io/badge/Next.js-15.5.2-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6.2-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0.0-38B2AC)](https://tailwindcss.com/)

Aplikasi web **open source** yang menampilkan roasting berita terkini seputar kepolisian Indonesia menggunakan Next.js dan Shadcn UI. Dibuat untuk tujuan humor dan kritik sosial yang konstruktif.

## 🌟 Fitur Utama

- 📰 **Berita Polisi**: List berita terkini dari CNN Indonesia API
- 🤖 **AI Roasting**: Generate roasting headlines menggunakan Google Gemini AI
- 🎨 **Modern UI**: Interface yang menarik menggunakan Shadcn UI
- 📱 **Mobile-First**: Responsive design untuk semua ukuran layar
- 🔄 **Real-time**: Auto-sorting berita berdasarkan tanggal terbaru
- 🎭 **State Management**: Context API untuk interaksi yang smooth

## Fitur

- 📰 Menampilkan list berita polisi dari API CNN Indonesia
- 🔥 Generate Roasting Headline menggunakan Gemini AI
- 🎨 UI yang modern dan responsif menggunakan Shadcn UI
- 📱 Mobile-first responsive design dengan optimasi touch
- ⚡ Server-side rendering dengan Next.js
- 🔄 Auto-refresh data setiap jam

## Teknologi yang Digunakan

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Shadcn UI** - Component library
- **CNN Indonesia API** - Data berita
- **Google Gemini AI** - Generate roasting headline

## Struktur Proyek

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── roast/
│       └── [id]/
│           └── page.tsx
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   └── card.tsx
│   ├── NewsCard.tsx
│   ├── NewsList.tsx
│   ├── RoastButton.tsx
│   └── RoastStopper.tsx
├── contexts/
│   └── RoastContext.tsx
├── lib/
│   ├── api.ts
│   ├── gemini.ts
│   └── utils.ts
└── types/
    └── news.ts
```

## Cara Menjalankan

1. Clone repository ini
2. Install dependencies:
   ```bash
   npm install
   ```
3. **Setup Environment Variables** - Buat file `.env.local` untuk API key Gemini:
   ```bash
   # Gemini AI API Key (Required)
   GEMINI_API_KEY=your_gemini_api_key_here
   
   # Next.js Environment Variables (Optional)
   NEXT_PUBLIC_APP_NAME="Roasting Berita Polisi"
   NEXT_PUBLIC_APP_DESCRIPTION="Roasting berita terkini seputar kepolisian Indonesia"
   ```
   
   **⚠️ Important**: Jangan lupa untuk menambahkan `.env.local` ke `.gitignore` agar API key tidak ter-commit ke repository!
   
4. Jalankan development server:
   ```bash
   npm run dev
   ```
5. Buka [http://localhost:3000](http://localhost:3000) di browser

## API

Aplikasi menggunakan API dari:
- **Endpoint**: `https://berita-indo-api-next.vercel.app/api/cnn-news/nasional?search=polisi`
- **Search**: Hardcoded "polisi" untuk mendapatkan berita kepolisian
- **Revalidation**: Setiap 1 jam
- **Sorting**: Berita diurutkan berdasarkan tanggal terbaru
- **Source**: CNN Indonesia

## Komponen

### NewsCard
Komponen untuk menampilkan card berita individual dengan:
- Gambar berita
- Judul berita (clickable link)
- Tanggal publikasi dan sumber berita (CNN Indonesia)
- Snippet konten
- Tombol "Generate Roasting"

### NewsList
Komponen untuk menampilkan grid dari berita dengan responsive layout:
- 1 kolom di mobile (< 640px)
- 2 kolom di tablet (640px - 1024px)
- 3 kolom di desktop (> 1024px)
- Gap yang menyesuaikan ukuran layar

### RoastButton
Komponen tombol untuk generate roasting headline:
- Navigasi ke halaman roasting
- Loading state dengan context global
- Disable tombol lain saat roasting aktif
- Styling yang menarik dengan state berbeda
- Text konsisten di semua ukuran layar
- Touch-friendly dengan padding yang optimal

### RoastStopper
Komponen untuk menghentikan roasting saat halaman roasting dibuka:
- Menggunakan useEffect untuk cleanup
- Tidak merender apapun (invisible component)

## Fitur Roasting

### Generate Roasting Headline
- Menggunakan Google Gemini AI
- Kritik sarkastik dalam bahasa Indonesia slang
- Mendukung rakyat dan mengkritik polisi dengan humor
- Halaman detail dengan berita lengkap dan roasting

### Halaman Roasting (`/roast/[id]`)
- Menampilkan berita lengkap
- Roasting headline yang di-generate AI
- Disclaimer untuk konteks
- Tombol kembali ke beranda

### State Management
- **RoastContext**: Mengelola state global untuk tombol roasting
- **Auto-disable**: Tombol lain otomatis disable saat salah satu roasting aktif
- **Auto-reset**: State reset otomatis saat halaman roasting dibuka

## 🌐 Transparansi & Open Source

Aplikasi ini dibuat dengan prinsip **transparansi total** dan **open source**:

### 📋 Dokumentasi Lengkap
- **CHANGELOG.md**: Semua perubahan dan versi
- **CONTRIBUTING.md**: Panduan berkontribusi
- **SECURITY.md**: Kebijakan keamanan
- **CODE_OF_CONDUCT.md**: Etika komunitas
- **LICENSE**: MIT License untuk kebebasan penggunaan

### 🔍 Source Code Terbuka
- Semua kode tersedia untuk diinspeksi
- Tidak ada backdoor atau kode tersembunyi
- Dependencies yang jelas dan dapat diverifikasi
- Environment variables yang transparan

### 🤝 Komunitas
- Kontribusi dari siapa saja diterima
- Review code yang transparan
- Diskusi terbuka untuk fitur baru
- Bug reports dan security issues diwelcome

### 📊 Monitoring
- Semua API calls dapat diinspeksi
- Error handling yang jelas
- Logs yang informatif (tanpa data sensitif)
- Performance metrics yang transparan

## 📚 Dokumentasi Tambahan

- [CHANGELOG.md](./CHANGELOG.md) - Riwayat perubahan
- [CONTRIBUTING.md](./CONTRIBUTING.md) - Cara berkontribusi
- [SECURITY.md](./SECURITY.md) - Kebijakan keamanan
- [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) - Etika komunitas

## 🚀 Deployment

Aplikasi dapat di-deploy ke berbagai platform:

### Vercel (Recommended)
```bash
npm run build
vercel --prod
```

### Netlify
```bash
npm run build
netlify deploy --prod --dir=out
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 📞 Support & Feedback

- **Issues**: [GitHub Issues](https://github.com/yogibagus/roasting-berita-polisi/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yogibagus/roasting-berita-polisi/discussions)
- **Security**: Email langsung untuk security issues

## 📄 Lisensi

[MIT License](./LICENSE) - Bebas digunakan, dimodifikasi, dan didistribusikan.

---

**🔥 Dibuat dengan ❤️ untuk transparansi dan humor yang konstruktif!**

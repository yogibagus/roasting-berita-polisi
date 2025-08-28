# Changelog

Semua perubahan penting pada proyek ini akan didokumentasikan dalam file ini.

Format berdasarkan [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
dan proyek ini mengikuti [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Environment variables configuration untuk API keys
- Secure API key management dengan `.env.local`
- Setup guide documentation (`SETUP.md`)
- Troubleshooting instructions untuk environment setup
- API key validation di Gemini service

### Changed
- Perubahan pada fitur yang ada

### Deprecated
- Fitur yang akan dihapus di versi mendatang

### Removed
- Fitur yang telah dihapus

### Fixed
- Bug fixes

### Security
- Perbaikan keamanan

## [1.0.0] - 2025-01-XX

### Added
- 🎉 Initial release aplikasi Roasting Berita Polisi
- 📰 Integrasi dengan CNN Indonesia API untuk berita polisi
- 🤖 Integrasi dengan Google Gemini AI untuk generate roasting headlines
- 🎨 UI modern menggunakan Shadcn UI dan Tailwind CSS
- 📱 Responsive design untuk mobile dan desktop
- 🔥 Fitur "Generate Roasting" dengan state management
- 🚀 Next.js 15 dengan App Router dan Server Components
- 📝 TypeScript untuk type safety
- 🎭 Context API untuk global state management
- 🔄 Auto-sorting berita berdasarkan tanggal terbaru

### Features
- **Homepage**: Menampilkan list berita polisi dalam card layout
- **Roasting Page**: Halaman detail berita dengan AI-generated roasting
- **Button States**: Disable semua tombol lain saat satu tombol aktif
- **Mobile Optimized**: Layout dan spacing yang optimal untuk mobile
- **Image Handling**: Optimized image loading dengan Next.js Image
- **Error Handling**: Graceful error handling untuk API calls

### Technical
- **Framework**: Next.js 15 dengan Turbopack
- **Styling**: Tailwind CSS v4 dengan custom utilities
- **Components**: Shadcn UI components (Card, Button)
- **State Management**: React Context API
- **API Integration**: CNN Indonesia News API + Google Gemini AI
- **Image Optimization**: Next.js Image dengan remote patterns
- **Type Safety**: Full TypeScript implementation

### Dependencies
- `next`: ^15.5.2
- `react`: ^18.3.1
- `@google/generative-ai`: ^0.2.1
- `tailwindcss`: ^4.0.0
- `typescript`: ^5.6.2

---

## Format Changelog

### Added
- Fitur baru yang ditambahkan

### Changed
- Perubahan pada fitur yang sudah ada

### Deprecated
- Fitur yang akan dihapus di versi mendatang

### Removed
- Fitur yang telah dihapus

### Fixed
- Bug fixes

### Security
- Perbaikan keamanan

## [Semantic Versioning](https://semver.org/)

- **MAJOR** version untuk incompatible API changes
- **MINOR** version untuk backward-compatible functionality
- **PATCH** version untuk backward-compatible bug fixes

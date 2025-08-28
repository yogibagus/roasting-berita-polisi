# 🚀 Setup Guide - Roasting Berita Polisi

## 📋 Prerequisites
- Node.js 18+ 
- npm atau yarn
- Google Gemini AI API Key

## 🔧 Installation Steps

### 1. Clone Repository
```bash
git clone https://github.com/yogibagus/roasting-berita-polisi.git
cd roasting-berita-polisi
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables Setup

#### Create `.env.local` file
Buat file `.env.local` di root project dengan konten berikut:

```bash
# Gemini AI API Key (Required)
GEMINI_API_KEY=your_gemini_api_key_here

# Next.js Environment Variables (Optional)
NEXT_PUBLIC_APP_NAME="Roasting Berita Polisi"
NEXT_PUBLIC_APP_DESCRIPTION="Roasting berita terkini seputar kepolisian Indonesia"
```

#### Get Gemini API Key
1. Kunjungi [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Login dengan Google account
3. Create API Key
4. Copy API key dan paste ke `.env.local`

### 4. Run Development Server
```bash
npm run dev
```

### 5. Open Browser
Buka [http://localhost:3000](http://localhost:3000)

## ⚠️ Important Notes

- **Jangan commit `.env.local`** - File ini sudah ada di `.gitignore`
- **API Key bersifat rahasia** - Jangan share dengan siapapun
- **Environment variables** hanya tersedia di server-side

## 🔍 Troubleshooting

### Error: "GEMINI_API_KEY environment variable is not configured"
- Pastikan file `.env.local` sudah dibuat
- Pastikan nama variable `GEMINI_API_KEY` (bukan `GEMINI_API_KEY`)
- Restart development server setelah membuat `.env.local`

### Error: "API key not valid"
- Pastikan API key sudah benar
- Pastikan API key masih aktif di Google AI Studio
- Cek quota dan billing di Google Cloud Console

## 📚 Additional Resources

- [Google AI Studio Documentation](https://ai.google.dev/docs)
- [Next.js Environment Variables](https://nextjs.org/docs/basic-features/environment-variables)
- [Gemini API Reference](https://ai.google.dev/api/gemini-api)

---

**Happy Roasting! 🔥👮‍♂️**

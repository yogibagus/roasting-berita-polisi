export const dynamic = "force-dynamic";

import { fetchPoliceNews } from "@/lib/api";
import { generateRoastingHeadline } from "@/lib/gemini";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RoastStopper } from "@/components/RoastStopper"; // Import RoastStopper
import Image from "next/image";
import Link from "next/link";
import { headers } from "next/headers";
import { isRateLimited, RATE_LIMIT } from "@/lib/rateLimit";

interface RoastPageProps {
  params: {
    id: string;
  };
}

export default async function RoastPage({ params }: RoastPageProps) {
  try {
    const newsData = await fetchPoliceNews();
    const awaitedParams = await params; // Await params
    const newsIndex = parseInt(awaitedParams.id);
    const news = newsData.data[newsIndex];

    if (!news) {
      return (
        <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
          <div className="text-center">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
              Berita Tidak Ditemukan
            </h1>
            <Link href="/">
              <Button className="text-xs sm:text-sm py-1.5 sm:py-2 px-2 sm:px-4">Kembali ke Beranda</Button>
            </Link>
          </div>
        </main>
      );
    }

    // Rate limit by IP (10 req/hour)
    const hdrs = await headers();
    const ip = (hdrs.get("x-forwarded-for")?.split(",")[0].trim() || hdrs.get("x-real-ip") || "unknown") as string;
    const rl = isRateLimited(ip);
    if (rl.limited) {
      return (
        <main className="min-h-screen bg-background">
          <RoastStopper />
          <div className="container mx-auto px-4 py-6">
            <div className="max-w-xl mx-auto">
              <Card className="bg-card border border-border shadow-subtle">
                <CardHeader>
                  <CardTitle className="text-accent">Terlalu Banyak Permintaan</CardTitle>
                  <CardDescription className="text-muted">
                    Batas {RATE_LIMIT.limit} request per jam per IP tercapai.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Coba lagi beberapa menit lagi. Sisa waktu perkiraan: {Math.ceil(rl.resetMs / 60000)} menit.
                  </p>
                  <div className="mt-4">
                    <Link href="/">
                      <Button variant="outline" className="text-xs sm:text-sm py-2 sm:py-3 px-3 sm:px-6">Kembali ke Beranda</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      );
    }

    // Generate roasting headline
    const roasting = await generateRoastingHeadline(news.title, news.contentSnippet);

    const formatDate = (isoDate: string) => {
      return new Date(isoDate).toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Asia/Jakarta'
      });
    };

    return (
      <main className="min-h-screen bg-background">
        <RoastStopper />
        <div className="container mx-auto px-4 py-3 sm:py-6">
          {/* Header */}
          <div className="text-center mb-4 sm:mb-6">
            <Link href="/">
              <Button variant="outline" className="mb-3 sm:mb-4 text-xs sm:text-sm py-2 sm:py-3 px-3 sm:px-6 border-gray-300 hover:border-gray-400 rounded-lg transition-all duration-200">
                ⬅️ Kembali ke Beranda
              </Button>
            </Link>
            <div className="mb-4">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-accent mb-2">
                🔥 Roasting Headline
              </h1>
              <div className="flex justify-center items-center gap-2 mb-2">
                <span className="text-accent text-lg animate-bounce-slow">💀</span>
                <span className="text-muted text-lg animate-bounce-slow">🤣</span>
                <span className="text-accent text-lg animate-bounce-slow">🔥</span>
              </div>
            </div>
            <p className="text-sm sm:text-base text-muted px-2 font-medium">
              Roasting headline untuk berita polisi ini dengan AI yang sarkastik
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Original News */}
            <Card className="mb-4 sm:mb-6 overflow-hidden bg-card border border-border shadow-subtle dark:shadow-gray-800/50 p-0">
              <div className="relative h-48 sm:h-64 lg:h-80 w-full">
                <Image
                  src={news.image.large}
                  alt={news.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, 800px"
                />
                <div className="absolute top-4 left-4">
                  <div className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full font-medium">
                    📰 Original News
                  </div>
                </div>
              </div>
              <CardHeader className="p-3 sm:p-4">
                <CardTitle className="text-lg sm:text-xl lg:text-2xl">
                  <a 
                    href={news.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors text-card-foreground font-semibold"
                  >
                    {news.title}
                  </a>
                </CardTitle>
                <CardDescription className="text-sm sm:text-base lg:text-lg text-muted">
                  📅 {formatDate(news.isoDate)} • 📰 CNN Indonesia
                </CardDescription>
              </CardHeader>
              <CardContent className="p-3 sm:p-4 pt-0">
                <p className="text-muted-foreground text-sm sm:text-base lg:text-lg leading-relaxed">
                  {news.contentSnippet}
                </p>
              </CardContent>
            </Card>

            {/* Roasting Section */}
            <Card className="border border-red-200 bg-gradient-accent dark:bg-red-900/20 shadow-accent">
              <CardHeader className="p-3 sm:p-4 bg-gradient-accent dark:bg-red-900/20">
                <CardTitle className="text-lg sm:text-xl lg:text-2xl text-accent font-semibold flex items-center gap-2">
                  🔥 AI Roasting Headline
                </CardTitle>
              </CardHeader>
              <CardContent className="p-3 sm:p-4 pt-0 bg-gradient-accent dark:bg-red-900/20">
                <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg border border-red-200 dark:border-red-700">
                  <p className="text-sm sm:text-base lg:text-lg text-gray-800 dark:text-gray-200 leading-relaxed font-medium">
                    {roasting}
                  </p>
                </div>
                <div className="mt-3 sm:mt-4 text-xs sm:text-sm bg-gray-50 dark:bg-gray-700 rounded-lg p-2 text-center">
                  💡 Roasting ini dibuat menggunakan AI untuk tujuan humor dan kritik sosial
                </div>
              </CardContent>
            </Card>

            {/* Disclaimer */}
            <Card className="mt-4 sm:mt-6 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 shadow-subtle dark:shadow-yellow-900/20">
              <CardContent className="p-3 sm:p-4">
                <div className="flex items-start gap-2 sm:gap-3">
                  <div className="text-yellow-600 text-lg sm:text-xl">⚠️</div>
                  <div>
                    <h3 className="font-semibold text-yellow-800 dark:text-yellow-400 mb-1 sm:mb-2 text-sm sm:text-base">Disclaimer</h3>
                    <p className="text-yellow-700 dark:text-yellow-300 text-xs sm:text-sm">
                      Konten roasting ini dibuat untuk tujuan humor dan kritik sosial. 
                      Tidak dimaksudkan untuk menghina atau merendahkan institusi kepolisian, 
                      melainkan sebagai bentuk kritik konstruktif terhadap kinerja yang perlu diperbaiki.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    );
  } catch {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
            Terjadi Kesalahan
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">
            Gagal memuat berita atau generate roasting.
          </p>
          <Link href="/">
            <Button className="text-xs sm:text-sm py-1.5 sm:py-2 px-2 sm:px-4">Kembali ke Beranda</Button>
          </Link>
        </div>
      </main>
    );
  }
}

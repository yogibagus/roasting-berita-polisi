import { NewsList } from "@/components/NewsList";
import { fetchPoliceNews } from "@/lib/api";

export default async function Home() {
  try {
    const newsData = await fetchPoliceNews();

    return (
      <main className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-3 sm:py-6">
          <div className="text-center mb-4 sm:mb-6">
            <div className="mb-4">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-accent mb-2">
                🔥 Roasting Berita Polisi
              </h1>
              <div className="flex justify-center items-center gap-2 mb-2">
                <span className="text-accent text-lg animate-bounce-slow">👮</span>
                <span className="text-muted text-lg animate-bounce-slow">🚔</span>
                <span className="text-accent text-lg animate-bounce-slow">⚡</span>
              </div>
            </div>
            <p className="text-sm sm:text-base text-muted mb-3 sm:mb-4 px-2 font-medium">
              Roasting berita terkini seputar kepolisian Indonesia dengan AI yang sarkastik
            </p>
            <div className="bg-gradient-accent border border-red-200 rounded-lg p-3 sm:p-4 mb-3 sm:mb-4 mx-2 shadow-accent">
              <p className="text-accent font-semibold text-sm sm:text-base mb-1">
                🔥 Gunakan App ini dengan bijak!
              </p>
              <p className="text-muted text-xs sm:text-sm">
                Klik tombol &quot;Generate Roasting&quot; untuk meroasting berita.
              </p>
            </div>
            

            <div className="mt-3 sm:mt-4 text-xs sm:text-sm text-muted bg-white rounded-lg py-2 px-4 inline-block shadow-subtle">
              📰 Total: <span className="text-accent font-semibold">{newsData.total}</span> berita siap di-roast
            </div>
          </div>
          
          <NewsList news={newsData.data} />
        </div>
      </main>
    );
  } catch {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Terjadi Kesalahan
          </h1>
          <p className="text-gray-600">
            Gagal memuat berita. Silakan coba lagi nanti.
          </p>
        </div>
      </main>
    );
  }
}

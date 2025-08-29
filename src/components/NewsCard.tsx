import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { NewsItem } from "@/types/news";
import { RoastButton } from "./RoastButton";
import Image from "next/image";

interface NewsCardProps {
  news: NewsItem;
  index: number;
}

export function NewsCard({ news, index }: NewsCardProps) {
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
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 bg-card border border-border hover:border-red-300 hover:shadow-red-200 dark:hover:shadow-red-800/30 p-0">
      <div className="relative h-40 sm:h-48 w-full">
        <Image
          src={news.image.large}
          alt={news.title}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        <div className="absolute top-2 right-2">
          <div className="bg-red-600 text-white text-xs px-2 py-1 rounded-full inline-block font-medium">
            🔥
          </div>
        </div>
      </div>
      <CardHeader className="p-2 sm:p-3 pb-0">
        <CardTitle className="line-clamp-2 text-sm sm:text-base lg:text-lg mb-0">
          <a 
            href={news.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-red-600 transition-colors text-card-foreground font-semibold"
          >
            {news.title}
          </a>
        </CardTitle>
        <CardDescription className="text-xs sm:text-sm text-muted">
          📅 {formatDate(news.isoDate)} • 📰 CNN Indonesia
        </CardDescription>
      </CardHeader>
      <CardContent className="p-2 sm:p-3 pt-0 pb-3">
        <p className="text-muted-foreground line-clamp-3 mb-4 text-xs sm:text-sm">
          {news.contentSnippet}
        </p>
        <div className="flex justify-center mt-4">
          <RoastButton newsId={index} />
        </div>
      </CardContent>
    </Card>
  );
}

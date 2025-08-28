import { NewsCard } from "./NewsCard";
import { NewsItem } from "@/types/news";

interface NewsListProps {
  news: NewsItem[];
}

export function NewsList({ news }: NewsListProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 lg:gap-4">
      {news.map((item, index) => (
        <NewsCard key={index} news={item} index={index} />
      ))}
    </div>
  );
}

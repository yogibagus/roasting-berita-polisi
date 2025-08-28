import { NewsResponse } from "@/types/news";

export async function fetchPoliceNews(): Promise<NewsResponse> {
  try {
    const response = await fetch(
      "https://berita-indo-api-next.vercel.app/api/cnn-news/nasional?search=polisi",
      {
        next: { revalidate: 3600 }, // Revalidate every hour
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: NewsResponse = await response.json();
    
    // Sort news by date (newest first)
    const sortedData = {
      ...data,
      data: data.data.sort((a, b) => {
        const dateA = new Date(a.isoDate).getTime();
        const dateB = new Date(b.isoDate).getTime();
        return dateB - dateA; // Newest first
      })
    };
    
    return sortedData;
  } catch (error) {
    console.error("Error fetching police news:", error);
    throw error;
  }
}

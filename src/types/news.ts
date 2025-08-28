export interface NewsImage {
  small: string;
  large: string;
}

export interface NewsItem {
  title: string;
  link: string;
  contentSnippet: string;
  isoDate: string;
  image: NewsImage;
}

export interface NewsResponse {
  message: string;
  total: number;
  data: NewsItem[];
}

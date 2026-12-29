export type ArticleCategory = "Perawatan" | "Makanan" | "Grooming" | "Kesehatan";

export interface Article {
  slug: string;
  category: ArticleCategory;
  title: string;
  excerpt: string;
  readTime: string;
  content: string[];
}

export const articles: Article[] = [];

export interface UpdateCatpediaDto {
  title?: string;
  slug?: string;
  category?: string;
  excerpt?: string;
  summary?: string;
  readTime?: string;
  content?: string | string[];
  image?: string | null;
  isPublished?: boolean;
}

export interface UpdateCatpediaDto {
  title?: string;
  slug?: string;
  breed?: string | null;
  summary?: string;
  content?: string;
  image?: string | null;
  isPublished?: boolean;
}

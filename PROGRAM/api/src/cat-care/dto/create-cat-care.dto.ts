export interface CreateCatCareDto {
  title: string;
  slug?: string;
  topic: string;
  summary: string;
  content: string;
  image?: string | null;
  isPublished?: boolean;
}

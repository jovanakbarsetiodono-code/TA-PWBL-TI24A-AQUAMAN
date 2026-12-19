export interface CreateProductDto {
  id: string;
  name: string;
  slug?: string;
  description?: string;
  price: number;
  oldPrice?: number | null;
  stock?: number;
  image?: string | null;
  badge?: string | null;
  isActive?: boolean;
  categoryId: number;
}

export interface UpdateProductDto {
  name?: string;
  slug?: string;
  description?: string | null;
  price?: number;
  oldPrice?: number | null;
  stock?: number;
  image?: string | null;
  badge?: string | null;
  isActive?: boolean;
  categoryId?: number;
}

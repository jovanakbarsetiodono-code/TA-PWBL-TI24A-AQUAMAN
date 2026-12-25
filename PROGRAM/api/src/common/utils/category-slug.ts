const CATEGORY_SLUG_ALIASES: Record<string, string> = {
  aksesori: 'aksesoris',
};

export function normalizeCategorySlug(slug: string): string {
  const lower = slug.trim().toLowerCase();
  return CATEGORY_SLUG_ALIASES[lower] ?? lower;
}

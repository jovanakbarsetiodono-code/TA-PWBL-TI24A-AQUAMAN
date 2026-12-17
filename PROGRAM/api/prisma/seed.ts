import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL belum diatur di file .env');
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  const categoriesData = [
    { name: 'Makanan', slug: 'makanan', image: '/product/makanan/whiskas-tuna-adult.jpg' },
    { name: 'Vitamin', slug: 'vitamin', image: '/product/vitamin/nutri-plus.jpg' },
    { name: 'Pasir', slug: 'pasir', image: '/product/pasir/pasir-tofu-natural.jpg' },
    { name: 'Obat', slug: 'obat', image: '/product/obat/obat-cacing-kucing.jpg' },
    { name: 'Aksesori', slug: 'aksesori', image: '/product/aksesori/tempat-tidur-kucing.webp' },
  ];

  const categoryMap = new Map<string, number>();

  for (const cat of categoriesData) {
    const saved = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, image: cat.image },
      create: cat,
    });
    categoryMap.set(cat.slug, saved.id);
  }

  const productsData = [
    {
      name: 'Whiskas Tuna Adult 1.2kg',
      slug: 'whiskas-tuna-adult-1-2kg',
      description: 'Makanan kering kucing dewasa rasa tuna dengan nutrisi seimbang.',
      price: 85000,
      oldPrice: 95000,
      stock: 40,
      sold: 1200,
      rating: 4.9,
      image: '/product/makanan/whiskas-tuna-adult.jpg',
      badge: 'Terlaris',
      categorySlug: 'makanan',
    },
    {
      name: 'Royal Canin Kitten 2kg',
      slug: 'royal-canin-kitten-2kg',
      description: 'Nutrisi khusus untuk pertumbuhan anak kucing usia 4-12 bulan.',
      price: 350000,
      oldPrice: null,
      stock: 25,
      sold: 1100,
      rating: 4.9,
      image: '/product/makanan/royal-canin-kitten.jpg',
      badge: 'Favorit',
      categorySlug: 'makanan',
    },
    {
      name: 'Vitamin Kucing Nutri Plus',
      slug: 'vitamin-kucing-nutri-plus',
      description: 'Suplemen energi dan penambah nafsu makan untuk kucing.',
      price: 45000,
      oldPrice: null,
      stock: 30,
      sold: 560,
      rating: 4.8,
      image: '/product/vitamin/nutri-plus.jpg',
      badge: null,
      categorySlug: 'vitamin',
    },
    {
      name: 'Pasir Tofu Natural 7L',
      slug: 'pasir-tofu-natural-7l',
      description: 'Pasir kucing berbahan tofu alami, cepat menggumpal dan minim debu.',
      price: 68000,
      oldPrice: 75000,
      stock: 50,
      sold: 840,
      rating: 4.9,
      image: '/product/pasir/pasir-tofu-natural.jpg',
      badge: 'Terlaris',
      categorySlug: 'pasir',
    },
    {
      name: 'Obat Cacing Kucing Broad Spectrum',
      slug: 'obat-cacing-kucing-broad-spectrum',
      description: 'Membantu mengatasi cacing pita dan cacing gelang pada kucing.',
      price: 32000,
      oldPrice: null,
      stock: 60,
      sold: 410,
      rating: 4.8,
      image: '/product/obat/obat-cacing-kucing.jpg',
      badge: null,
      categorySlug: 'obat',
    },
    {
      name: 'Tempat Tidur Kucing Empuk',
      slug: 'tempat-tidur-kucing-empuk',
      description: 'Kasur kucing berbahan lembut dan mudah dicuci.',
      price: 125000,
      oldPrice: 145000,
      stock: 18,
      sold: 230,
      rating: 4.9,
      image: '/product/aksesori/tempat-tidur-kucing.webp',
      badge: 'Baru',
      categorySlug: 'aksesori',
    },
  ];

  for (const prod of productsData) {
    const categoryId = categoryMap.get(prod.categorySlug);
    if (!categoryId) continue;

    await prisma.product.upsert({
      where: { slug: prod.slug },
      update: {
        name: prod.name,
        description: prod.description,
        price: prod.price,
        oldPrice: prod.oldPrice,
        stock: prod.stock,
        sold: prod.sold,
        rating: prod.rating,
        image: prod.image,
        badge: prod.badge,
        categoryId,
      },
      create: {
        name: prod.name,
        slug: prod.slug,
        description: prod.description,
        price: prod.price,
        oldPrice: prod.oldPrice,
        stock: prod.stock,
        sold: prod.sold,
        rating: prod.rating,
        image: prod.image,
        badge: prod.badge,
        categoryId,
      },
    });
  }

  console.log(`Seed selesai: ${categoriesData.length} kategori, ${productsData.length} produk.`);
}

main()
  .catch((err) => {
    console.error('Seed gagal:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

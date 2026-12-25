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
    { name: 'Aksesoris', slug: 'aksesoris', image: '/product/aksesori/tempat-tidur-kucing.webp' },
  ];

  const categoryMap = new Map<string, number>();

  for (const cat of categoriesData) {
    const legacySlug = cat.slug === 'aksesoris' ? 'aksesori' : cat.slug;
    const existing = await prisma.category.findFirst({
      where: {
        OR: [{ slug: cat.slug }, { slug: legacySlug }],
      },
    });

    const saved = existing
      ? await prisma.category.update({
          where: { id: existing.id },
          data: { name: cat.name, slug: cat.slug, image: cat.image },
        })
      : await prisma.category.create({ data: cat });

    categoryMap.set(cat.slug, saved.id);
  }

  // Format ID Produk (5 karakter): 2 huruf inisial produk + 2 angka identitas + 1 huruf merek/jenis
  const productsData = [
    {
      id: 'MK01W',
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
      id: 'MK02R',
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
      id: 'MK03M',
      name: 'Me-O Wet Food Tuna for Kitten 80g',
      slug: 'me-o-wet-food-tuna-for-kitten-80g',
      description: 'Makanan basah pouch rasa tuna lembut khusus untuk anak kucing.',
      price: 8000,
      oldPrice: null,
      stock: 60,
      sold: 640,
      rating: 4.8,
      image: '/product/makanan/meo-wet-food-tuna-kitten.jpg',
      badge: 'Favorit',
      categorySlug: 'makanan',
    },
    {
      id: 'MK04S',
      name: 'Snack Kucing Salmon & Tuna',
      slug: 'snack-kucing-salmon-tuna',
      description: 'Camilan lezat kaya omega-3 berbahan ikan salmon dan tuna.',
      price: 25000,
      oldPrice: 30000,
      stock: 45,
      sold: 670,
      rating: 4.9,
      image: '/product/makanan/snack-kucing-salmon-tuna.jpg',
      badge: 'Favorit',
      categorySlug: 'makanan',
    },
    {
      id: 'VT01N',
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
      id: 'VT02M',
      name: 'Suplemen Minyak Ikan Kucing',
      slug: 'suplemen-minyak-ikan-kucing',
      description: 'Minyak ikan murni untuk menjaga kesehatan bulu dan kulit kucing.',
      price: 38000,
      oldPrice: 45000,
      stock: 35,
      sold: 520,
      rating: 4.9,
      image: '/product/vitamin/minyak-ikan-kucing.jpg',
      badge: 'Terlaris',
      categorySlug: 'vitamin',
    },
    {
      id: 'PS01T',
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
      id: 'PS02C',
      name: 'Pasir Kucing Charcoal 10L',
      slug: 'pasir-kucing-charcoal-10l',
      description: 'Pasir gumpal dengan karbon aktif untuk menyerap bau lebih optimal.',
      price: 79000,
      oldPrice: null,
      stock: 32,
      sold: 390,
      rating: 4.8,
      image: '/product/pasir/pasir-kucing-charcoal.webp',
      badge: null,
      categorySlug: 'pasir',
    },
    {
      id: 'OB01B',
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
      id: 'OB02S',
      name: 'Shampo Anti Kutu Kucing',
      slug: 'shampo-anti-kutu-kucing',
      description: 'Shampo lembut untuk membasmi kutu dan menjaga kebersihan bulu.',
      price: 42000,
      oldPrice: 48000,
      stock: 28,
      sold: 310,
      rating: 4.8,
      image: '/product/obat/shampo-anti-kutu.jpg',
      badge: null,
      categorySlug: 'obat',
    },
    {
      id: 'AK01K',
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
      categorySlug: 'aksesoris',
    },
    {
      id: 'AK02T',
      name: 'Tiang Garukan Kucing',
      slug: 'tiang-garukan-kucing',
      description: 'Tiang garukan berbahan sisal alami untuk melatih cakar kucing.',
      price: 95000,
      oldPrice: null,
      stock: 20,
      sold: 185,
      rating: 4.8,
      image: '/product/aksesori/tiang-garukan.webp',
      badge: null,
      categorySlug: 'aksesoris',
    },
  ];

  for (const prod of productsData) {
    const categoryId = categoryMap.get(prod.categorySlug);
    if (!categoryId) continue;

    await prisma.product.upsert({
      where: { id: prod.id },
      update: {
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
      create: {
        id: prod.id,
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

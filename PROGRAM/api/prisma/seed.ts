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
    {
      name: 'Makanan',
      slug: 'makanan',
      image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119',
    },
    { name: 'Vitamin', slug: 'vitamin', image: '/vitamin-kucing.png' },
    { name: 'Pasir', slug: 'pasir', image: '/pasir-kucing.png' },
    { name: 'Obat', slug: 'obat', image: '/image/obat/obat-tetes-mata.jpg' },
    { name: 'Aksesoris', slug: 'aksesoris', image: '/image/aksesori/kalung-kucing.webp' },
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
      image: '/image/makanan/whiskas-tuna-adult.jpg',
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
      image: '/image/makanan/royal-canin-kitten.jpg',
      badge: 'Terlaris',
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
      image: '/image/makanan/meo-wet-food-tuna-kitten.jpg',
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
      image: '/image/makanan/snack-kucing-salmon-tuna.jpg',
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
      image: '/image/vitamin/nutri-plus.jpg',
      badge: 'Pilihan',
      categorySlug: 'vitamin',
    },
    {
      id: 'VT02M',
      name: 'Suplemen Minyak Ikan Kucing',
      slug: 'suplemen-minyak-ikan-kucing',
      description: 'Minyak ikan murni untuk menjaga kesehatan bulu dan kulit kucing.',
      price: 58000,
      oldPrice: null,
      stock: 35,
      sold: 320,
      rating: 4.8,
      image: '/image/vitamin/minyak-ikan-kucing.jpg',
      badge: null,
      categorySlug: 'vitamin',
    },
    {
      id: 'PS01T',
      name: 'Pasir Tofu Natural 6L',
      slug: 'pasir-tofu-natural-6l',
      description: 'Pasir kucing berbahan tofu alami, cepat menggumpal dan minim debu.',
      price: 55000,
      oldPrice: null,
      stock: 50,
      sold: 380,
      rating: 4.9,
      image: '/image/pasir/pasir-tofu-natural.jpg',
      badge: null,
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
      image: '/image/pasir/pasir-kucing-charcoal.webp',
      badge: null,
      categorySlug: 'pasir',
    },
    {
      id: 'PS03W',
      name: 'Pasir Gumpal Wangi 10L',
      slug: 'pasir-gumpal-wangi-10l',
      description: 'Pasir gumpal wangi segar 10L untuk menjaga litter box tetap bersih dan bebas bau.',
      price: 65000,
      oldPrice: null,
      stock: 45,
      sold: 720,
      rating: 4.8,
      image: '/image/pasir/pasir.kucing.jpg',
      badge: 'Terlaris',
      categorySlug: 'pasir',
    },
    {
      id: 'PS04M',
      name: 'Pasir Bentonite Markotop Aroma Baby Powder',
      slug: 'pasir-bentonite-markotop-aroma-baby-powder',
      description: 'Pasir bentonite cepat menggumpal dengan aroma baby powder yang lembut.',
      price: 55000,
      oldPrice: null,
      stock: 40,
      sold: 940,
      rating: 4.9,
      image: '/image/pasir/pasir-markotop-baby-powder.jpg',
      badge: 'Terlaris',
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
      image: '/image/obat/obat-cacing-kucing.jpg',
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
      image: '/image/obat/shampo-anti-kutu.jpg',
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
      image: '/image/aksesori/tempat-tidur-kucing.webp',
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
      image: '/image/aksesori/tiang-garukan.webp',
      badge: null,
      categorySlug: 'aksesoris',
    },
    {
      id: 'AK03B',
      name: 'Mainan Bola Kucing',
      slug: 'mainan-bola-kucing',
      description: 'Mainan bola interaktif untuk melatih kelincahan dan mencegah kucing bosan.',
      price: 15000,
      oldPrice: null,
      stock: 80,
      sold: 980,
      rating: 4.9,
      image: '/image/aksesori/mainan-bola-kucing.jpg',
      badge: 'Favorit',
      categorySlug: 'aksesoris',
    },
    {
      id: 'AK04M',
      name: 'Tempat Makan Kucing',
      slug: 'tempat-makan-kucing',
      description: 'Wadah makan dan minum ergonomis anti-slip yang mudah dibersihkan.',
      price: 32000,
      oldPrice: null,
      stock: 35,
      sold: 390,
      rating: 4.8,
      image: '/image/aksesori/tempat-makan-kucing.webp',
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

  const catpediaData = [
    {
      title: 'Mengenal Kucing Persia: Karakter & Perawatan Bulu',
      slug: 'mengenal-kucing-persia',
      breed: 'Persia',
      summary: 'Kucing ras berbulu panjang yang tenang dan cocok untuk dipelihara di dalam rumah.',
      content:
        'Kucing Persia memiliki bulu panjang yang membutuhkan penyisiran rutin setiap hari agar tidak kusut. Pastikan area mata juga dibersihkan secara berkala dan berikan makanan bergizi seimbang.',
      image: '/image/catpedia/persia.jpg',
    },
    {
      title: 'Kucing Anggora: Aktif, Cerdas, dan Ramah',
      slug: 'kucing-anggora-aktif-dan-ramah',
      breed: 'Anggora',
      summary: 'Ras kucing elegan dengan energi tinggi yang senang bermain bersama pemiliknya.',
      content:
        'Kucing Anggora dikenal lincah dan cerdas. Sediakan mainan interaktif atau tiang garukan serta asupan protein yang cukup untuk menjaga vitalitasnya.',
      image: '/image/catpedia/anggora.jpg',
    },
  ];

  for (const article of catpediaData) {
    await prisma.catpediaArticle.upsert({
      where: { slug: article.slug },
      update: article,
      create: article,
    });
  }

  const catCareData = [
    {
      title: 'Panduan Lengkap Memilih Makanan Kucing Sesuai Usia',
      slug: 'panduan-memilih-makanan-kucing',
      topic: 'Nutrisi',
      summary: 'Cara membedakan kebutuhan nutrisi anak kucing (kitten) dan kucing dewasa (adult).',
      content:
        'Anak kucing membutuhkan kalori dan protein lebih tinggi dibanding kucing dewasa. Kombinasikan dry food dan wet food sesuai anjuran porsi harian serta sediakan air minum bersih setiap saat.',
      image: '/image/catcare/nutrisi-kucing.jpg',
    },
    {
      title: 'Jadwal Grooming & Pemberian Obat Cacing Rutin',
      slug: 'jadwal-grooming-dan-obat-cacing',
      topic: 'Kesehatan',
      summary: 'Langkah sederhana menjaga kebersihan kulit, bulu, dan pencernaan kucing.',
      content:
        'Mandikan kucing dengan shampo khusus setiap 3-4 minggu sekali, bersihkan telinga secara berkala, dan berikan obat cacing rutin setiap 3 bulan sesuai berat badan kucing.',
      image: '/image/catcare/grooming-kucing.jpg',
    },
  ];

  for (const tip of catCareData) {
    await prisma.catCareTip.upsert({
      where: { slug: tip.slug },
      update: tip,
      create: tip,
    });
  }

  console.log(
    `Seed selesai: ${categoriesData.length} kategori, ${productsData.length} produk, ${catpediaData.length} artikel Catpedia, ${catCareData.length} tips Cat Care.`,
  );
}

main()
  .catch((err) => {
    console.error('Seed gagal:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

import 'dotenv/config';
import * as bcrypt from 'bcrypt';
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
      id: 'MK05M',
      name: 'Me-O Kitten Ocean Fish',
      slug: 'me-o-kitten-ocean-fish',
      description: 'Makanan kering anak kucing rasa ikan laut kaya taurine dan omega.',
      price: 35000,
      oldPrice: null,
      stock: 40,
      sold: 420,
      rating: 4.8,
      image: '/image/makanan/meo-kitten-ocean-fish.jpg',
      badge: null,
      categorySlug: 'makanan',
    },
    {
      id: 'MK06W',
      name: 'Whiskas Junior',
      slug: 'whiskas-junior',
      description: 'Nutrisi lengkap dan lezat untuk pertumbuhan optimal anak kucing.',
      price: 48000,
      oldPrice: null,
      stock: 35,
      sold: 530,
      rating: 4.9,
      image: '/image/makanan/whiskas-junior.jpg',
      badge: null,
      categorySlug: 'makanan',
    },
    {
      id: 'MK07W',
      name: 'Whiskas Wet Food Tuna Pouch',
      slug: 'whiskas-wet-food-tuna-pouch',
      description: 'Makanan basah pouch rasa tuna segar untuk menjaga hidrasi kucing.',
      price: 9000,
      oldPrice: null,
      stock: 70,
      sold: 760,
      rating: 4.8,
      image: '/image/makanan/whiskas-tuna-pouch.jpg',
      badge: null,
      categorySlug: 'makanan',
    },
    {
      id: 'MK08R',
      name: 'Royal Canin Fit 32 Adult',
      slug: 'royal-canin-fit-32-adult',
      description: 'Makanan seimbang untuk menjaga berat badan ideal kucing dewasa.',
      price: 175000,
      oldPrice: null,
      stock: 20,
      sold: 310,
      rating: 4.9,
      image: '/image/makanan/royal-canin-fit-32.jpg',
      badge: null,
      categorySlug: 'makanan',
    },
    {
      id: 'MK09C',
      name: 'Cat Choize Adult Tuna',
      slug: 'cat-choize-adult-tuna',
      description: 'Makanan kucing dewasa harian dengan rasa tuna gurih dan bernutrisi.',
      price: 32000,
      oldPrice: null,
      stock: 50,
      sold: 280,
      rating: 4.7,
      image: '/image/makanan/cat-choize-adult-tuna.jpg',
      badge: null,
      categorySlug: 'makanan',
    },
    {
      id: 'MK10B',
      name: 'Bolt Cat Food Tuna',
      slug: 'bolt-cat-food-tuna',
      description: 'Dry food rasa tuna ekonomis dengan nutrisi lengkap untuk kucing dewasa.',
      price: 29000,
      oldPrice: null,
      stock: 55,
      sold: 390,
      rating: 4.8,
      image: '/image/makanan/bolt-cat-food-tuna.jpg',
      badge: null,
      categorySlug: 'makanan',
    },
    {
      id: 'MK11L',
      name: 'Life Cat Tuna Kitten',
      slug: 'life-cat-tuna-kitten',
      description: 'Makanan basah bergizi tinggi rasa tuna lembut khusus anak kucing.',
      price: 8500,
      oldPrice: null,
      stock: 65,
      sold: 450,
      rating: 4.8,
      image: '/image/makanan/life-cat-tuna-kitten.jpg',
      badge: null,
      categorySlug: 'makanan',
    },
    {
      id: 'MK12F',
      name: 'Fancy Feast Tuna Pouch',
      slug: 'fancy-feast-tuna-pouch',
      description: 'Sajian makanan basah premium rasa tuna lezat dalam kemasan pouch.',
      price: 12000,
      oldPrice: null,
      stock: 48,
      sold: 260,
      rating: 4.9,
      image: '/image/makanan/fancy-feast-tuna-pouch.jpg',
      badge: null,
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
      id: 'VT03M',
      name: 'Multivitamin Kucing',
      slug: 'multivitamin-kucing',
      description: 'Multivitamin harian untuk menjaga daya tahan tubuh dan nafsu makan kucing.',
      price: 39000,
      oldPrice: null,
      stock: 40,
      sold: 290,
      rating: 4.7,
      image: '/image/vitamin/multivitamin-kucing.jpg',
      badge: null,
      categorySlug: 'vitamin',
    },
    {
      id: 'VT04G',
      name: 'GimCat Multi Vitamin Paste',
      slug: 'gimcat-multi-vitamin-paste',
      description: 'Pasta multivitamin lengkap dengan 12 vitamin esensial untuk imunitas kucing.',
      price: 75000,
      oldPrice: null,
      stock: 28,
      sold: 340,
      rating: 4.9,
      image: '/image/vitamin/gimcat-multivitamin.jpg',
      badge: null,
      categorySlug: 'vitamin',
    },
    {
      id: 'VT05B',
      name: "Beaphar Kitty's Mix",
      slug: 'beaphar-kittys-mix',
      description: 'Tablet camilan vitamin campuran keju, biotin, dan taurine untuk kesehatan kucing.',
      price: 65000,
      oldPrice: null,
      stock: 30,
      sold: 270,
      rating: 4.8,
      image: '/image/vitamin/beaphar-kittys-mix.jpg',
      badge: null,
      categorySlug: 'vitamin',
    },
    {
      id: 'VT06B',
      name: 'Beaphar Feline Electrolytes',
      slug: 'beaphar-feline-electrolytes',
      description: 'Suplemen elektrolit untuk membantu memulihkan cairan tubuh dan stamina kucing.',
      price: 65000,
      oldPrice: null,
      stock: 25,
      sold: 230,
      rating: 4.8,
      image: '/image/vitamin/beaphar-feline-electrolytes.jpg',
      badge: null,
      categorySlug: 'vitamin',
    },
    {
      id: 'VT07V',
      name: 'Virbac Nutri-Plus Gel',
      slug: 'virbac-nutri-plus-gel',
      description: 'Gel nutrisi berenergi tinggi untuk pemulihan dan nafsu makan kucing.',
      price: 95000,
      oldPrice: null,
      stock: 22,
      sold: 310,
      rating: 4.9,
      image: '/image/vitamin/virbac-nutri-plus.jpg',
      badge: null,
      categorySlug: 'vitamin',
    },
    {
      id: 'VT08V',
      name: 'VetriScience Nu Cat',
      slug: 'vetriscience-nu-cat',
      description: 'Suplemen kunyah multivitamin menyeluruh untuk mendukung vitalitas kucing dewasa.',
      price: 120000,
      oldPrice: null,
      stock: 18,
      sold: 180,
      rating: 4.8,
      image: '/image/vitamin/vetriscience-nu-cat.jpg',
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
      title: 'Cara Merawat Kucing agar Tetap Sehat',
      slug: 'cara-merawat-kucing-agar-tetap-sehat',
      category: 'Perawatan',
      excerpt:
        'Pelajari kebiasaan sederhana untuk menjaga kesehatan kucing, mulai dari hidrasi harian hingga kebersihan lingkungan.',
      readTime: '3 menit baca',
      content: [
        'Kesehatan kucing sangat dipengaruhi oleh rutinitas harian yang konsisten. Pastikan mangkuk air minum selalu bersih dan diganti setiap hari agar kucing terbiasa minum cukup air.',
        'Bersihkan litter box secara rutin dan sediakan ruang bermain yang aman. Lingkungan yang bersih membantu mencegah infeksi jamur, parasit, serta stres ringan.',
        'Di rumah, hal yang paling sering kelewat biasanya justru soal kebiasaan kecil sehari-hari. Mangkuk air yang cuma ditambah tanpa dicuci bakal ninggalin lapisan licin di pinggirnya, dan banyak kucing otomatis jadi males minum gara-gara bau itu. Lebih aman kalau air diganti tiap pagi dan sore sambil dibilas sebentar pakai air mengalir. Kalau kucingmu termasuk susah minum, taruh dua mangkuk di lokasi berbeda yang jauh dari litter box karena kucing cenderung nggak suka makan atau minum terlalu dekat dengan tempat buang airnya.',
        'Soal litter box juga nggak kalah ngaruh ke kenyamanan mereka. Kalau cuma dibersihkan dua hari sekali, bau amonia cepat naik dan bikin kucing nahan pipis atau malah buang air sembarangan di pojok kamar. Untuk yang pelihara lebih dari satu kucing, sediakan bak pasir tambahan supaya mereka nggak rebutan atau saling ngintip pas lagi di dalam. Biasanya setelah rutinitas air dan pasir ini beres, perubahan kecil seperti bau rumah yang lebih bersih dan kucing yang lebih santai langsung kerasa dalam beberapa hari.',
        'Selain itu, sempatkan waktu sekitar 10 sampai 15 menit tiap hari buat ngajak main pakai pancingan atau mainan kejar-kejaran sederhana. Kucing rumahan yang seharian cuma tidur gampang bosan, berat badannya cepat naik, dan kadang jadi rewel pas malam. Rutinitas main yang singkat tapi rutin juga bikin kamu lebih gampang notice kalau suatu hari geraknya melambat atau mood-nya berubah.',
      ],
      image: null,
    },
    {
      title: 'Panduan Memilih Makanan Kucing',
      slug: 'panduan-memilih-makanan-kucing',
      category: 'Makanan',
      excerpt:
        'Kenali jenis makanan yang sesuai dengan kebutuhan nutrisi kucingmu, perbedaan dry food dan wet food.',
      readTime: '4 menit baca',
      content: [
        'Kucing adalah karnivora obligat sehingga membutuhkan asupan protein hewani yang cukup. Periksa komposisi utama pada kemasan sebelum membeli.',
        'Kombinasi dry food dan wet food sering dipakai untuk menjaga kesehatan gigi sekaligus membantu hidrasi harian. Sesuaikan porsi dengan usia dan berat badan kucing.',
        'Kalau lagi mau ganti merek makanan atau naik dari varian kitten ke adult, jangan langsung diganti 100% dalam sehari. Campur dulu makanan lama dan baru dengan porsi bertahap selama kurang lebih satu minggu supaya lambung dan pencernaannya sempat beradaptasi. Banyak kasus kucing mendadak muntah atau pup lembek padahal makanannya cocok-cocok saja, cuma gara-gara perubahannya terlalu mendadak.',
        'Saat baca bagian belakang kemasan, biasanya orang cuma fokus ke harga per kilo atau rasa yang ditulis besar di depan. Padahal urutan komposisi di baris paling atas jauh lebih penting: pastikan sumber protein hewani jelas (misalnya ayam, ikan, atau daging) dan bukan dominan tepung atau pengisi saja. Kalau kucingmu banyak makan dry food, selingi wet food sesekali buat ngebantu asupan cairan hariannya tetap terjaga.',
        'Urusan camilan juga perlu dibatasi. Snack memang ampuh buat ngebujuk pas lagi potong kuku atau nyisir bulu, tapi kalau dikasih terlalu sering tanpa ngurangin porsi makan utama, kucing bakal gampang pilih-pilih makanan dan berat badannya pelan-pelan naik tanpa sadar. Tetap pakai takaran makan yang jelas dan usahakan jadwal makannya nggak lompat-lompat tiap hari.',
      ],
      image: null,
    },
    {
      title: 'Tips Grooming Kucing di Rumah',
      slug: 'tips-grooming-kucing-di-rumah',
      category: 'Grooming',
      excerpt:
        'Tips menjaga bulu dan kebersihan kucing agar tetap nyaman tanpa stres, cara memotong kuku, dan mandi.',
      readTime: '4 menit baca',
      content: [
        'Sisir bulu kucing secara berkala untuk mengangkat rambut rontok dan mengurangi risiko kusut. Lakukan saat kucing sedang santai.',
        'Untuk memotong ujung kuku atau memandikan, gunakan alat khusus kucing dan air hangat. Beri jeda jika kucing mulai menunjukkan tanda gelisah.',
        'Kendala paling umum saat grooming di rumah biasanya karena nunggu bulu sudah telanjur gimbal baru mulai disisir. Begitu ketarik sedikit, kucing langsung trauma dan besoknya kabur tiap lihat sisir. Lebih ringan kalau dibiasakan sebentar saja—cukup tiga sampai lima menit—pas kucing lagi ngantuk atau habis makan dan posisinya santai di dekatmu.',
        'Pas mau potong kuku, nggak perlu memaksa selesai semua jari dalam satu waktu. Kalau kucing sudah mulai gelisah, ekornya kipas-kipas kencang, atau mulai ngeluarin suara geraman, berhenti dulu dan lanjut lagi beberapa jam kemudian. Pastikan yang dipotong cuma ujung putih beningnya saja dan jangan sampai kena bagian merah muda di dalamnya supaya nggak berdarah dan bikin dia kapok.',
        'Kalau memang perlu dimandikan, siapkan semua perlengkapan sebelum kucing dibawa masuk kamar mandi: handuk kering, sampo khusus kucing, dan air hangat suam-suam kuku. Hindari menyiram area wajah secara langsung karena mereka paling nggak nyaman di bagian itu. Setelah selesai, keringkan sampai benar-benar tidak lembap terutama di sela jari dan lipatan telinga supaya nggak gampang jamuran.',
      ],
      image: null,
    },
    {
      title: 'Mengenali Tanda Kucing Stres dan Solusinya',
      slug: 'mengenali-tanda-kucing-stres-dan-solusinya',
      category: 'Kesehatan',
      excerpt:
        'Pahami bahasa tubuh kucing saat cemas akibat perubahan lingkungan dan solusi menenangkannya.',
      readTime: '3 menit baca',
      content: [
        'Tanda stres pada kucing bisa berupa bersembunyi lebih lama, nafsu makan turun, telinga mengarah ke belakang, atau menjilat satu area secara berlebihan.',
        'Sediakan tempat persembunyian yang tenang, jaga jadwal makan tetap sama, dan hindari memaksa interaksi saat kucing belum siap.',
        'Kucing punya naluri kuat buat nyembunyiin rasa sakitnya. Waktu manusia sudah lihat kucing jelas-jelas lemas, biasanya kondisinya sudah berjalan beberapa hari sebelumnya. Itu sebabnya perubahan kecil seperti tiba-tiba sering ngumpet di bawah kasur, porsi makan turun separuh dari biasanya, atau frekuensi pipis berubah perlu langsung diperhatikan walaupun dari luar kelihatan normal.',
        'Ada baiknya kamu simpan catatan singkat di HP setiap kali muncul hal yang janggal: tanggal mulai nggak mau makan, bentuk pup atau muntahannya, dan apakah masih mau minum air. Detail sederhana kayak gitu kepakai banget pas lagi konsultasi ke dokter hewan karena mereka nggak perlu nebak-nebak durasi gejalanya dari nol.',
        'Untuk vaksinasi dan obat cacing, usahakan tetap ngikutin jadwal yang disaranin klinik walaupun kucingmu murni di dalam rumah dan nggak pernah keluar. Virus atau telur parasit tetap bisa kebawa masuk lewat alas kaki, baju, atau paket yang datang dari luar. Kalau sampai muncul tanda darurat seperti napas terengah-engah, muntah berulang, atau seharian nggak bisa pipis, langsung bawa ke dokter hewan tanpa nunggu besok.',
      ],
      image: null,
    },
    {
      title: 'Jadwal Vaksinasi Wajib untuk Kucing',
      slug: 'jadwal-vaksinasi-wajib-untuk-kucing',
      category: 'Kesehatan',
      excerpt:
        'Ketahui tahapan vaksin F3, F4, dan rabies sejak usia kitten agar kucing terlindungi dari virus berbahaya.',
      readTime: '5 menit baca',
      content: [
        'Vaksinasi membantu membentuk kekebalan terhadap penyakit menular seperti panleukopenia, calicivirus, rhinotracheitis, dan rabies.',
        'Konsultasikan jadwal booster tahunan dengan dokter hewan dan pastikan kucing dalam kondisi sehat serta bebas parasit sebelum divaksin.',
        'Kucing punya naluri kuat buat nyembunyiin rasa sakitnya. Waktu manusia sudah lihat kucing jelas-jelas lemas, biasanya kondisinya sudah berjalan beberapa hari sebelumnya. Itu sebabnya perubahan kecil seperti tiba-tiba sering ngumpet di bawah kasur, porsi makan turun separuh dari biasanya, atau frekuensi pipis berubah perlu langsung diperhatikan walaupun dari luar kelihatan normal.',
        'Ada baiknya kamu simpan catatan singkat di HP setiap kali muncul hal yang janggal: tanggal mulai nggak mau makan, bentuk pup atau muntahannya, dan apakah masih mau minum air. Detail sederhana kayak gitu kepakai banget pas lagi konsultasi ke dokter hewan karena mereka nggak perlu nebak-nebak durasi gejalanya dari nol.',
        'Untuk vaksinasi dan obat cacing, usahakan tetap ngikutin jadwal yang disaranin klinik walaupun kucingmu murni di dalam rumah dan nggak pernah keluar. Virus atau telur parasit tetap bisa kebawa masuk lewat alas kaki, baju, atau paket yang datang dari luar. Kalau sampai muncul tanda darurat seperti napas terengah-engah, muntah berulang, atau seharian nggak bisa pipis, langsung bawa ke dokter hewan tanpa nunggu besok.',
      ],
      image: null,
    },
    {
      title: 'Cara Mengatasi Hairball pada Kucing',
      slug: 'cara-mengatasi-hairball-pada-kucing',
      category: 'Perawatan',
      excerpt:
        'Langkah praktis mencegah penumpukan bola bulu di saluran pencernaan kucing rumahan.',
      readTime: '3 menit baca',
      content: [
        'Hairball terbentuk saat kucing menelan bulu mati ketika grooming. Menyisir bulu lebih sering adalah langkah pencegahan paling efektif.',
        'Pastikan asupan serat dan cairan cukup, lalu perhatikan bila kucing muntah berulang atau tampak lemas untuk segera diperiksa ke dokter hewan.',
        'Di rumah, hal yang paling sering kelewat biasanya justru soal kebiasaan kecil sehari-hari. Mangkuk air yang cuma ditambah tanpa dicuci bakal ninggalin lapisan licin di pinggirnya, dan banyak kucing otomatis jadi males minum gara-gara bau itu. Lebih aman kalau air diganti tiap pagi dan sore sambil dibilas sebentar pakai air mengalir. Kalau kucingmu termasuk susah minum, taruh dua mangkuk di lokasi berbeda yang jauh dari litter box karena kucing cenderung nggak suka makan atau minum terlalu dekat dengan tempat buang airnya.',
        'Soal litter box juga nggak kalah ngaruh ke kenyamanan mereka. Kalau cuma dibersihkan dua hari sekali, bau amonia cepat naik dan bikin kucing nahan pipis atau malah buang air sembarangan di pojok kamar. Untuk yang pelihara lebih dari satu kucing, sediakan bak pasir tambahan supaya mereka nggak rebutan atau saling ngintip pas lagi di dalam. Biasanya setelah rutinitas air dan pasir ini beres, perubahan kecil seperti bau rumah yang lebih bersih dan kucing yang lebih santai langsung kerasa dalam beberapa hari.',
        'Selain itu, sempatkan waktu sekitar 10 sampai 15 menit tiap hari buat ngajak main pakai pancingan atau mainan kejar-kejaran sederhana. Kucing rumahan yang seharian cuma tidur gampang bosan, berat badannya cepat naik, dan kadang jadi rewel pas malam. Rutinitas main yang singkat tapi rutin juga bikin kamu lebih gampang notice kalau suatu hari geraknya melambat atau mood-nya berubah.',
      ],
      image: null,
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

  const adminPasswordHash = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@catcare.id' },
    update: {
      name: 'Admin CatCare',
      password: adminPasswordHash,
      role: 'ADMIN',
    },
    create: {
      name: 'Admin CatCare',
      email: 'admin@catcare.id',
      password: adminPasswordHash,
      phone: '081200000001',
      address: 'Kantor CatCare, Bandar Lampung',
      role: 'ADMIN',
    },
  });

  const userPasswordHash = await bcrypt.hash('user123', 10);
  await prisma.user.upsert({
    where: { email: 'user@catcare.id' },
    update: {
      name: 'Pengguna CatCare',
      password: userPasswordHash,
      role: 'USER',
    },
    create: {
      name: 'Pengguna CatCare',
      email: 'user@catcare.id',
      password: userPasswordHash,
      phone: '081200000002',
      address: 'Jl. Z.A. Pagar Alam, Bandar Lampung',
      role: 'USER',
    },
  });

  console.log(
    `Seed selesai: ${categoriesData.length} kategori, ${productsData.length} produk, ${catpediaData.length} artikel Catpedia, ${catCareData.length} tips Cat Care, 1 akun ADMIN, 1 akun USER.`,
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

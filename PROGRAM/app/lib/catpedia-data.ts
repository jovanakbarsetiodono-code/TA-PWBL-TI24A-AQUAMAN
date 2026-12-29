export type ArticleCategory = "Perawatan" | "Makanan" | "Grooming" | "Kesehatan";

export interface Article {
  slug: string;
  category: ArticleCategory;
  title: string;
  excerpt: string;
  readTime: string;
  content: string[];
}

export const articles: Article[] = [
  {
    slug: "cara-merawat-kucing-agar-tetap-sehat",
    category: "Perawatan",
    title: "Cara Merawat Kucing agar Tetap Sehat",
    excerpt:
      "Pelajari kebiasaan sederhana untuk menjaga kesehatan kucing, mulai dari hidrasi harian hingga kebersihan lingkungan.",
    readTime: "3 menit baca",
    content: [
      "Kesehatan kucing sangat dipengaruhi oleh rutinitas harian yang konsisten. Pastikan mangkuk air minum selalu bersih dan diganti setiap hari agar kucing terbiasa minum cukup air.",
      "Bersihkan litter box secara rutin dan sediakan ruang bermain yang aman. Lingkungan yang bersih membantu mencegah infeksi jamur, parasit, serta stres ringan.",
    ],
  },
  {
    slug: "panduan-memilih-makanan-kucing",
    category: "Makanan",
    title: "Panduan Memilih Makanan Kucing",
    excerpt:
      "Kenali jenis makanan yang sesuai dengan kebutuhan nutrisi kucingmu, perbedaan dry food dan wet food.",
    readTime: "4 menit baca",
    content: [
      "Kucing adalah karnivora obligat sehingga membutuhkan asupan protein hewani yang cukup. Periksa komposisi utama pada kemasan sebelum membeli.",
      "Kombinasi dry food dan wet food sering dipakai untuk menjaga kesehatan gigi sekaligus membantu hidrasi harian. Sesuaikan porsi dengan usia dan berat badan kucing.",
    ],
  },
  {
    slug: "tips-grooming-kucing-di-rumah",
    category: "Grooming",
    title: "Tips Grooming Kucing di Rumah",
    excerpt:
      "Tips menjaga bulu dan kebersihan kucing agar tetap nyaman tanpa stres, cara memotong kuku, dan mandi.",
    readTime: "4 menit baca",
    content: [
      "Sisir bulu kucing secara berkala untuk mengangkat rambut rontok dan mengurangi risiko kusut. Lakukan saat kucing sedang santai.",
      "Untuk memotong ujung kuku atau memandikan, gunakan alat khusus kucing dan air hangat. Beri jeda jika kucing mulai menunjukkan tanda gelisah.",
    ],
  },
  {
    slug: "mengenali-tanda-kucing-stres-dan-solusinya",
    category: "Kesehatan",
    title: "Mengenali Tanda Kucing Stres dan Solusinya",
    excerpt:
      "Pahami bahasa tubuh kucing saat cemas akibat perubahan lingkungan dan solusi menenangkannya.",
    readTime: "3 menit baca",
    content: [
      "Tanda stres pada kucing bisa berupa bersembunyi lebih lama, nafsu makan turun, telinga mengarah ke belakang, atau menjilat satu area secara berlebihan.",
      "Sediakan tempat persembunyian yang tenang, jaga jadwal makan tetap sama, dan hindari memaksa interaksi saat kucing belum siap.",
    ],
  },
  {
    slug: "jadwal-vaksinasi-wajib-untuk-kucing",
    category: "Kesehatan",
    title: "Jadwal Vaksinasi Wajib untuk Kucing",
    excerpt:
      "Ketahui tahapan vaksin F3, F4, dan rabies sejak usia kitten agar kucing terlindungi dari virus berbahaya.",
    readTime: "5 menit baca",
    content: [
      "Vaksinasi membantu membentuk kekebalan terhadap penyakit menular seperti panleukopenia, calicivirus, rhinotracheitis, dan rabies.",
      "Konsultasikan jadwal booster tahunan dengan dokter hewan dan pastikan kucing dalam kondisi sehat serta bebas parasit sebelum divaksin.",
    ],
  },
  {
    slug: "cara-mengatasi-hairball-pada-kucing",
    category: "Perawatan",
    title: "Cara Mengatasi Hairball pada Kucing",
    excerpt:
      "Langkah praktis mencegah penumpukan bola bulu di saluran pencernaan kucing rumahan.",
    readTime: "3 menit baca",
    content: [
      "Hairball terbentuk saat kucing menelan bulu mati ketika grooming. Menyisir bulu lebih sering adalah langkah pencegahan paling efektif.",
      "Pastikan asupan serat dan cairan cukup, lalu perhatikan bila kucing muntah berulang atau tampak lemas untuk segera diperiksa ke dokter hewan.",
    ],
  },
];

export const categories = [
  "Semua Topik",
  "Perawatan",
  "Makanan",
  "Grooming",
  "Kesehatan",
] as const;

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

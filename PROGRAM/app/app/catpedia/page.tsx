"use client";

import Navbar from "@/components/navbar";
import FooterMinimal from "@/components/footer-minimal";

interface Article {
  slug: string;
  category: "Perawatan" | "Makanan" | "Grooming" | "Kesehatan";
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
}

const articles: Article[] = [
  {
    slug: "cara-merawat-kucing-agar-tetap-sehat",
    category: "Perawatan",
    title: "Cara Merawat Kucing agar Tetap Sehat",
    excerpt:
      "Pelajari kebiasaan sederhana untuk menjaga kesehatan kucing, mulai dari hidrasi harian hingga kebersihan lingkungan.",
    readTime: "4 menit baca",
    date: "20 Nov 2026",
  },
  {
    slug: "panduan-memilih-makanan-kucing",
    category: "Makanan",
    title: "Panduan Memilih Makanan Kucing",
    excerpt:
      "Kenali jenis makanan yang sesuai dengan kebutuhan nutrisi kucingmu, perbedaan dry food dan wet food.",
    readTime: "5 menit baca",
    date: "22 Nov 2026",
  },
  {
    slug: "tips-grooming-kucing-di-rumah",
    category: "Grooming",
    title: "Tips Grooming Kucing di Rumah",
    excerpt:
      "Tips menjaga bulu dan kebersihan kucing agar tetap nyaman tanpa stres, cara memotong kuku, dan mandi.",
    readTime: "4 menit baca",
    date: "24 Nov 2026",
  },
  {
    slug: "mengenali-tanda-kucing-stres-dan-solusinya",
    category: "Kesehatan",
    title: "Mengenali Tanda Kucing Stres dan Solusinya",
    excerpt:
      "Pahami bahasa tubuh kucing saat cemas akibat perubahan lingkungan dan solusi menenangkannya.",
    readTime: "3 menit baca",
    date: "25 Nov 2026",
  },
  {
    slug: "jadwal-vaksinasi-wajib-untuk-kucing",
    category: "Kesehatan",
    title: "Jadwal Vaksinasi Wajib untuk Kucing",
    excerpt:
      "Ketahui tahapan vaksin F3, F4, dan rabies sejak usia kitten agar kucing terlindungi dari virus berbahaya.",
    readTime: "5 menit baca",
    date: "26 Nov 2026",
  },
  {
    slug: "cara-mengatasi-hairball-pada-kucing",
    category: "Perawatan",
    title: "Cara Mengatasi Hairball pada Kucing",
    excerpt:
      "Langkah praktis mencegah penumpukan bola bulu di saluran pencernaan kucing rumahan.",
    readTime: "3 menit baca",
    date: "26 Nov 2026",
  },
];

const categories = [
  "Semua Topik",
  "Perawatan",
  "Makanan",
  "Grooming",
  "Kesehatan",
];

export default function CatpediaPage() {
  return (
    <main className="min-h-screen bg-[#FFF9F1] flex flex-col">
      <Navbar />

      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 pt-8 pb-12 flex-1" />

      <FooterMinimal />
    </main>
  );
}

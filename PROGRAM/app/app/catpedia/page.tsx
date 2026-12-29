"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import Navbar from "@/components/navbar";
import FooterMinimal from "@/components/footer-minimal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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
  const [selectedCategory, setSelectedCategory] = useState("Semua Topik");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = articles.filter((article) => {
    const matchCategory =
      selectedCategory === "Semua Topik" ||
      article.category === selectedCategory;
    const matchSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <main className="min-h-screen bg-[#FFF9F1] flex flex-col font-sans">
      <Navbar />

      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 pt-8 pb-12 flex-1">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-orange-200/60">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-orange-500 uppercase mb-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              <span>Catpedia</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#292D35] tracking-tight leading-tight">
              Panduan &amp; Edukasi Si Cat
            </h1>
          </div>

          <p className="text-xs sm:text-sm text-gray-500 leading-none sm:pb-1">
            Menampilkan{" "}
            <span className="font-semibold text-gray-800">
              {filteredArticles.length} panduan
            </span>{" "}
            perawatan kucing
          </p>
        </div>

        <div className="mt-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white/90 backdrop-blur-xs p-2.5 rounded-2xl border border-orange-100/80 shadow-xs">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <Button
                  key={category}
                  type="button"
                  size="sm"
                  variant={isActive ? "default" : "ghost"}
                  onClick={() => setSelectedCategory(category)}
                  className={`shrink-0 cursor-pointer px-4 py-2 h-auto rounded-xl font-semibold text-xs sm:text-sm transition-all ${
                    isActive
                      ? "bg-orange-500 text-white shadow-xs hover:bg-orange-600"
                      : "text-gray-600 hover:bg-orange-50 hover:text-orange-600"
                  }`}
                >
                  {category}
                </Button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari topik atau tips..."
              className="pl-10 pr-4 h-10 rounded-xl bg-gray-50/70 border-gray-200/80 text-sm text-gray-800 placeholder:text-gray-400 focus-visible:ring-orange-400 focus-visible:border-orange-400"
            />
          </div>
        </div>
      </section>

      <FooterMinimal />
    </main>
  );
}

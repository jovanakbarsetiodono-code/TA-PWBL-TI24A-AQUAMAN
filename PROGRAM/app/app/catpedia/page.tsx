"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import Navbar from "@/components/navbar";
import FooterMinimal from "@/components/footer-minimal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Article {
  slug: string;
  category: "Perawatan" | "Makanan" | "Grooming" | "Kesehatan";
  title: string;
  excerpt: string;
}

const articles: Article[] = [
  {
    slug: "cara-merawat-kucing-agar-tetap-sehat",
    category: "Perawatan",
    title: "Cara Merawat Kucing agar Tetap Sehat",
    excerpt:
      "Pelajari kebiasaan sederhana untuk menjaga kesehatan kucing, mulai dari hidrasi harian hingga kebersihan lingkungan.",
  },
  {
    slug: "panduan-memilih-makanan-kucing",
    category: "Makanan",
    title: "Panduan Memilih Makanan Kucing",
    excerpt:
      "Kenali jenis makanan yang sesuai dengan kebutuhan nutrisi kucingmu, perbedaan dry food dan wet food.",
  },
  {
    slug: "tips-grooming-kucing-di-rumah",
    category: "Grooming",
    title: "Tips Grooming Kucing di Rumah",
    excerpt:
      "Tips menjaga bulu dan kebersihan kucing agar tetap nyaman tanpa stres, cara memotong kuku, dan mandi.",
  },
  {
    slug: "mengenali-tanda-kucing-stres-dan-solusinya",
    category: "Kesehatan",
    title: "Mengenali Tanda Kucing Stres dan Solusinya",
    excerpt:
      "Pahami bahasa tubuh kucing saat cemas akibat perubahan lingkungan dan solusi menenangkannya.",
  },
  {
    slug: "jadwal-vaksinasi-wajib-untuk-kucing",
    category: "Kesehatan",
    title: "Jadwal Vaksinasi Wajib untuk Kucing",
    excerpt:
      "Ketahui tahapan vaksin F3, F4, dan rabies sejak usia kitten agar kucing terlindungi dari virus berbahaya.",
  },
  {
    slug: "cara-mengatasi-hairball-pada-kucing",
    category: "Perawatan",
    title: "Cara Mengatasi Hairball pada Kucing",
    excerpt:
      "Langkah praktis mencegah penumpukan bola bulu di saluran pencernaan kucing rumahan.",
  },
];

const categories = [
  "Semua Topik",
  "Perawatan",
  "Makanan",
  "Grooming",
  "Kesehatan",
];

const badgeClass = "bg-orange-50 text-orange-600 border-orange-200/70";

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

  const handleResetFilter = () => {
    setSelectedCategory("Semua Topik");
    setSearchQuery("");
  };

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

        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="group bg-white rounded-2xl border border-orange-100/80 p-6 shadow-xs flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm hover:border-orange-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full border ${badgeClass}`}
                    >
                      {article.category}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-[#292D35] leading-snug mb-2.5 transition-colors group-hover:text-orange-600">
                    {article.title}
                  </h2>

                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-end">
                  <Link
                    href={`/catpedia/${article.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-orange-500 transition-colors group-hover:text-orange-600"
                  >
                    <span>Baca Selengkapnya</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-orange-100/80 px-6 py-10 text-center">
            <Search className="w-7 h-7 text-orange-400 mx-auto mb-3 stroke-[1.75]" />
            <h2 className="text-base font-bold text-[#292D35] mb-1">
              Artikel tidak ditemukan
            </h2>
            <p className="text-sm text-gray-500 max-w-sm mx-auto mb-4">
              Tidak ada panduan yang sesuai dengan filter atau kata kunci ini.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleResetFilter}
              className="cursor-pointer rounded-xl border-orange-200 text-orange-600 hover:bg-orange-50 hover:text-orange-700"
            >
              Reset Filter
            </Button>
          </div>
        )}
      </section>
      <FooterMinimal />
    </main>
  );
}

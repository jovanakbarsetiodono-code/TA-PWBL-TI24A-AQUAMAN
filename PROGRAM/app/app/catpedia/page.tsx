"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import Navbar from "@/components/navbar";
import FooterMinimal from "@/components/footer-minimal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { articles, categories } from "@/lib/catpedia-data";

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
    <main className="min-h-screen bg-gray-100/80 flex flex-col font-sans">
      <Navbar />

      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-12 flex-1">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-gray-200/80">
          <div>
            <div className="text-xs font-bold tracking-widest text-orange-500 uppercase mb-1.5">
              Catpedia
            </div>
            <h1 className="text-2xl sm:text-[32px] font-bold tracking-tight text-[#292D35] leading-tight">
              Panduan &amp; Edukasi Si Cat
            </h1>
          </div>

          <p className="text-xs sm:text-sm text-gray-500 leading-none sm:pb-1">
            Menampilkan{" "}
            <span className="font-semibold text-[#292D35]">
              {filteredArticles.length} panduan
            </span>{" "}
            perawatan kucing
          </p>
        </div>

        <div className="mt-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white p-2.5 rounded-2xl border border-gray-200/80 shadow-sm">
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
                      : "text-gray-600 hover:bg-gray-100 hover:text-[#292D35]"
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
              className="pl-10 pr-4 h-10 rounded-xl bg-gray-50/70 border-gray-200/80 text-sm text-[#292D35] placeholder:text-gray-400 focus-visible:ring-gray-300 focus-visible:border-gray-300"
            />
          </div>
        </div>

        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="group h-full bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-orange-500 mb-3">
                    {article.category}
                  </div>

                  <h2 className="text-lg font-bold text-[#292D35] leading-snug mb-2 transition-colors group-hover:text-orange-600">
                    {article.title}
                  </h2>

                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center">
                  <Link
                    href={`/catpedia/${article.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-orange-500 transition-colors group-hover:text-orange-600"
                  >
                    <span>Baca Selengkapnya</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-200/80 px-6 py-10 text-center shadow-sm">
            <Search className="w-7 h-7 text-gray-400 mx-auto mb-3 stroke-[1.75]" />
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
              className="cursor-pointer rounded-xl border-gray-200 text-[#292D35] hover:bg-gray-50"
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

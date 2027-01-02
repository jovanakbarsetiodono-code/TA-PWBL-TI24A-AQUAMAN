"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/navbar";
import FooterMinimal from "@/components/footer-minimal";

function KatalogContent() {
  const searchParams = useSearchParams();
  const activeKategori = searchParams.get("kategori") || "semua";
  const searchQuery = searchParams.get("q") || "";

  return (
    <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-12 flex-1">
      {/* Breadcrumb ala e-commerce */}
      <nav aria-label="Breadcrumb" className="text-xs text-gray-500 mb-3 sm:mb-4">
        <Link href="/beranda" className="hover:text-[#292D35] transition-colors">
          Beranda
        </Link>
        <span className="mx-2 text-gray-300">/</span>
        <span className="text-[#292D35] font-medium">Katalog</span>
      </nav>

      {/* Header katalog ringkas & tegas */}
      <div className="border-b border-gray-200 pb-5 sm:pb-6">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#292D35]">
          {searchQuery ? `Hasil untuk "${searchQuery}"` : "Katalog Produk"}
        </h1>
        <p className="mt-1.5 text-sm text-gray-500 max-w-2xl leading-relaxed">
          {activeKategori !== "semua"
            ? `Menampilkan kategori: ${activeKategori}.`
            : "Pakan harian, vitamin, pasir kucing, dan perlengkapan perawatan pilihan untuk Si Cat."}
        </p>
      </div>
    </section>
  );
}

export default function KatalogPage() {
  return (
    <main className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />
      <Suspense
        fallback={
          <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex-1 text-sm text-gray-500">
            Memuat katalog...
          </div>
        }
      >
        <KatalogContent />
      </Suspense>
      <FooterMinimal />
    </main>
  );
}

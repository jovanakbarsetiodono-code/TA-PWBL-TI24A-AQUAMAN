"use client";

import { Suspense, useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import useSWR from "swr";
import Navbar from "@/components/navbar";
import FooterMinimal from "@/components/footer-minimal";
import { fetcher } from "@/lib/api";
import { Button } from "@/components/ui/button";

interface ApiCategory {
  id: number | string;
  name: string;
  slug: string;
  image?: string | null;
}

interface ApiListResponse<T> {
  message?: string;
  data: T[];
}

const FALLBACK_KATEGORI: ApiCategory[] = [
  { id: "semua", slug: "semua", name: "Semua Produk" },
  { id: "makanan", slug: "makanan-kucing", name: "Makanan" },
  { id: "vitamin", slug: "vitamin-suplemen", name: "Vitamin" },
  { id: "pasir", slug: "pasir-kucing", name: "Pasir" },
  { id: "obat", slug: "obat", name: "Obat" },
  { id: "aksesori", slug: "aksesori", name: "Aksesori" },
];

function KatalogContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeKategori = searchParams.get("kategori") || "semua";
  const searchQuery = searchParams.get("q")?.trim() || "";

  const { data: kategoriRes } = useSWR<ApiListResponse<ApiCategory>>(
    "/categories",
    fetcher,
  );

  const kategoriList = useMemo(() => {
    const apiCategories = kategoriRes?.data ?? [];
    if (apiCategories.length === 0) return FALLBACK_KATEGORI;
    const hasSemua = apiCategories.some((c) => c.slug === "semua");
    return hasSemua
      ? apiCategories
      : [{ id: "semua", slug: "semua", name: "Semua Produk" }, ...apiCategories];
  }, [kategoriRes]);

  const handleSelectKategori = (slug: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (slug === "semua") {
      params.delete("kategori");
    } else {
      params.set("kategori", slug);
    }

    const queryString = params.toString();
    router.push(queryString ? `/katalog?${queryString}` : "/katalog", {
      scroll: false,
    });
  };

  const activeLabel =
    kategoriList.find((k) => k.slug === activeKategori)?.name || activeKategori;

  return (
    <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-12 flex-1">
      {/* Breadcrumb ala e-commerce */}
      <nav aria-label="Breadcrumb" className="text-xs text-gray-500 mb-3">
        <Link href="/beranda" className="hover:text-[#292D35] transition-colors">
          Beranda
        </Link>
        <span className="mx-2 text-gray-300">/</span>
        <span className="text-[#292D35] font-medium">Katalog</span>
      </nav>

      {/* Header katalog ringkas & tegas */}
      <div className="border-b border-gray-200 pb-5">
        <h1 className="text-2xl sm:text-[32px] font-bold tracking-tight text-[#292D35] leading-tight">
          {searchQuery ? `Hasil untuk "${searchQuery}"` : "Katalog Produk"}
        </h1>
        <p className="mt-1.5 text-sm text-gray-500 max-w-2xl leading-relaxed">
          {activeKategori !== "semua"
            ? `Menampilkan kategori: ${activeLabel}.`
            : "Pakan harian, vitamin, pasir kucing, obat, dan aksesori pilihan untuk Si Cat."}
        </p>
      </div>

      {/* Bar Kategori Produk (selaras Catpedia) */}
      <div className="mt-5 rounded-2xl border border-gray-200/90 bg-white px-2.5 py-2 flex items-center gap-1.5 overflow-x-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
        {kategoriList.map((kat) => {
          const isActive = activeKategori === kat.slug;
          return (
            <Button
              key={kat.slug}
              type="button"
              variant="ghost"
              onClick={() => handleSelectKategori(kat.slug)}
              className={
                isActive
                  ? "shrink-0 h-10 rounded-xl bg-orange-500 text-white hover:bg-orange-600 hover:text-white focus-visible:ring-0 font-semibold text-sm px-4 cursor-pointer"
                  : "shrink-0 h-10 rounded-xl bg-transparent text-gray-700 hover:bg-orange-50 hover:text-orange-600 focus-visible:ring-0 font-medium text-sm px-4 cursor-pointer"
              }
            >
              {kat.name}
            </Button>
          );
        })}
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

"use client";

import { Suspense, useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import useSWR from "swr";
import { Star } from "lucide-react";
import Navbar from "@/components/navbar";
import FooterMinimal from "@/components/footer-minimal";
import { fetcher } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

interface ApiCategory {
  id: number | string;
  name: string;
  slug: string;
  image?: string | null;
}

interface ApiProduct {
  id: string | number;
  name: string;
  slug: string;
  price: number;
  oldPrice?: number | null;
  stock: number;
  sold: number;
  rating: number;
  image?: string | null;
  badge?: string | null;
  categorySlug?: string | null;
  category?: {
    slug?: string | null;
    name?: string | null;
  } | null;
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

function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  })
    .format(value)
    .replace(/\s/g, "");
}

function formatTerjual(sold: number) {
  if (sold >= 1000) {
    return `${(sold / 1000).toFixed(1).replace(".", ",")} rb`;
  }
  return String(sold);
}

function resolveImage(path?: string | null) {
  if (!path) return "/banner.catcare.png";
  if (path.startsWith("http")) return path;
  if (path.startsWith("/product/")) {
    return path.replace("/product/", "/image/");
  }
  return path;
}

function ProductCard({ item }: { item: ApiProduct }) {
  return (
    <Card className="flex h-full flex-col gap-0 overflow-hidden rounded-2xl border border-gray-200/80 bg-white py-0 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative block h-40 sm:h-48 lg:h-52 w-full overflow-hidden bg-white">
        <img
          src={resolveImage(item.image)}
          alt={item.name}
          className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-[1.03]"
        />
        {item.badge && (
          <Badge className="absolute left-3 top-3 rounded-full bg-orange-500 hover:bg-orange-500 px-3 py-0.5 text-xs font-semibold text-white shadow-sm">
            {item.badge}
          </Badge>
        )}
      </div>

      <CardContent className="flex flex-1 flex-col p-3.5 sm:p-4 pb-1.5">
        <h3 className="line-clamp-2 text-sm sm:text-base font-bold text-gray-900 leading-snug min-h-[2.4rem] sm:min-h-[2.75rem]">
          {item.name}
        </h3>

        <p className="mt-2 text-base sm:text-lg font-bold text-orange-500">
          {formatRupiah(item.price)}
        </p>

        <div className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
          <span className="inline-flex items-center gap-1 font-semibold text-amber-500">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {item.rating}
          </span>
          <span>-</span>
          <span className="truncate">{formatTerjual(item.sold)} terjual</span>
        </div>

        <p className="mt-1 text-xs font-medium text-emerald-600">
          {item.stock > 0 ? `✓ Stok tersedia (${item.stock})` : "Stok habis"}
        </p>
      </CardContent>

      <CardFooter className="p-3.5 sm:p-4 pt-2 mt-auto">
        <Link href="/keranjang" className="block w-full cursor-pointer">
          <Button
            type="button"
            disabled={item.stock <= 0}
            className="w-full cursor-pointer rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold h-10 sm:h-11 text-sm"
          >
            + Keranjang
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}

function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
      {Array.from({ length: 8 }).map((_, idx) => (
        <div
          key={idx}
          className="h-[320px] rounded-2xl border border-gray-200/80 bg-gray-100/70 animate-pulse"
        />
      ))}
    </div>
  );
}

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

  const productsUrl = useMemo(() => {
    const params = new URLSearchParams();
    if (activeKategori !== "semua") {
      params.set("kategori", activeKategori);
    }
    if (searchQuery) {
      params.set("q", searchQuery);
    }
    const qs = params.toString();
    return qs ? `/products?${qs}` : "/products";
  }, [activeKategori, searchQuery]);

  const {
    data: produkRes,
    isLoading,
    error,
    mutate,
  } = useSWR<ApiListResponse<ApiProduct>>(productsUrl, fetcher);

  const filteredProducts = useMemo(() => {
    const items = produkRes?.data ?? [];
    return items.filter((item) => {
      const itemSlug = item.categorySlug || item.category?.slug || "";
      const matchKategori =
        activeKategori === "semua" || !itemSlug || itemSlug === activeKategori;
      const matchQuery =
        !searchQuery ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchKategori && matchQuery;
    });
  }, [produkRes, activeKategori, searchQuery]);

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
                  : "shrink-0 h-10 rounded-xl bg-transparent text-gray-700 hover:bg-gray-100 hover:text-[#292D35] focus-visible:ring-0 font-medium text-sm px-4 cursor-pointer"
              }
            >
              {kat.name}
            </Button>
          );
        })}
      </div>

      {/* Info jumlah produk */}
      <div className="mt-6 mb-4 flex items-center justify-between gap-3">
        <h2 className="text-base sm:text-lg font-bold text-[#292D35]">
          {activeKategori === "semua" ? "Semua Produk" : activeLabel}
        </h2>
        {!isLoading && !error && (
          <span className="text-xs sm:text-sm text-gray-500">
            {filteredProducts.length} Produk
          </span>
        )}
      </div>

      {/* Daftar produk */}
      {isLoading ? (
        <ProductGridSkeleton />
      ) : error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50/50 p-6 text-center">
          <p className="text-sm font-medium text-red-600">
            Gagal memuat data produk dari API.
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={() => mutate()}
            className="mt-3 rounded-xl cursor-pointer"
          >
            Coba Lagi
          </Button>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-gray-50/60 p-8 text-center">
          <p className="text-sm text-gray-600">
            Belum ada produk yang cocok dengan filter saat ini.
          </p>
          <Button
            type="button"
            onClick={() => handleSelectKategori("semua")}
            className="mt-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white cursor-pointer"
          >
            Reset Filter
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
          {filteredProducts.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}

export default function KatalogPage() {
  return (
    <main className="min-h-screen bg-gray-100/80 flex flex-col font-sans">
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

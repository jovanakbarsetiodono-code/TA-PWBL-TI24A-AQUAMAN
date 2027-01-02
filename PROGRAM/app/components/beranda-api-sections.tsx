"use client";

import Link from "next/link";
import useSWR from "swr";
import { ArrowRight, Star } from "lucide-react";
import { fetcher } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

interface ApiCategory {
  id: number;
  name: string;
  slug: string;
  image: string | null;
}

interface ApiProduct {
  id: string;
  name: string;
  slug: string;
  price: number;
  oldPrice?: number | null;
  stock: number;
  sold: number;
  rating: number;
  image: string | null;
  badge?: string | null;
}

interface ApiListResponse<T> {
  message: string;
  data: T[];
}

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
      <Link
        href="/katalog"
        className="relative block h-40 sm:h-48 lg:h-52 w-full overflow-hidden bg-white"
      >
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
      </Link>

      <CardContent className="flex flex-1 flex-col p-3.5 sm:p-4 pb-1.5">
        <Link href="/katalog" className="block">
          <h3 className="line-clamp-2 text-sm sm:text-base font-bold text-gray-900 leading-snug hover:text-orange-600 transition-colors min-h-[2.4rem] sm:min-h-[2.75rem]">
            {item.name}
          </h3>
        </Link>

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

export function KategoriSection() {
  const { data, isLoading, error } = useSWR<ApiListResponse<ApiCategory>>(
    "/categories",
    fetcher,
  );
  const categories = data?.data ?? [];

  return (
    <section className="max-w-7xl mx-auto px-3.5 sm:px-6 py-5 sm:py-8">
      <div className="flex items-start justify-between gap-2 mb-3.5 sm:mb-5">
        <div className="min-w-0">
          <h2 className="text-lg sm:text-[22px] font-bold tracking-tight text-gray-900 leading-tight">
            Kategori Produk
          </h2>
          <p className="text-xs sm:text-[13px] text-gray-500 mt-1 leading-snug max-w-full">
            Pilih kebutuhan kucingmu
          </p>
        </div>
        <Link href="/katalog" className="shrink-0 cursor-pointer">
          <Button
            type="button"
            variant="ghost"
            className="cursor-pointer text-orange-600 hover:text-orange-700 hover:bg-orange-50 text-[13px] sm:text-[15px] font-semibold px-2.5 sm:px-3 whitespace-nowrap"
          >
            Lihat Semua
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <p className="text-sm text-gray-500">Memuat kategori...</p>
      ) : error ? (
        <p className="text-sm text-red-500">Gagal memuat kategori dari API.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3.5 lg:gap-4">
          {categories.map((item) => (
            <Link
              key={item.id}
              href={`/katalog?kategori=${item.slug}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-gray-200/90 bg-white shadow-[0_2px_8px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md"
            >
              <div className="flex h-28 sm:h-36 lg:h-40 w-full items-center justify-center overflow-hidden bg-white">
                <img
                  src={resolveImage(item.image)}
                  alt={item.name}
                  className="h-full w-full object-cover object-center scale-100 group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="border-t border-gray-100 px-2.5 py-2 sm:px-3 sm:py-3 text-center text-[13px] sm:text-[15px] font-semibold text-gray-800 transition-colors group-hover:text-orange-600">
                {item.name}
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

export function RekomendasiSection() {
  const { data, isLoading, error } = useSWR<ApiListResponse<ApiProduct>>(
    "/products?limit=8",
    fetcher,
  );
  const products = data?.data ?? [];

  return (
    <section
      id="rekomendasi"
      className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-8"
    >
      <div className="flex items-end justify-between gap-4 mb-5">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            Produk Rekomendasi
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Produk pilihan dari berbagai kebutuhan kucingmu
          </p>
        </div>
        <Link href="/katalog" className="shrink-0 cursor-pointer">
          <Button
            type="button"
            variant="ghost"
            className="cursor-pointer text-orange-500 hover:text-orange-600 hover:bg-orange-50 text-sm sm:text-base font-semibold px-2.5 whitespace-nowrap"
          >
            Lihat Semua <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <p className="text-sm text-gray-500">Memuat produk rekomendasi...</p>
      ) : error ? (
        <p className="text-sm text-red-500">Gagal memuat produk dari API.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
          {products.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}

export function TerlarisSection() {
  const { data, isLoading, error } = useSWR<ApiListResponse<ApiProduct>>(
    "/products",
    fetcher,
  );
  const products = [...(data?.data ?? [])]
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 4);

  return (
    <section className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-8">
      <div className="flex items-end justify-between gap-4 mb-5">
        <div>
          <p className="text-[13px] font-bold uppercase tracking-wider text-orange-500 mb-1">
            FAVORIT PELANGGAN
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            Produk Terlaris
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Produk pilihan yang banyak diminati pecinta kucing.
          </p>
        </div>
        <Link href="/katalog" className="shrink-0 cursor-pointer">
          <Button
            type="button"
            variant="ghost"
            className="cursor-pointer text-orange-500 hover:text-orange-600 hover:bg-orange-50 text-sm sm:text-base font-semibold px-2.5 whitespace-nowrap"
          >
            Lihat Semua <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <p className="text-sm text-gray-500">Memuat produk terlaris...</p>
      ) : error ? (
        <p className="text-sm text-red-500">Gagal memuat produk dari API.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
          {products.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}

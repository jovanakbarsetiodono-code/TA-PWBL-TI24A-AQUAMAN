import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../components/navbar";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: {
    absolute: "Beranda | CATCARE",
  },
};


export default function BerandaPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      {/* area banner utama */}
      <section className="w-full mt-3">
        <img
          src="/banner.catcare.png"
          alt="Banner CATCARE"
          className="w-full h-[190px] sm:h-auto object-cover object-center sm:object-center"
        />
      </section>

      {/* Kategori Produk */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex items-start justify-between mb-4 sm:mb-6">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900">
              Kategori Produk
            </h2>
            <p className="text-sm text-gray-500 mt-0.5">
              Pilih kebutuhan kucingmu
            </p>
          </div>
          <Link href="/katalog">
            <Button
              type="button"
              variant="ghost"
              className="text-orange-600 hover:text-orange-700 hover:bg-orange-50 text-sm font-semibold px-3"
            >
              Lihat Semua
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}

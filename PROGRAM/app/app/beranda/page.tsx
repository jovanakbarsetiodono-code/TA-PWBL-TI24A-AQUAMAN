import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../components/navbar";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  KategoriSection,
  RekomendasiSection,
  TerlarisSection,
} from "@/components/beranda-api-sections";

export const metadata: Metadata = {
  title: {
    absolute: "Beranda | CATCARE",
  },
};

const artikelCatpedia = [
  {
    id: "cara-merawat-kucing",
    kategori: "PERAWATAN",
    judul: "Cara Merawat Kucing agar Tetap Sehat",
    ringkasan: "Pelajari kebiasaan sederhana untuk menjaga kesehatan kucing.",
    href: "/catpedia",
  },
  {
    id: "panduan-memilih-makanan-kucing",
    kategori: "MAKANAN",
    judul: "Panduan Memilih Makanan Kucing",
    ringkasan: "Kenali jenis makanan yang sesuai dengan kebutuhan kucingmu.",
    href: "/catpedia",
  },
  {
    id: "tips-grooming-kucing",
    kategori: "GROOMING",
    judul: "Tips Grooming Kucing di Rumah",
    ringkasan: "Tips menjaga bulu dan kebersihan kucing agar tetap nyaman.",
    href: "/catpedia",
  },
];

export default function BerandaPage() {
  return (
    <main className="min-h-screen bg-gray-100/80">
      <Navbar />

      <section className="w-full mt-3">
        <img
          src="/banner.catcare.png"
          alt="Banner CATCARE"
          className="w-full h-[190px] sm:h-auto object-cover object-center"
        />
      </section>

      <KategoriSection />
      <RekomendasiSection />

      <section className="max-w-7xl mx-auto px-3.5 sm:px-6 pb-6 sm:pb-8">
        <Link
          href="/katalog"
          className="block overflow-hidden rounded-2xl shadow-sm"
        >
          <img
            src="/promo-catcare.png"
            alt="Promo CATCARE"
            className="w-full h-auto object-cover"
          />
        </Link>
      </section>

      <TerlarisSection />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 pb-4 sm:pb-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-orange-500 text-sm font-semibold">CATPEDIA</p>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">
              Informasi Perawatan
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Tips sederhana untuk menjaga kucing tetap sehat.
            </p>
          </div>
          <Link href="/catpedia" className="shrink-0 cursor-pointer">
            <Button
              type="button"
              variant="ghost"
              className="cursor-pointer text-orange-500 hover:text-orange-600 hover:bg-orange-50 text-sm sm:text-base font-semibold px-2.5 whitespace-nowrap"
            >
              Lihat Semua
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 mt-5">
          {artikelCatpedia.map((artikel) => (
            <Card
              key={artikel.id}
              className="rounded-2xl border-0 border-none ring-0 bg-white shadow-sm py-0"
            >
              <CardContent className="p-5 sm:p-6">
                <p className="text-orange-500 text-xs sm:text-sm font-semibold">
                  {artikel.kategori}
                </p>
                <h3 className="mt-2 font-bold text-base sm:text-lg text-gray-800 leading-snug">
                  {artikel.judul}
                </h3>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                  {artikel.ringkasan}
                </p>
                <Link
                  href={artikel.href}
                  className="inline-block mt-4 cursor-pointer"
                >
                  <Button
                    type="button"
                    variant="link"
                    className="cursor-pointer h-auto p-0 text-orange-500 hover:text-orange-600 text-sm font-semibold"
                  >
                    Baca Selengkapnya →
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}

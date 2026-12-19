import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../components/navbar";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: {
    absolute: "Beranda | CATCARE",
  },
};

const kategoriProduk = [
  {
    nama: "Makanan",
    slug: "makanan",
    gambar: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119",
    modeGambar: "object-cover object-center",
    paddingWadah: "p-0",
    skalaGambar: "scale-100 group-hover:scale-[1.03]",
  },
  {
    nama: "Vitamin",
    slug: "vitamin",
    gambar: "/vitamin-kucing.png",
    modeGambar: "object-contain object-center",
    paddingWadah: "px-2 py-1",
    skalaGambar: "scale-100 group-hover:scale-[1.03]",
  },
  {
    nama: "Pasir",
    slug: "pasir",
    gambar: "/pasir-kucing.png",
    modeGambar: "object-cover object-center",
    paddingWadah: "p-0",
    skalaGambar: "scale-100 group-hover:scale-[1.03]",
  },
  {
    nama: "Obat",
    slug: "obat",
    gambar: "/image/obat/obat-tetes-mata.jpg",
    modeGambar: "object-cover object-top",
    paddingWadah: "p-0",
    skalaGambar: "scale-100 group-hover:scale-[1.03]",
  },
  {
    nama: "Aksesoris",
    slug: "aksesoris",
    gambar: "/image/aksesori/kalung-kucing.webp",
    modeGambar: "object-cover object-top",
    paddingWadah: "p-0",
    skalaGambar: "scale-100 group-hover:scale-[1.03]",
  },
];

export default function BerandaPage() {
  return (
    <main className="min-h-screen bg-gray-100/80">
      <Navbar />

      {/* area banner utama */}
      <section className="w-full mt-3">
        <img
          src="/banner.catcare.png"
          alt="Banner CATCARE"
          className="w-full h-[190px] sm:h-auto object-cover object-center"
        />
      </section>

      {/* Kategori Produk */}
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
          <Link href="/katalog" className="shrink-0">
            <Button
              type="button"
              variant="ghost"
              className="text-orange-600 hover:text-orange-700 hover:bg-orange-50 text-[13px] sm:text-[15px] font-semibold px-2.5 sm:px-3 whitespace-nowrap"
            >
              Lihat Semua
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3.5 lg:gap-4">
          {kategoriProduk.map((item) => (
            <Link
              key={item.slug}
              href={`/katalog?kategori=${item.slug}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-gray-200/90 bg-white shadow-[0_2px_8px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md"
            >
              <div
                className={`flex h-28 sm:h-36 lg:h-40 w-full items-center justify-center overflow-hidden bg-white ${item.paddingWadah}`}
              >
                <img
                  src={item.gambar}
                  alt={item.nama}
                  className={`h-full w-full ${item.modeGambar} ${item.skalaGambar} transition-transform duration-300`}
                />
              </div>
              <div className="border-t border-gray-100 px-2.5 py-2 sm:px-3 sm:py-3 text-center text-[13px] sm:text-[15px] font-semibold text-gray-800 transition-colors group-hover:text-orange-600">
                {item.nama}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Produk Rekomendasi */}
      <section
        id="rekomendasi"
        className="max-w-7xl mx-auto px-3.5 sm:px-6 py-5 sm:py-8"
      >
        <div className="flex items-start justify-between gap-2 mb-3.5 sm:mb-5">
          <div className="min-w-0">
            <h2 className="text-lg sm:text-[22px] font-bold tracking-tight text-gray-900 leading-tight">
              Produk Rekomendasi
            </h2>
            <p className="text-xs sm:text-[13px] text-gray-500 mt-1 leading-snug max-w-full">
              Produk pilihan dari berbagai kebutuhan kucingmu
            </p>
          </div>
          <Link href="/katalog" className="shrink-0">
            <Button
              type="button"
              variant="ghost"
              className="text-orange-600 hover:text-orange-700 hover:bg-orange-50 text-[13px] sm:text-[15px] font-semibold px-2.5 sm:px-3 whitespace-nowrap"
            >
              Lihat Semua →
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}

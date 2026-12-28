import type { Metadata } from "next";
import Link from "next/link";
import { Star } from "lucide-react";
import Navbar from "../../components/navbar";
import Footer from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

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

const produkRekomendasi = [
  {
    id: "meo-wet-food",
    nama: "Me-O Wet Food Tuna for Kitten 80g",
    harga: "Rp8.000",
    rating: "4.8",
    stok: "Stok tersedia",
    terjual: "640",
    badge: "Favorit",
    gambar: "/image/makanan/meo-wet-food-tuna-kitten.jpg",
  },
  {
    id: "whiskas-tuna",
    nama: "Whiskas Tuna Adult 1.2kg",
    harga: "Rp85.000",
    rating: "4.9",
    stok: "Stok tersedia",
    terjual: "1,2 rb",
    badge: "Terlaris",
    gambar: "/image/makanan/whiskas-tuna-adult.jpg",
  },
  {
    id: "nutri-plus",
    nama: "Vitamin Kucing Nutri Plus",
    harga: "Rp45.000",
    rating: "4.8",
    stok: "Stok tersedia",
    terjual: "560",
    badge: "Pilihan",
    gambar: "/image/vitamin/nutri-plus.jpg",
  },
  {
    id: "minyak-ikan",
    nama: "Suplemen Minyak Ikan Kucing",
    harga: "Rp58.000",
    rating: "4.8",
    stok: "Stok tersedia",
    terjual: "320",
    badge: null,
    gambar: "/image/vitamin/minyak-ikan-kucing.jpg",
  },
  {
    id: "pasir-gumpal-wangi",
    nama: "Pasir Gumpal Wangi 10L",
    harga: "Rp65.000",
    rating: "4.8",
    stok: "Stok tersedia",
    terjual: "720",
    badge: "Terlaris",
    gambar: "/image/pasir/pasir.kucing.jpg",
  },
  {
    id: "pasir-tofu-natural",
    nama: "Pasir Tofu Natural 6L",
    harga: "Rp55.000",
    rating: "4.9",
    stok: "Stok tersedia",
    terjual: "380",
    badge: null,
    gambar: "/image/pasir/pasir-tofu-natural.jpg",
  },
  {
    id: "mainan-bola-kucing",
    nama: "Mainan Bola Kucing",
    harga: "Rp15.000",
    rating: "4.9",
    stok: "Stok tersedia",
    terjual: "980",
    badge: "Favorit",
    gambar: "/image/aksesori/mainan-bola-kucing.jpg",
  },
  {
    id: "tempat-makan-kucing",
    nama: "Tempat Makan Kucing",
    harga: "Rp32.000",
    rating: "4.8",
    stok: "Stok tersedia",
    terjual: "390",
    badge: null,
    gambar: "/image/aksesori/tempat-makan-kucing.webp",
  },
];

const produkTerlaris = [
  {
    id: "royal-canin-kitten",
    nama: "Royal Canin Kitten 2kg",
    harga: "Rp350.000",
    rating: "4.9",
    stok: "Stok tersedia",
    terjual: "1,1 rb",
    badge: "Terlaris",
    gambar: "/image/makanan/royal-canin-kitten.jpg",
  },
  {
    id: "mainan-bola-kucing",
    nama: "Mainan Bola Kucing",
    harga: "Rp15.000",
    rating: "4.9",
    stok: "Stok tersedia",
    terjual: "980",
    badge: "Terlaris",
    gambar: "/image/aksesori/mainan-bola-kucing.jpg",
  },
  {
    id: "pasir-bentonite-markotop",
    nama: "Pasir Bentonite Markotop Aroma Baby Powder",
    harga: "Rp55.000",
    rating: "4.9",
    stok: "Stok tersedia",
    terjual: "940",
    badge: "Terlaris",
    gambar: "/image/pasir/pasir-markotop-baby-powder.jpg",
  },
  {
    id: "meo-wet-food",
    nama: "Me-O Wet Food Tuna for Kitten 80g",
    harga: "Rp8.000",
    rating: "4.8",
    stok: "Stok tersedia",
    terjual: "640",
    badge: "Terlaris",
    gambar: "/image/makanan/meo-wet-food-tuna-kitten.jpg",
  },
];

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

      {/* area banner utama */}
      <section className="w-full mt-3">
        <img
          src="/banner.catcare.png"
          alt="Banner CATCARE"
          className="w-full h-[190px] sm:h-auto object-cover object-center"
        />
      </section>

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
              Lihat Semua →
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
          {produkRekomendasi.map((item) => (
            <Card
              key={item.id}
              className="flex h-full flex-col gap-0 overflow-hidden rounded-2xl border border-gray-200/80 bg-white py-0 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <Link
                href="/katalog"
                className="relative block h-40 sm:h-48 lg:h-52 w-full overflow-hidden bg-white"
              >
                <img
                  src={item.gambar}
                  alt={item.nama}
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
                    {item.nama}
                  </h3>
                </Link>

                <p className="mt-2 text-base sm:text-lg font-bold text-orange-500">
                  {item.harga}
                </p>

                <div className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
                  <span className="inline-flex items-center gap-1 font-semibold text-amber-500">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {item.rating}
                  </span>
                  <span>-</span>
                  <span className="truncate">{item.terjual} terjual</span>
                </div>

                <p className="mt-1 text-xs font-medium text-emerald-600">
                  ✓ {item.stok}
                </p>
              </CardContent>

              <CardFooter className="p-3.5 sm:p-4 pt-2 mt-auto">
                <Link href="/keranjang" className="block w-full cursor-pointer">
                  <Button
                    type="button"
                    className="w-full cursor-pointer rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold h-10 sm:h-11 text-sm"
                  >
                    + Keranjang
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* promo */}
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

      {/* produk terlaris */}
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
              Lihat Semua →
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
          {produkTerlaris.map((item) => (
            <Card
              key={item.id}
              className="flex h-full flex-col gap-0 overflow-hidden rounded-2xl border border-gray-200/80 bg-white py-0 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <Link
                href="/katalog"
                className="relative block h-40 sm:h-48 lg:h-52 w-full overflow-hidden bg-white"
              >
                <img
                  src={item.gambar}
                  alt={item.nama}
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
                    {item.nama}
                  </h3>
                </Link>

                <p className="mt-2 text-base sm:text-lg font-bold text-orange-500">
                  {item.harga}
                </p>

                <div className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
                  <span className="inline-flex items-center gap-1 font-semibold text-amber-500">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {item.rating}
                  </span>
                  <span>-</span>
                  <span className="truncate">{item.terjual} terjual</span>
                </div>

                <p className="mt-1 text-xs font-medium text-emerald-600">
                  ✓ {item.stok}
                </p>
              </CardContent>

              <CardFooter className="p-3.5 sm:p-4 pt-2 mt-auto">
                <Link href="/keranjang" className="block w-full cursor-pointer">
                  <Button
                    type="button"
                    className="w-full cursor-pointer rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold h-10 sm:h-11 text-sm"
                  >
                    + Keranjang
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Catpedia */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 pb-12 sm:pb-16">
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

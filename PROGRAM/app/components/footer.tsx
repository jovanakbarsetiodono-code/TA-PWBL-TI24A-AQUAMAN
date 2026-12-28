import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-6 sm:mt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 sm:py-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-6 sm:gap-8">
          {/* Identitas CATCARE */}
          <div className="col-span-2 sm:col-span-3 md:col-span-1">
            <img
              src="/logocatcare2.png"
              alt="CATCARE"
              className="w-32 sm:w-40 h-auto"
            />
            <p className="mt-2.5 sm:mt-3 text-gray-400 text-[13px] sm:text-sm leading-relaxed max-w-sm">
              Platform digital untuk kebutuhan dan perawatan kucing
              kesayanganmu.
            </p>
          </div>

          {/* Belanja */}
          <div>
            <Link
              href="/katalog"
              className="font-bold text-sm sm:text-base hover:text-orange-400 transition-colors cursor-pointer"
            >
              Belanja
            </Link>

            <ul className="mt-2.5 sm:mt-3 space-y-1.5 sm:space-y-2 text-[13px] sm:text-sm text-gray-400">
              <li>
                <Link
                  href="/katalog?kategori=Makanan"
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Makanan
                </Link>
              </li>
              <li>
                <Link
                  href="/katalog?kategori=Vitamin"
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Vitamin
                </Link>
              </li>
              <li>
                <Link
                  href="/katalog?kategori=Obat"
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Obat
                </Link>
              </li>
              <li>
                <Link
                  href="/katalog?kategori=Pasir"
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Pasir
                </Link>
              </li>
              <li>
                <Link
                  href="/katalog?kategori=Aksesoris"
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Aksesoris
                </Link>
              </li>
            </ul>
          </div>

          {/* CATCARE */}
          <div>
            <h4 className="font-bold text-sm sm:text-base">CATCARE</h4>

            <ul className="mt-2.5 sm:mt-3 space-y-1.5 sm:space-y-2 text-[13px] sm:text-sm text-gray-400">
              <li>
                <Link
                  href="/rekomendasi"
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Rekomendasi Produk
                </Link>
              </li>
              <li>
                <Link
                  href="/catpedia"
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Catpedia
                </Link>
              </li>
              <li>
                <Link
                  href="/cat-care"
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Cat Care
                </Link>
              </li>
              <li>
                <Link
                  href="/my-cat"
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  My Cat
                </Link>
              </li>
            </ul>
          </div>

          {/* Bantuan */}
          <div className="col-span-2 sm:col-span-1">
            <h4 className="font-bold text-sm sm:text-base">Bantuan</h4>

            <ul className="mt-2.5 sm:mt-3 flex flex-wrap gap-x-5 gap-y-1.5 sm:block sm:space-y-2 text-[13px] sm:text-sm text-gray-400">
              <li>
                <Link
                  href="/bantuan"
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Pusat Bantuan
                </Link>
              </li>
              <li>
                <Link
                  href="/tentang"
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link
                  href="/kontak"
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Hubungi Kami
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-6 sm:mt-8 pt-4 sm:pt-5 text-center text-xs sm:text-sm text-gray-500">
          © 2026 CATCARE. Semua hak dilindungi.
        </div>
      </div>
    </footer>
  );
}

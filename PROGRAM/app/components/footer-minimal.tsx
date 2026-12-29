import Link from "next/link";

export default function FooterMinimal() {
  return (
    <footer className="mt-10 border-t border-gray-800 bg-gray-900 text-gray-400">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs sm:flex-row sm:px-6 sm:text-sm">
        <p className="text-center sm:text-left">
          &copy; 2026 <span className="font-semibold text-white">CATCARE</span>.
          Semua hak dilindungi.
        </p>

        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <Link href="/beranda" className="transition-colors hover:text-white">
            Beranda
          </Link>
          <Link href="/katalog" className="transition-colors hover:text-white">
            Katalog
          </Link>
          <Link href="/catpedia" className="transition-colors hover:text-white">
            Catpedia
          </Link>
          <Link href="/bantuan" className="transition-colors hover:text-white">
            Bantuan
          </Link>
        </nav>
      </div>
    </footer>
  );
}

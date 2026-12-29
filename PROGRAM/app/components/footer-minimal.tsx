import Link from "next/link";

const footerLinks = [
  { label: "Beranda", href: "/beranda" },
  { label: "Katalog", href: "/katalog" },
  { label: "Catpedia", href: "/catpedia" },
  { label: "Bantuan", href: "/bantuan" },
];

export default function FooterMinimal() {
  return (
    <footer className="w-full bg-[#1B2432] text-slate-300 border-t-2 border-orange-500/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
        <div className="text-center sm:text-left">
          <p className="font-semibold text-white">CATCARE</p>
          <p className="text-slate-400 mt-0.5">
            © 2026 CATCARE. Semua kebutuhan kucing dalam satu tempat.
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center justify-center gap-5"
        >
          {footerLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-orange-400"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}

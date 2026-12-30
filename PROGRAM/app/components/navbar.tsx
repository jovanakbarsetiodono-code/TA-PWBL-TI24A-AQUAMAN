"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const menuItems = [
    { name: "Beranda", href: "/" },
    { name: "Katalog", href: "/katalog" },
    { name: "Rekomendasi", href: "/rekomendasi" },
    { name: "Catpedia", href: "/catpedia" },
    { name: "Cat Care", href: "/cat-care" },
    { name: "My Cat", href: "/my-cat" },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    router.push(`/katalog?search=${encodeURIComponent(trimmed)}`);
  };

  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-5">
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          <Link href="/" className="shrink-0 h-12 flex items-center">
            <img
              src="/logocatcare.png"
              alt="CATCARE"
              className="w-36 sm:w-50 h-42 object-contain"
            />
          </Link>

          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-xl mx-4 items-center bg-white border border-black rounded-full overflow-hidden focus-within:ring-2 focus-within:ring-orange-500"
          >
            <input
              type="text"
              placeholder="Cari kebutuhan kucing..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-5 py-2.5 text-sm font-semibold placeholder:font-semibold text-black bg-transparent focus:outline-none"
            />
            <Button
              type="submit"
              aria-label="Cari"
              className="bg-orange-600 hover:bg-orange-700 text-white border-l border-black rounded-none rounded-r-full px-8 h-11 shrink-0 cursor-pointer"
            >
              <Search className="w-5 h-5 stroke-[2.25]" />
            </Button>
          </form>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              href="/keranjang"
              aria-label="Keranjang Belanja"
              className="p-2 text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-full transition"
            >
              <ShoppingCart className="w-6 h-6" />
            </Link>

            <Button
              type="button"
              onClick={() => router.push("/login")}
              className="bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-full px-4 sm:px-5 h-9 text-sm transition shrink-0 cursor-pointer"
            >
              Login
            </Button>
          </div>
        </div>

        <form
          onSubmit={handleSearch}
          className="flex md:hidden items-center mt-3 bg-white border border-black rounded-full overflow-hidden focus-within:ring-2 focus-within:ring-orange-500"
        >
          <input
            type="text"
            placeholder="Cari kebutuhan kucing..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 text-sm font-semibold placeholder:font-semibold text-black bg-transparent focus:outline-none"
          />
          <Button
            type="submit"
            aria-label="Cari"
            className="bg-orange-600 hover:bg-orange-700 text-white border-l border-black rounded-none rounded-r-full px-4 h-10 shrink-0 cursor-pointer"
          >
            <Search className="w-4 h-4 stroke-[2.25]" />
          </Button>
        </form>

        <div className="flex items-center gap-6 sm:gap-8 overflow-x-auto whitespace-nowrap border-t mt-4 pt-3 pb-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-semibold text-sm sm:text-base transition ${
                  isActive
                    ? "text-orange-600 font-bold"
                    : "text-gray-600 hover:text-orange-500"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

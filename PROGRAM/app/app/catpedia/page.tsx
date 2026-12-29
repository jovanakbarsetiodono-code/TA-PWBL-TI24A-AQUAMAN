"use client";

import Navbar from "@/components/navbar";
import FooterMinimal from "@/components/footer-minimal";

interface Article {
  slug: string;
  category: "Perawatan" | "Makanan" | "Grooming" | "Kesehatan";
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
}

export default function CatpediaPage() {
  return (
    <main className="min-h-screen bg-[#FFF9F1] flex flex-col">
      <Navbar />

      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 pt-8 pb-12 flex-1" />

      <FooterMinimal />
    </main>
  );
}

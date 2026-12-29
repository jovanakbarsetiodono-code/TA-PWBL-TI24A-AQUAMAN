import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/navbar";
import FooterMinimal from "@/components/footer-minimal";
import { getArticleBySlug } from "@/lib/catpedia-data";

interface ArticleDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ArticleDetailPage({
  params,
}: ArticleDetailPageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return (
      <main className="min-h-screen bg-[#FFF9F1] flex flex-col font-sans">
        <Navbar />
        <section className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-14 flex-1 text-center">
          <div className="bg-white rounded-2xl border border-orange-100/80 p-8 shadow-xs">
            <h1 className="text-xl font-bold text-[#292D35] mb-2">
              Artikel tidak ditemukan
            </h1>
            <p className="text-sm text-gray-500 mb-6">
              Panduan yang kamu cari tidak tersedia atau tautannya sudah berubah.
            </p>
            <Link
              href="/catpedia"
              className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600 hover:text-orange-700"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali ke Catpedia</span>
            </Link>
          </div>
        </section>
        <FooterMinimal />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFF9F1] flex flex-col font-sans">
      <Navbar />
      <section className="max-w-4xl w-full mx-auto px-4 sm:px-6 pt-8 pb-14 flex-1">
        <div className="mb-6">
          <Link
            href="/catpedia"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-600 hover:text-orange-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Catpedia</span>
          </Link>
        </div>

        <h1 className="text-2xl font-bold text-[#292D35]">{article.title}</h1>
      </section>
      <FooterMinimal />
    </main>
  );
}

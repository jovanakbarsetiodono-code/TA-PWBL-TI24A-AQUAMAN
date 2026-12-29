import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import Navbar from "@/components/navbar";
import FooterMinimal from "@/components/footer-minimal";
import { getArticleBySlug } from "@/lib/catpedia-data";

interface ArticleDetailPageProps {
  params: Promise<{ slug: string }>;
}

const badgeClass = "bg-orange-50 text-orange-600 border-orange-200/70";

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

        <article className="bg-white rounded-2xl border border-orange-100/80 p-6 sm:p-10 shadow-xs">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full border ${badgeClass}`}
            >
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
              <Clock className="w-3.5 h-3.5" />
              <span>{article.readTime}</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#292D35] tracking-tight leading-snug mb-4">
            {article.title}
          </h1>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed pb-6 border-b border-orange-100">
            {article.excerpt}
          </p>
        </article>
      </section>

      <FooterMinimal />
    </main>
  );
}

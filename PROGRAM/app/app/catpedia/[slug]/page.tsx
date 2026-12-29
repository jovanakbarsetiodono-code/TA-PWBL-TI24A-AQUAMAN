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

  return (
    <main className="min-h-screen bg-[#FFF9F1] flex flex-col font-sans">
      <Navbar />
      <section className="max-w-4xl w-full mx-auto px-4 sm:px-6 pt-8 pb-14 flex-1">
        <h1 className="text-2xl font-bold text-[#292D35]">
          {article?.title}
        </h1>
      </section>
      <FooterMinimal />
    </main>
  );
}

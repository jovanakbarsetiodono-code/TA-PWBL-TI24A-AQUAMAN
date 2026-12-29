import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import Navbar from "@/components/navbar";
import FooterMinimal from "@/components/footer-minimal";
import {
  articles,
  getArticleBySlug,
  type ArticleCategory,
} from "@/lib/catpedia-data";

interface ArticleDetailPageProps {
  params: Promise<{ slug: string }>;
}

const badgeClass = "bg-orange-50 text-orange-600 border-orange-200/70";

const navbarFallback = (
  <div className="h-16 w-full bg-white border-b border-orange-100/80" />
);

const extraNotes: Record<ArticleCategory, string[]> = {
  Perawatan: [
    "Di rumah, hal yang paling sering kelewat biasanya justru soal kebiasaan kecil sehari-hari. Mangkuk air yang cuma ditambah tanpa dicuci bakal ninggalin lapisan licin di pinggirnya, dan banyak kucing otomatis jadi males minum gara-gara bau itu. Lebih aman kalau air diganti tiap pagi dan sore sambil dibilas sebentar pakai air mengalir. Kalau kucingmu termasuk susah minum, taruh dua mangkuk di lokasi berbeda yang jauh dari litter box karena kucing cenderung nggak suka makan atau minum terlalu dekat dengan tempat buang airnya.",
    "Soal litter box juga nggak kalah ngaruh ke kenyamanan mereka. Kalau cuma dibersihkan dua hari sekali, bau amonia cepat naik dan bikin kucing nahan pipis atau malah buang air sembarangan di pojok kamar. Untuk yang pelihara lebih dari satu kucing, sediakan bak pasir tambahan supaya mereka nggak rebutan atau saling ngintip pas lagi di dalam. Biasanya setelah rutinitas air dan pasir ini beres, perubahan kecil seperti bau rumah yang lebih bersih dan kucing yang lebih santai langsung kerasa dalam beberapa hari.",
    "Selain itu, sempatkan waktu sekitar 10 sampai 15 menit tiap hari buat ngajak main pakai pancingan atau mainan kejar-kejaran sederhana. Kucing rumahan yang seharian cuma tidur gampang bosan, berat badannya cepat naik, dan kadang jadi rewel pas malam. Rutinitas main yang singkat tapi rutin juga bikin kamu lebih gampang notice kalau suatu hari geraknya melambat atau mood-nya berubah.",
  ],
  Makanan: [
    "Kalau lagi mau ganti merek makanan atau naik dari varian kitten ke adult, jangan langsung diganti 100% dalam sehari. Campur dulu makanan lama dan baru dengan porsi bertahap selama kurang lebih satu minggu supaya lambung dan pencernaannya sempat beradaptasi. Banyak kasus kucing mendadak muntah atau pup lembek padahal makanannya cocok-cocok saja, cuma gara-gara perubahannya terlalu mendadak.",
    "Saat baca bagian belakang kemasan, biasanya orang cuma fokus ke harga per kilo atau rasa yang ditulis besar di depan. Padahal urutan komposisi di baris paling atas jauh lebih penting: pastikan sumber protein hewani jelas (misalnya ayam, ikan, atau daging) dan bukan dominan tepung atau pengisi saja. Kalau kucingmu banyak makan dry food, selingi wet food sesekali buat ngebantu asupan cairan hariannya tetap terjaga.",
    "Urusan camilan juga perlu dibatasi. Snack memang ampuh buat ngebujuk pas lagi potong kuku atau nyisir bulu, tapi kalau dikasih terlalu sering tanpa ngurangin porsi makan utama, kucing bakal gampang pilih-pilih makanan dan berat badannya pelan-pelan naik tanpa sadar. Tetap pakai takaran makan yang jelas dan usahakan jadwal makannya nggak lompat-lompat tiap hari.",
  ],
  Grooming: [
    "Kendala paling umum saat grooming di rumah biasanya karena nunggu bulu sudah telanjur gimbal baru mulai disisir. Begitu ketarik sedikit, kucing langsung trauma dan besoknya kabur tiap lihat sisir. Lebih ringan kalau dibiasakan sebentar saja—cukup tiga sampai lima menit—pas kucing lagi ngantuk atau habis makan dan posisinya santai di dekatmu.",
    "Pas mau potong kuku, nggak perlu memaksa selesai semua jari dalam satu waktu. Kalau kucing sudah mulai gelisah, ekornya kipas-kipas kencang, atau mulai ngeluarin suara geraman, berhenti dulu dan lanjut lagi beberapa jam kemudian. Pastikan yang dipotong cuma ujung putih beningnya saja dan jangan sampai kena bagian merah muda di dalamnya supaya nggak berdarah dan bikin dia kapok.",
    "Kalau memang perlu dimandikan, siapkan semua perlengkapan sebelum kucing dibawa masuk kamar mandi: handuk kering, sampo khusus kucing, dan air hangat suam-suam kuku. Hindari menyiram area wajah secara langsung karena mereka paling nggak nyaman di bagian itu. Setelah selesai, keringkan sampai benar-benar tidak lembap terutama di sela jari dan lipatan telinga supaya nggak gampang jamuran.",
  ],
  Kesehatan: [
    "Kucing punya naluri kuat buat nyembunyiin rasa sakitnya. Waktu manusia sudah lihat kucing jelas-jelas lemas, biasanya kondisinya sudah berjalan beberapa hari sebelumnya. Itu sebabnya perubahan kecil seperti tiba-tiba sering ngumpet di bawah kasur, porsi makan turun separuh dari biasanya, atau frekuensi pipis berubah perlu langsung diperhatikan walaupun dari luar kelihatan normal.",
    "Ada baiknya kamu simpan catatan singkat di HP setiap kali muncul hal yang janggal: tanggal mulai nggak mau makan, bentuk pup atau muntahannya, dan apakah masih mau minum air. Detail sederhana kayak gitu kepakai banget pas lagi konsultasi ke dokter hewan karena mereka nggak perlu nebak-nebak durasi gejalanya dari nol.",
    "Untuk vaksinasi dan obat cacing, usahakan tetap ngikutin jadwal yang disaranin klinik walaupun kucingmu murni di dalam rumah dan nggak pernah keluar. Virus atau telur parasit tetap bisa kebawa masuk lewat alas kaki, baju, atau paket yang datang dari luar. Kalau sampai muncul tanda darurat seperti napas terengah-engah, muntah berulang, atau seharian nggak bisa pipis, langsung bawa ke dokter hewan tanpa nunggu besok.",
  ],
};

function getRelatedArticles(currentSlug: string, category: ArticleCategory) {
  const others = articles.filter((item) => item.slug !== currentSlug);
  const sameCategory = others.filter((item) => item.category === category);
  const otherCategories = others.filter((item) => item.category !== category);

  return [...sameCategory, ...otherCategories].slice(0, 3);
}

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticleDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Artikel Tidak Ditemukan | CATCARE",
      description: "Panduan edukasi perawatan kucing di Catpedia CATCARE.",
    };
  }

  return {
    title: `${article.title} | CATCARE`,
    description: article.excerpt,
  };
}

async function ArticleDetailContent({ params }: ArticleDetailPageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return (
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
    );
  }

  const notes = extraNotes[article.category];
  const relatedArticles = getRelatedArticles(article.slug, article.category);

  return (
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

      <article className="bg-white rounded-2xl border border-orange-100/90 p-6 sm:p-10 shadow-xs">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span
            className={`text-xs font-semibold px-3 py-1 rounded-full border ${badgeClass}`}
          >
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
            <Clock className="w-3.5 h-3.5 text-orange-400" />
            <span>{article.readTime}</span>
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#292D35] tracking-tight leading-snug mb-4">
          {article.title}
        </h1>

        <p className="text-sm sm:text-base text-gray-600 leading-relaxed pb-6 mb-7 border-b border-orange-100">
          {article.excerpt}
        </p>

        <div className="space-y-5 text-[15px] sm:text-base text-[#374151] leading-[1.85]">
          {article.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}

          {notes.map((note, index) => (
            <p key={`note-${index}`}>{note}</p>
          ))}
        </div>

        <div className="mt-9 pt-5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-500">
          <span>CATCARE • {article.category}</span>
          <Link
            href="/katalog"
            className="font-semibold text-orange-600 hover:text-orange-700 transition-colors"
          >
            Cek perlengkapan di katalog →
          </Link>
        </div>
      </article>

      {relatedArticles.length > 0 && (
        <div className="mt-10">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="text-lg sm:text-xl font-bold text-[#292D35]">
              Artikel Terkait
            </h2>
            <Link
              href="/catpedia"
              className="text-xs sm:text-sm font-semibold text-orange-600 hover:text-orange-700 transition-colors"
            >
              Lihat semua →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedArticles.map((related) => (
              <Link
                key={related.slug}
                href={`/catpedia/${related.slug}`}
                className="group bg-white rounded-2xl border border-orange-100/90 p-5 shadow-xs flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm hover:border-orange-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${badgeClass}`}
                    >
                      {related.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-gray-400">
                      <Clock className="w-3 h-3 text-orange-400" />
                      <span>{related.readTime}</span>
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-[#292D35] leading-snug mb-2 transition-colors group-hover:text-orange-600">
                    {related.title}
                  </h3>

                  <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                    {related.excerpt}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-end text-xs font-semibold text-orange-500 group-hover:text-orange-600">
                  <span>Baca</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform duration-200 group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default function ArticleDetailPage({ params }: ArticleDetailPageProps) {
  return (
    <main className="min-h-screen bg-[#FFF9F1] flex flex-col font-sans">
      <Suspense fallback={navbarFallback}>
        <Navbar />
      </Suspense>

      <Suspense
        fallback={
          <section className="max-w-4xl w-full mx-auto px-4 sm:px-6 pt-8 pb-14 flex-1">
            <div className="h-72 rounded-2xl bg-white border border-orange-100/80 animate-pulse" />
          </section>
        }
      >
        <ArticleDetailContent params={params} />
      </Suspense>

      <FooterMinimal />
    </main>
  );
}

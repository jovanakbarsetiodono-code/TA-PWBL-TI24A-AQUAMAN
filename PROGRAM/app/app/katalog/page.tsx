import Navbar from "@/components/navbar";
import FooterMinimal from "@/components/footer-minimal";

export default function KatalogPage() {
  return (
    <main className="min-h-screen bg-[#FFF9F1] flex flex-col font-sans">
      <Navbar />
      <div className="flex-1" />
      <FooterMinimal />
    </main>
  );
}

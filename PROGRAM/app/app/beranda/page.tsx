import type { Metadata } from "next";
import Navbar from "../../components/navbar";

export const metadata: Metadata = {
  title: {
    absolute: "Beranda | CATCARE",
  },
};

export default function BerandaPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      {/* area banner utama */}
      <section className="w-full mt-3">
        <img
          src="/banner.catcare.png"
          alt="Banner CATCARE"
          className="w-full h-[190px] sm:h-auto object-cover object-center sm:object-center"
        />
      </section>
    </main>
  );
}

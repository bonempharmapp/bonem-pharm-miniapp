import Image from "next/image";
import Link from "next/link";
import MedicineCard from "@/components/MedicineCard";
import { supabase } from "@/lib/supabase";
import SearchBar from "@/components/SearchBar";

export default async function Home() {
  const { data: medicines, error } = await supabase
    .from("medicines")
    .select("*");

  // 👇 Diagnostika
  console.log("MEDICINES =", medicines);
  console.log("ERROR =", error);

  if (error) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="max-w-3xl rounded-xl bg-white p-6 shadow-lg">
          <h1 className="mb-4 text-2xl font-bold text-red-600">
            Supabase xatosi
          </h1>

          <pre className="overflow-auto text-sm">
            {JSON.stringify(error, null, 2)}
          </pre>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 pb-32">
      {/* Header */}
      <header className="rounded-b-3xl bg-green-600 px-5 pt-5 pb-4 shadow-lg">
        <div className="flex items-center gap-4">
          <Image
            src="/logo.jpg"
            alt="Bonem Pharm"
            width={56}
            height={56}
            className="rounded-2xl"
          />

          <div>
            <h1 className="text-2xl font-bold text-white">
              Bonem Pharm
            </h1>

            <p className="text-sm text-green-100">
              Ishonchli dorixona
            </p>
          </div>
        </div>

        <SearchBar />
      </header>

      {/* AI */}
      <section className="mx-5 mt-5 rounded-3xl bg-gradient-to-r from-green-600 to-emerald-500 p-5 text-white shadow-lg">
        <p className="mb-2 inline-block rounded-full bg-white/20 px-3 py-1 text-sm">
          ✨ YANGI
        </p>

        <h2 className="text-xl font-bold">
          🤖 AI Farmatsevt
        </h2>

        <p className="mt-2 text-sm text-green-50">
          Dorilar haqida savol bering yoki kerakli mahsulotni toping.
        </p>

        <Link
          href="/ai"
          className="block w-full rounded-2xl bg-white py-4 text-center font-bold text-green-600 transition hover:bg-green-50"
        >
          AI bilan suhbatni boshlash
        </Link>
      </section>
      {/* Tezkor menyu */}
      <section className="mx-5 mb-6">
        <div className="grid grid-cols-2 gap-4">

          <Link href="/orders">
            <div
              className="
          group cursor-pointer
          rounded-3xl
          bg-gradient-to-r from-blue-600 to-blue-500
          p-6
          text-white
          shadow-xl
          transition-all
          duration-300
          hover:-translate-y-1
          hover:scale-105
          hover:shadow-2xl
          active:scale-95
        "
            >
              <div className="text-4xl transition-transform duration-300 group-hover:rotate-6">
                📦
              </div>

              <h3 className="mt-3 text-lg font-bold">
                Mening buyurtmalarim
              </h3>

              <p className="mt-1 text-sm text-blue-100">
                Buyurtmalar tarixini ko'rish
              </p>
            </div>
          </Link>

          <Link href="/cart">
            <div
              className="
          group cursor-pointer
          rounded-3xl
          bg-gradient-to-r from-green-600 to-green-500
          p-6
          text-white
          shadow-xl
          transition-all
          duration-300
          hover:-translate-y-1
          hover:scale-105
          hover:shadow-2xl
          active:scale-95
        "
            >
              <div className="text-4xl transition-transform duration-300 group-hover:rotate-6">
                🛒
              </div>

              <h3 className="mt-3 text-lg font-bold">
                Savatcha
              </h3>

              <p className="mt-1 text-sm text-green-100">
                Tanlangan mahsulotlar
              </p>
            </div>
          </Link>

        </div>
      </section>
      {/* Mahsulotlar */}
      <section className="mt-8 px-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">
            🔥 Mashhur mahsulotlar
          </h2>

          <span className="text-sm text-green-600">
            {(medicines ?? []).length} ta
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {(medicines ?? []).map((medicine: any) => (
            <Link
              key={medicine.id}
              href={`/medicine/${medicine.id}`}
            >
              <MedicineCard
                id={medicine.id}
                name={medicine.name}
                price={medicine.price}
                image={medicine.image}
                stock={medicine.stock}
              />
            </Link>
          ))}
        </div>
      </section>
    </main >
  );
}
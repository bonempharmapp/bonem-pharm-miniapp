
import Link from "next/link";
import MedicineCard from "@/components/MedicineCard";
import QuickMenu from "@/components/QuickMenu";
import { supabase } from "@/lib/supabase";
import AiCard from "@/components/AiCard";
import Header from "@/components/Header";
import Categories from "@/components/Categories";
import { motion } from "framer-motion";
import BottomNav from "@/components/BottomNav";
export default async function Home() {

  const { data: medicines, error } = await supabase
    .from("medicines")
    .select("*");

  // 👇 Diagnostika
  console.log("MEDICINES =", medicines);
  console.log("ERROR =", error);

  if (error) {
    return (
      <main className="mx-auto min-h-screen max-w-[430px] bg-white pb-24 shadow-xl">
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
    <main className="min-h-screen bg-[#eef5f9]">
      <div className="mx-auto w-full max-w-[430px] min-h-screen bg-white shadow-xl">
        {/* Header */}
        <Header />

        <AiCard />
        {/* Tezkor menyu */}
        <QuickMenu />
        <Categories />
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
        <BottomNav />
      </div>
    </main>
  );
}
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import MedicineCard from "@/components/MedicineCard";

export default async function SearchPage({
    searchParams,
}: {
    searchParams: Promise<{ q?: string }>;
}) {
    const { q } = await searchParams;

    let query = supabase.from("medicines").select("*");

    if (q) {
        query = query.ilike("name", `%${q}%`);
    }

    const { data: medicines, error } = await query;

    if (error) {
        return (
            <main className="flex min-h-screen items-center justify-center">
                <h1 className="text-2xl font-bold text-red-600">
                    Xatolik yuz berdi.
                </h1>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-gray-100 p-5">

            <h1 className="mb-2 text-3xl font-bold">
                🔍 Qidiruv natijalari
            </h1>

            <p className="mb-6 text-gray-600">
                "{q}" bo'yicha topilgan mahsulotlar
            </p>

            {medicines && medicines.length > 0 ? (
                <div className="grid grid-cols-2 gap-4">
                    {medicines.map((medicine: any) => (
                        <Link
                            key={medicine.id}
                            href={`/medicine/${medicine.id}`}
                        >
                            <MedicineCard
                                id={medicine.id}
                                name={medicine.name}
                                price={medicine.price}
                                image={medicine.image}
                            />
                        </Link>
                    ))}
                </div>
            ) : (
                <div className="mt-20 rounded-3xl bg-white p-10 text-center shadow-lg">
                    <div className="text-6xl">😕</div>

                    <h2 className="mt-5 text-2xl font-bold">
                        Mahsulot topilmadi
                    </h2>

                    <p className="mt-3 text-gray-500">
                        Boshqa nom bilan qidirib ko'ring.
                    </p>
                </div>
            )}

        </main>
    );
}
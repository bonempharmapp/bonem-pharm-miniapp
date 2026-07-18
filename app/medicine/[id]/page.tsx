import Link from "next/link";
import { supabase } from "@/lib/supabase";
import AddToCartButton from "@/components/AddToCartButton";
export default async function MedicinePage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    const { data: medicine, error } = await supabase
        .from("medicines")
        .select("*")
        .eq("id", id)
        .single();

    if (error || !medicine) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-gray-100">
                <div className="rounded-3xl bg-white p-10 text-center shadow-xl">
                    <div className="text-7xl">😕</div>

                    <h1 className="mt-4 text-3xl font-bold">
                        Mahsulot topilmadi
                    </h1>

                    <p className="mt-3 text-gray-500">
                        Bu mahsulot bazada mavjud emas.
                    </p>

                    <Link
                        href="/"
                        className="mt-8 inline-block rounded-xl bg-green-600 px-6 py-3 font-bold text-white"
                    >
                        ← Bosh sahifaga qaytish
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-gray-100">

            <div className="mx-auto max-w-xl p-5">

                <div className="rounded-3xl bg-white shadow-xl overflow-hidden">

                    <img
                        src={medicine.image}
                        alt={medicine.name}
                        className="h-80 w-full object-cover"
                    />

                    <div className="p-6">

                        <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                            💊 {medicine.category}
                        </span>

                        <h1 className="mt-4 text-4xl font-bold">
                            {medicine.name}
                        </h1>

                        <div className="mt-3 flex items-center gap-3">

                            <span className="text-3xl font-bold text-green-600">
                                {medicine.price} so'm
                            </span>

                            <span className="rounded-full bg-yellow-100 px-3 py-1 text-yellow-700">
                                ⭐ 4.9
                            </span>

                        </div>

                        <div className="mt-6 rounded-2xl bg-gray-50 p-5">

                            <h2 className="mb-3 text-xl font-bold">
                                Tavsifi
                            </h2>

                            <p className="leading-8 text-gray-700">
                                {medicine.description ||
                                    "Bu mahsulot uchun tavsif hali kiritilmagan."}
                            </p>

                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-4">

                            <div className="rounded-2xl bg-green-50 p-4">

                                <p className="text-sm text-gray-500">
                                    Kategoriya
                                </p>

                                <p className="mt-1 font-bold">
                                    {medicine.category}
                                </p>

                            </div>

                            <div className="rounded-2xl bg-blue-50 p-4">

                                <p className="text-sm text-gray-500">
                                    Omborda
                                </p>

                                <p className="mt-1 font-bold">
                                    {medicine.stock} dona
                                </p>

                            </div>

                        </div>

                        <AddToCartButton
                            medicine={{
                                id: medicine.id,
                                name: medicine.name,
                                price: medicine.price,
                                image: medicine.image,
                            }}
                        />
                        <Link
                            href="/"
                            className="mt-4 block text-center font-semibold text-green-600"
                        >
                            ← Xaridni davom ettirish
                        </Link>

                    </div>

                </div>

            </div>

        </main>
    );
}
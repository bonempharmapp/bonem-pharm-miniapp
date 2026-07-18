"use client";

import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

type Props = {
    id: number;
    name: string;
    price: string;
    image: string;
    stock?: number;
};

export default function MedicineCard({
    id,
    name,
    price,
    image,
    stock = 999,
}: Props) {
    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);

    return (
        <div className="group overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-[0.97]">

            {/* Rasm */}
            <div className="relative h-48 w-full bg-gray-50">
                <Image
                    src={image}
                    alt={name}
                    fill
                    className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
                />

                {stock > 0 ? (
                    <span className="absolute left-3 top-3 rounded-full bg-green-600 px-2.5 py-1 text-[11px] font-semibold text-white">
                        🟢 Mavjud
                    </span>
                ) : (
                    <span className="absolute left-3 top-3 rounded-full bg-red-600 px-2.5 py-1 text-[11px] font-semibold text-white">
                        🔴 Tugagan
                    </span>
                )}
            </div>

            {/* Ma'lumot */}
            <div className="p-4">
                <h3 className="line-clamp-2 text-base font-bold text-gray-800">
                    {name}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                    💊 Sifatli dori vositasi
                </p>

                <div className="mt-4">
                    <p className="text-2xl font-black tracking-tight text-green-600">
                        {Number(price).toLocaleString("uz-UZ")}
                    </p>

                    <span className="text-sm text-gray-500">
                        so'm
                    </span>
                </div>

                <button
                    onClick={() => {
                        addToCart({
                            id,
                            name,
                            price,
                            image,
                            quantity: 1,
                        });

                        setAdded(true);

                        setTimeout(() => {
                            setAdded(false);
                        }, 1000);
                    }}
                    disabled={stock <= 0}
                    className="mt-5 flex w-full items-center justify-center rounded-xl bg-green-600 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-green-700 active:scale-95 disabled:bg-gray-400"
                >
                    {added ? "✅ Qo'shildi" : "🛒 Qo'shish"}
                </button>
            </div>
        </div>
    );
}
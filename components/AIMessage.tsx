"use client";

import { useCart } from "@/context/CartContext";

type Medicine = {
    id: number;
    name: string;
    price: number;
    image: string;
    stock: number;
    description: string;
};

type Props = {
    role: "assistant" | "user";
    message: string;
    medicines?: Medicine[];
};

export default function AIMessage({
    role,
    message,
    medicines,
}: Props) {
    const { addToCart } = useCart();

    return (
        <div
            className={`max-w-[80%] rounded-2xl p-3 ${role === "assistant"
                    ? "bg-white text-black"
                    : "ml-auto bg-green-600 text-white"
                }`}
        >
            <p className="whitespace-pre-line">{message}</p>

            {medicines?.map((medicine) => (
                <div
                    key={medicine.id}
                    className="mt-4 rounded-2xl border border-gray-200 bg-white p-4 text-black shadow-sm"
                >
                    <h3 className="text-lg font-bold">
                        💊 {medicine.name}
                    </h3>

                    <p className="mt-2 text-xl font-bold text-green-600">
                        {medicine.price.toLocaleString("uz-UZ")} so'm
                    </p>

                    <p className="mt-2 text-sm text-gray-600">
                        {medicine.description}
                    </p>

                    <p className="mt-2 text-sm">
                        📦 Omborda: {medicine.stock} dona
                    </p>

                    <button
                        onClick={() =>
                            addToCart({
                                id: medicine.id,
                                name: medicine.name,
                                price: medicine.price.toString(),
                                image: medicine.image,
                                quantity: 1,
                            })
                        }
                        className="mt-4 w-full rounded-xl bg-green-600 py-2 font-semibold text-white transition hover:bg-green-700 active:scale-95"
                    >
                        🛒 Savatchaga qo'shish
                    </button>
                </div>
            ))}
        </div>
    );
}
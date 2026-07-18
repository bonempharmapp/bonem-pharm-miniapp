"use client";

import { useCart } from "@/context/CartContext";

type Props = {
    medicine: {
        id: number;
        name: string;
        price: string;
        image: string;
    };
};

export default function AddToCartButton({ medicine }: Props) {
    const { addToCart } = useCart();

    return (
        <button
            onClick={() => {
                addToCart({
                    id: medicine.id,
                    name: medicine.name,
                    price: medicine.price,
                    image: medicine.image,
                    quantity: 1,
                });

                alert("✅ Mahsulot savatchaga qo'shildi");
            }}
            className="mt-8 w-full rounded-2xl bg-green-600 py-4 text-xl font-bold text-white transition hover:bg-green-700"
        >
            🛒 Savatchaga qo'shish
        </button>
    );
}
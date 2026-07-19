"use client";

import { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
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
    const [added, setAdded] = useState(false);

    const handleClick = () => {
        addToCart({
            id: medicine.id,
            name: medicine.name,
            price: medicine.price,
            image: medicine.image,
            quantity: 1,
        });

        setAdded(true);

        setTimeout(() => {
            setAdded(false);
        }, 1500);
    };

    return (
        <button
            onClick={handleClick}
            className="
        gradient
        mt-6
        flex
        w-full
        items-center
        justify-center
        gap-2
        rounded-2xl
        py-4
        font-semibold
        text-white
        shadow-lg
        transition-all
        duration-300
        hover:scale-[1.02]
        active:scale-95
      "
        >
            {added ? (
                <>
                    <Check size={20} />
                    Qo'shildi
                </>
            ) : (
                <>
                    <ShoppingCart size={20} />
                    Savatchaga
                </>
            )}
        </button>
    );
}
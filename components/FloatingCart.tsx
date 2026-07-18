"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function FloatingCart() {
    const { cart, totalPrice } = useCart();

    if (cart.length === 0) return null;

    const totalItems = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    return (
        <div className="fixed bottom-4 left-1/2 z-50 w-[94%] max-w-md -translate-x-1/2 pb-[env(safe-area-inset-bottom)]">
            <Link href="/cart">
                <div className="group flex cursor-pointer items-center justify-between rounded-3xl border border-green-500/20 bg-green-600 px-5 py-4 text-white shadow-2xl transition-all duration-300 hover:scale-[1.02] hover:bg-green-700 active:scale-95">

                    <div>
                        <p className="text-xs text-green-100">
                            🛒 {totalItems} ta mahsulot
                        </p>

                        <p className="mt-1 text-xl font-black tracking-tight">
                            {totalPrice.toLocaleString("uz-UZ")} so'm
                        </p>
                    </div>

                    <div className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 font-semibold text-green-700 transition-all duration-300 group-hover:gap-3">
                        Savatcha

                        <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                            →
                        </span>
                    </div>

                </div>
            </Link>
        </div>
    );
}
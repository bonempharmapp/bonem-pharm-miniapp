"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
export default function CartPage() {
    const {
        cart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
    } = useCart();

    return (
        <main className="min-h-screen bg-gray-100 p-5">
            <h1 className="mb-6 text-3xl font-bold">
                🛒 Savatcha
            </h1>

            {cart.length === 0 ? (
                <div className="rounded-2xl bg-white p-10 text-center shadow">
                    <h2 className="text-2xl font-bold">
                        Savatcha bo'sh
                    </h2>

                    <p className="mt-3 text-gray-500">
                        Hozircha hech qanday mahsulot qo'shilmagan.
                    </p>
                </div>
            ) : (
                <div>
                    {cart.map((item) => (
                        <div
                            key={item.id}
                            className="mb-4 rounded-2xl bg-white p-4 shadow"
                        >
                            <img
                                src={item.image}
                                className="h-24 w-24 rounded-xl object-cover"
                            />

                            <h2 className="mt-3 text-xl font-bold">
                                {item.name}
                            </h2>

                            <div>
                                <p className="font-bold text-green-600">
                                    {item.price} so'm
                                </p>

                                <p className="mt-1 font-bold text-blue-600">
                                    Jami: {Number(item.price) * item.quantity} so'm
                                </p>
                            </div>

                            <div className="mt-4 flex items-center gap-3">
                                <button
                                    onClick={() => decreaseQuantity(item.id)}
                                    className="rounded-lg bg-red-500 px-3 py-1 text-white"
                                >
                                    −
                                </button>

                                <span className="text-lg font-bold">
                                    {item.quantity}
                                </span>

                                <button
                                    onClick={() => increaseQuantity(item.id)}
                                    className="rounded-lg bg-green-600 px-3 py-1 text-white"
                                >
                                    +
                                </button>

                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="ml-auto rounded-lg bg-gray-800 px-3 py-1 text-white"
                                >
                                    🗑️ O'chirish
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
            {cart.length > 0 && (
                <div className="mt-8">
                    <Link href="/order">
                        <button className="w-full rounded-2xl bg-green-600 py-4 text-xl font-bold text-white hover:bg-green-700">
                            📦 Buyurtma berish
                        </button>
                    </Link>
                </div>
            )}
        </main>
    );
}
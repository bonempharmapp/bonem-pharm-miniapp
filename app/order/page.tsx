"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { supabase } from "@/lib/supabase";

export default function OrderPage() {
    const router = useRouter();

    const { cart, totalPrice, clearCart } = useCart();

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [comment, setComment] = useState("");
    const [loading, setLoading] = useState(false);

    const handleOrder = async () => {
        if (!name || !phone || !address) {
            alert("Barcha majburiy maydonlarni to'ldiring!");
            return;
        }

        if (cart.length === 0) {
            alert("Savatcha bo'sh!");
            return;
        }

        setLoading(true);

        const { error } = await supabase.from("orders").insert([
            {
                customer_name: name,
                phone,
                address,
                comment,
                total_price: totalPrice,
                items: cart,
                status: "Yangi",
            },
        ]);

        if (error) {
            setLoading(false);
            alert("Xatolik: " + error.message);
            return;
        }

        try {
            const telegramResponse = await fetch("/api/telegram", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    customer_name: name,
                    phone,
                    address,
                    total_price: totalPrice,
                    items: cart,
                }),
            });

            const telegramResult = await telegramResponse.json();

            if (!telegramResult.success) {
                console.error("Telegram xatosi:", telegramResult);
            }
        } catch (err) {
            console.error("Telegram server xatosi:", err);
        }

        clearCart();

        setName("");
        setPhone("");
        setAddress("");
        setComment("");

        setLoading(false);

        alert("✅ Buyurtma muvaffaqiyatli yuborildi!");

        router.push("/");
    };

    return (
        <main className="min-h-screen bg-gray-100 p-5">
            <div className="mx-auto max-w-lg rounded-3xl bg-white p-6 shadow-xl">
                <h1 className="mb-6 text-3xl font-bold">
                    📦 Buyurtma berish
                </h1>

                <input
                    type="text"
                    placeholder="👤 Ismingiz"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mb-4 w-full rounded-xl border p-4 outline-none"
                />

                <input
                    type="tel"
                    placeholder="📞 Telefon raqamingiz"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mb-4 w-full rounded-xl border p-4 outline-none"
                />

                <textarea
                    placeholder="📍 Yetkazib berish manzili"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="mb-4 h-28 w-full rounded-xl border p-4 outline-none"
                />

                <textarea
                    placeholder="📝 Qo'shimcha izoh (ixtiyoriy)"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="mb-6 h-24 w-full rounded-xl border p-4 outline-none"
                />

                <button
                    onClick={handleOrder}
                    disabled={loading}
                    className="w-full rounded-xl bg-green-600 py-4 text-lg font-bold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-400"
                >
                    {loading ? "⏳ Yuborilmoqda..." : "✅ Buyurtmani yuborish"}
                </button>
            </div>
        </main>
    );
}
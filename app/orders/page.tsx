"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

type Order = {
    id: number;
    customer_name: string;
    phone: string;
    address: string;
    total_price: number;
    status: string;
    created_at: string;
    items: any[];
};

export default function OrdersHistoryPage() {
    const [phone, setPhone] = useState("");
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(false);

    async function searchOrders() {
        if (!phone.trim()) {
            alert("Telefon raqamini kiriting!");
            return;
        }

        setLoading(true);

        const { data, error } = await supabase
            .from("orders")
            .select("*")
            .eq("phone", phone)
            .order("id", { ascending: false });

        setLoading(false);

        if (error) {
            alert(error.message);
            return;
        }

        setOrders((data as Order[]) || []);
    }

    function statusColor(status: string) {
        switch (status) {
            case "Yangi":
            case "Kutilmoqda":
                return "bg-yellow-100 text-yellow-700";

            case "Tayyorlanmoqda":
                return "bg-blue-100 text-blue-700";

            case "Yo'lda":
                return "bg-purple-100 text-purple-700";

            case "Yetkazildi":
                return "bg-green-100 text-green-700";

            case "Bekor qilindi":
                return "bg-red-100 text-red-700";

            default:
                return "bg-gray-100 text-gray-700";
        }
    }

    return (
        <main className="min-h-screen bg-gray-100 p-5">
            <div className="mx-auto max-w-3xl">

                <h1 className="mb-6 text-3xl font-bold">
                    📦 Buyurtmalar tarixi
                </h1>

                <div className="mb-8 rounded-3xl bg-white p-6 shadow">
                    <input
                        type="tel"
                        placeholder="📞 Telefon raqamingiz"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border p-4"
                    />

                    <button
                        onClick={searchOrders}
                        disabled={loading}
                        className="mt-4 w-full rounded-xl bg-green-600 py-4 font-bold text-white hover:bg-green-700"
                    >
                        {loading ? "Qidirilmoqda..." : "🔍 Buyurtmalarni ko'rish"}
                    </button>
                </div>

                <div className="space-y-5">
                    {orders.map((order) => (
                        <div
                            key={order.id}
                            className="rounded-3xl bg-white p-6 shadow"
                        >
                            <div className="flex items-center justify-between">
                                <h2 className="text-xl font-bold">
                                    Buyurtma #{order.id}
                                </h2>

                                <span
                                    className={`rounded-full px-3 py-1 text-sm font-bold ${statusColor(
                                        order.status
                                    )}`}
                                >
                                    {order.status}
                                </span>
                            </div>

                            <p className="mt-2 text-gray-500">
                                {new Date(order.created_at).toLocaleString("uz-UZ")}
                            </p>

                            <p className="mt-3 font-bold text-green-600">
                                💰 {Number(order.total_price).toLocaleString("uz-UZ")} so'm
                            </p>

                            {order.items?.length > 0 && (
                                <div className="mt-5 border-t pt-4">
                                    <h3 className="mb-3 font-bold">
                                        💊 Mahsulotlar
                                    </h3>

                                    <div className="space-y-2">
                                        {order.items.map((item: any, index: number) => (
                                            <div
                                                key={index}
                                                className="flex justify-between rounded-xl bg-gray-100 p-3"
                                            >
                                                <span>
                                                    {item.name} × {item.quantity}
                                                </span>

                                                <span>
                                                    {Number(item.price).toLocaleString("uz-UZ")} so'm
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}

                    {!loading && phone && orders.length === 0 && (
                        <div className="rounded-2xl bg-white p-8 text-center shadow">
                            Ushbu telefon raqamiga tegishli buyurtmalar topilmadi.
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
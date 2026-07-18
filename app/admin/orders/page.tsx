"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type OrderItem = {
    id: number;
    name: string;
    quantity: number;
    price: number;
};

type Order = {
    id: number;
    customer_name: string;
    phone: string;
    address: string;
    total_price: number;
    status: string;
    created_at: string;
    items: OrderItem[];
};

export default function OrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);

    useEffect(() => {
        loadOrders();
    }, []);

    async function loadOrders() {
        const { data, error } = await supabase
            .from("orders")
            .select("*")
            .order("id", { ascending: false });

        if (error) {
            alert(error.message);
            return;
        }

        setOrders((data as Order[]) || []);
    }

    async function updateStatus(id: number, status: string) {
        const { error } = await supabase
            .from("orders")
            .update({ status })
            .eq("id", id);

        if (error) {
            alert(error.message);
            return;
        }

        loadOrders();
    }

    async function deleteOrder(id: number) {
        const ok = confirm("Buyurtmani o'chirmoqchimisiz?");

        if (!ok) return;

        const { error } = await supabase
            .from("orders")
            .delete()
            .eq("id", id);

        if (error) {
            alert(error.message);
            return;
        }

        loadOrders();
    }

    return (
        <main className="min-h-screen bg-gray-100 p-8">
            <h1 className="mb-8 text-3xl font-bold">
                📦 Buyurtmalar
            </h1>

            {orders.length === 0 ? (
                <div className="rounded-2xl bg-white p-8 text-center shadow">
                    Buyurtmalar mavjud emas.
                </div>
            ) : (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <div
                            key={order.id}
                            className="rounded-3xl bg-white p-6 shadow"
                        >
                            <div className="flex items-start justify-between">
                                <div>
                                    <h2 className="text-2xl font-bold">
                                        Buyurtma #{order.id}
                                    </h2>

                                    <p className="mt-3">
                                        👤 {order.customer_name}
                                    </p>

                                    <p>
                                        📞 {order.phone}
                                    </p>

                                    <p>
                                        📍 {order.address}
                                    </p>

                                    <p className="mt-3 font-bold text-green-600">
                                        💰{" "}
                                        {Number(order.total_price).toLocaleString("uz-UZ")} so'm
                                    </p>

                                    <p className="mt-2 text-sm text-gray-500">
                                        {new Date(order.created_at).toLocaleString("uz-UZ")}
                                    </p>
                                </div>

                                <div className="flex flex-col gap-3">
                                    <select
                                        value={order.status}
                                        onChange={(e) =>
                                            updateStatus(order.id, e.target.value)
                                        }
                                        className="rounded-xl border p-2"
                                    >
                                        <option>Kutilmoqda</option>
                                        <option>Tayyorlanmoqda</option>
                                        <option>Yo'lda</option>
                                        <option>Yetkazildi</option>
                                        <option>Bekor qilindi</option>
                                    </select>

                                    <button
                                        onClick={() => deleteOrder(order.id)}
                                        className="rounded-xl bg-red-600 px-4 py-2 font-bold text-white hover:bg-red-700"
                                    >
                                        🗑️ O'chirish
                                    </button>
                                </div>
                            </div>

                            {order.items && order.items.length > 0 && (
                                <div className="mt-6 border-t pt-4">
                                    <h3 className="mb-3 font-bold">
                                        💊 Buyurtma tarkibi
                                    </h3>

                                    <div className="space-y-2">
                                        {order.items.map((item, index) => (
                                            <div
                                                key={index}
                                                className="flex justify-between rounded-xl bg-gray-100 p-3"
                                            >
                                                <span>
                                                    {item.name} × {item.quantity}
                                                </span>

                                                <span className="font-bold">
                                                    {Number(item.price).toLocaleString("uz-UZ")} so'm
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
}
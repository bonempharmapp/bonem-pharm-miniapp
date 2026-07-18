"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Medicine = {
    id: number;
    name: string;
    price: number;
    stock: number;
    image: string;
};

export default function AdminPage() {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");

    const [imageFile, setImageFile] = useState<File | null>(null);
    const [preview, setPreview] = useState("");

    const [editingId, setEditingId] = useState<number | null>(null);

    const [medicines, setMedicines] = useState<Medicine[]>([]);

    useEffect(() => {
        loadMedicines();
    }, []);

    async function loadMedicines() {
        const { data, error } = await supabase
            .from("medicines")
            .select("*")
            .order("id", { ascending: false });

        if (error) {
            alert(error.message);
            return;
        }

        setMedicines((data as Medicine[]) || []);
    }

    function clearForm() {
        setName("");
        setPrice("");
        setStock("");
        setImageFile(null);
        setPreview("");
        setEditingId(null);
    }

    function startEdit(medicine: Medicine) {
        setEditingId(medicine.id);

        setName(medicine.name);
        setPrice(String(medicine.price));
        setStock(String(medicine.stock));

        setPreview(medicine.image);
        setImageFile(null);

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }

    async function deleteMedicine(id: number, image: string) {
        if (!confirm("Dorini o'chirmoqchimisiz?")) return;

        if (image) {
            const filePath = image.split("/medicine-images/")[1];

            if (filePath) {
                await supabase.storage
                    .from("medicine-images")
                    .remove([filePath]);
            }
        }

        const { error } = await supabase
            .from("medicines")
            .delete()
            .eq("id", id);

        if (error) {
            alert(error.message);
            return;
        }

        await loadMedicines();

        alert("✅ O'chirildi");
    }

    async function saveMedicine() {
        if (!name || !price) {
            alert("Nom va narxni kiriting");
            return;
        }

        let imageUrl = preview;

        if (imageFile) {
            const fileName = `${Date.now()}-${imageFile.name}`;

            const { error: uploadError } = await supabase.storage
                .from("medicine-images")
                .upload(fileName, imageFile);

            if (uploadError) {
                alert(uploadError.message);
                return;
            }

            const {
                data: { publicUrl },
            } = supabase.storage
                .from("medicine-images")
                .getPublicUrl(fileName);

            imageUrl = publicUrl;
        }

        if (editingId) {
            const { error } = await supabase
                .from("medicines")
                .update({
                    name,
                    price: Number(price),
                    stock: Number(stock),
                    image: imageUrl,
                })
                .eq("id", editingId);

            if (error) {
                alert(error.message);
                return;
            }

            alert("✅ Dori yangilandi");
        } else {
            if (!imageUrl) {
                alert("Rasm tanlang");
                return;
            }

            const { error } = await supabase
                .from("medicines")
                .insert([
                    {
                        name,
                        price: Number(price),
                        stock: Number(stock),
                        image: imageUrl,
                    },
                ]);

            if (error) {
                alert(error.message);
                return;
            }

            alert("✅ Dori qo'shildi");
        }

        clearForm();
        loadMedicines();
    }

    return (<main className="min-h-screen bg-gray-100 p-6">
        <div className="mx-auto max-w-2xl rounded-3xl bg-white p-8 shadow-xl">
            <h1 className="mb-6 text-3xl font-bold">
                {editingId ? "✏️ Dorini tahrirlash" : "💊 Yangi dori qo'shish"}
            </h1>

            <input
                className="mb-4 w-full rounded-xl border p-4"
                placeholder="Dori nomi"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                className="mb-4 w-full rounded-xl border p-4"
                placeholder="Narxi"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
            />

            <input
                className="mb-4 w-full rounded-xl border p-4"
                placeholder="Ombordagi soni"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
            />

            <input
                type="file"
                accept="image/*"
                className="mb-4 w-full rounded-xl border p-4"
                onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;

                    setImageFile(file);
                    setPreview(URL.createObjectURL(file));
                }}
            />

            {preview && (
                <img
                    src={preview}
                    alt="Preview"
                    className="mb-6 h-56 w-full rounded-xl object-cover"
                />
            )}

            <div className="flex gap-3">
                <button
                    onClick={saveMedicine}
                    className="flex-1 rounded-xl bg-green-600 py-4 text-lg font-bold text-white hover:bg-green-700"
                >
                    {editingId ? "💾 O'zgarishni saqlash" : "➕ Dori qo'shish"}
                </button>

                {editingId && (
                    <button
                        onClick={clearForm}
                        className="rounded-xl bg-gray-500 px-6 text-white hover:bg-gray-600"
                    >
                        Bekor qilish
                    </button>
                )}
            </div>
        </div>

        <section className="mx-auto mt-10 max-w-5xl">
            <h2 className="mb-6 text-2xl font-bold">
                📦 Mahsulotlar
            </h2>

            <div className="space-y-4">
                {medicines.map((medicine) => (
                    <div
                        key={medicine.id}
                        className="flex items-center justify-between rounded-2xl bg-white p-4 shadow"
                    >
                        <div className="flex items-center gap-4">
                            <img
                                src={medicine.image}
                                alt={medicine.name}
                                className="h-20 w-20 rounded-xl object-cover"
                            />

                            <div>
                                <h3 className="text-lg font-bold">
                                    {medicine.name}
                                </h3>

                                <p className="font-bold text-green-600">
                                    {Number(medicine.price).toLocaleString("uz-UZ")} so'm
                                </p>

                                <p className="text-sm text-gray-500">
                                    Ombor: {medicine.stock} dona
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => startEdit(medicine)}
                                className="rounded-xl bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
                            >
                                ✏️
                            </button>

                            <button
                                onClick={() =>
                                    deleteMedicine(medicine.id, medicine.image)
                                }
                                className="rounded-xl bg-red-500 px-4 py-2 text-white hover:bg-red-600"
                            >
                                🗑️
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    </main>
    );
}
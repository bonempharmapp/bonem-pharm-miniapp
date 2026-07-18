"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Medicine = {
    id: number;
    name: string;
    price: string;
    image: string;
};

export default function SearchBar() {
    const router = useRouter();

    const [search, setSearch] = useState("");
    const [results, setResults] = useState<Medicine[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (search.trim().length < 2) {
            setResults([]);
            return;
        }

        const timer = setTimeout(async () => {
            setLoading(true);

            try {
                const res = await fetch(
                    `/api/search?q=${encodeURIComponent(search)}`
                );

                const data = await res.json();
                setResults(data);
            } catch (err) {
                console.error(err);
            }

            setLoading(false);
        }, 300);

        return () => clearTimeout(timer);
    }, [search]);

    const handleSearch = () => {
        if (!search.trim()) return;

        router.push(`/search?q=${encodeURIComponent(search)}`);
        setResults([]);
    };

    return (
        <div className="relative mt-5">

            <div className="flex gap-3">

                <div className="relative flex-1">

                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg">
                        🔍
                    </span>

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") handleSearch();
                        }}
                        placeholder="Dori nomini kiriting..."
                        className="w-full rounded-2xl bg-white py-4 pl-12 pr-12 text-black shadow-md outline-none ring-2 ring-transparent transition focus:ring-green-500"
                    />

                    {search && (
                        <button
                            onClick={() => {
                                setSearch("");
                                setResults([]);
                            }}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-lg text-gray-400 hover:text-black"
                        >
                            ✕
                        </button>
                    )}

                </div>

                <button
                    onClick={handleSearch}
                    className="rounded-2xl bg-white px-5 font-semibold text-green-600 shadow-md transition-all active:scale-95"
                >
                    Topish
                </button>

            </div>

            {loading && (
                <div className="absolute left-0 right-0 z-50 mt-3 rounded-2xl bg-white p-4 shadow-xl">
                    <div className="animate-pulse text-center text-sm text-gray-500">
                        🔍 Qidirilmoqda...
                    </div>
                </div>
            )}

            {!loading && results.length > 0 && (
                <div className="absolute left-0 right-0 z-50 mt-3 overflow-hidden rounded-3xl bg-white shadow-2xl">

                    {results.map((medicine) => (
                        <button
                            key={medicine.id}
                            onClick={() => {
                                router.push(`/medicine/${medicine.id}`);
                                setResults([]);
                                setSearch("");
                            }}
                            className="flex w-full items-center gap-3 border-b border-gray-100 p-3 text-left transition hover:bg-gray-50"
                        >
                            <div className="relative h-14 w-14 rounded-xl bg-gray-50">
                                <Image
                                    src={medicine.image}
                                    alt={medicine.name}
                                    fill
                                    className="rounded-xl object-contain p-2"
                                />
                            </div>

                            <div className="flex-1">
                                <p className="line-clamp-1 font-semibold">
                                    {medicine.name}
                                </p>

                                <p className="mt-1 text-sm font-bold text-green-600">
                                    {Number(medicine.price).toLocaleString("uz-UZ")} so'm
                                </p>
                            </div>

                            <span className="text-xl text-gray-400">
                                →
                            </span>
                        </button>
                    ))}

                </div>
            )}

        </div>
    );
}
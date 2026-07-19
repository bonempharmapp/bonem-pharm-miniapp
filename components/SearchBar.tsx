"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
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

            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2"
            >

                <div className="glass relative flex-1 overflow-hidden rounded-2xl">

                    <Search
                        size={20}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-500"
                    />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") handleSearch();
                        }}
                        placeholder="Dorini qidiring..."
                        className="
w-full
bg-transparent
py-3.5
pl-11
pr-10
text-[15px]
placeholder:text-slate-400
outline-none
"
                    />

                    {search && (
                        <button
                            onClick={() => {
                                setSearch("");
                                setResults([]);
                            }}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-red-500"
                        >
                            <X size={18} />
                        </button>
                    )}

                </div>

                <button
                    onClick={handleSearch}
                    className="
        gradient
        flex
        h-12
        w-12
        items-center
        justify-center
        rounded-2xl
        shadow-lg
        transition
        hover:scale-105
        active:scale-95
    "
                >
                    <Search size={20} />
                </button>

            </motion.div>

            <AnimatePresence>

                {loading && (

                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="
glass
absolute
left-0
right-0
z-50
mt-2
overflow-hidden
rounded-2xl
shadow-2xl
"
                    >
                        <div className="animate-pulse text-center text-sm">
                            Dorilar qidirilmoqda...
                        </div>
                    </motion.div>

                )}

            </AnimatePresence>

            <AnimatePresence>

                {!loading && results.length > 0 && (

                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="glass absolute left-0 right-0 z-50 mt-3 overflow-hidden rounded-3xl"
                    >

                        {results.map((medicine) => (

                            <button
                                key={medicine.id}
                                onClick={() => {
                                    router.push(`/medicine/${medicine.id}`);
                                    setResults([]);
                                    setSearch("");
                                }}
                                className="flex w-full items-center gap-4 border-b border-white/40 p-4 transition hover:bg-white/40"
                            >

                                <div className="relative h-16 w-16 overflow-hidden rounded-2xl bg-white">

                                    <Image
                                        src={medicine.image}
                                        alt={medicine.name}
                                        fill
                                        className="object-contain p-2"
                                    />

                                </div>

                                <div className="flex-1 text-left">

                                    <p className="font-semibold text-slate-800">
                                        {medicine.name}
                                    </p>

                                    <p className="mt-1 text-sm font-bold text-emerald-600">
                                        {Number(medicine.price).toLocaleString("uz-UZ")} so'm
                                    </p>

                                </div>

                                <ArrowRight
                                    size={18}
                                    className="text-slate-400"
                                />

                            </button>

                        ))}

                    </motion.div>

                )}

            </AnimatePresence>

        </div>
    );
}
"use client";

import Link from "next/link";
import {
    Pill,
    HeartPulse,
    Baby,
    ShieldPlus,
    Droplets,
    Stethoscope,
    Plus,
    Sparkles,
} from "lucide-react";

const categories = [
    {
        title: "Dorilar",
        icon: Pill,
        color: "from-blue-500 to-cyan-500",
        href: "/category/medicine",
    },
    {
        title: "Vitaminlar",
        icon: Sparkles,
        color: "from-yellow-500 to-orange-500",
        href: "/category/vitamins",
    },
    {
        title: "Tibbiy",
        icon: Stethoscope,
        color: "from-green-500 to-emerald-500",
        href: "/category/medical",
    },
    {
        title: "Gigiyena",
        icon: Droplets,
        color: "from-sky-500 to-blue-500",
        href: "/category/hygiene",
    },
    {
        title: "Ona-bola",
        icon: Baby,
        color: "from-pink-500 to-rose-500",
        href: "/category/mother",
    },
    {
        title: "Yurak",
        icon: HeartPulse,
        color: "from-red-500 to-pink-500",
        href: "/category/heart",
    },
    {
        title: "Immunitet",
        icon: ShieldPlus,
        color: "from-emerald-500 to-lime-500",
        href: "/category/immunity",
    },
    {
        title: "Hammasi",
        icon: Plus,
        color: "from-slate-600 to-slate-500",
        href: "/categories",
    },
];

export default function Categories() {
    return (
        <section className="mx-5 mt-7">
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold">
                    Kategoriyalar
                </h2>

                <Link
                    href="/categories"
                    className="text-sm font-semibold text-emerald-600"
                >
                    Barchasi
                </Link>
            </div>

            <div className="grid grid-cols-4 gap-4">
                {categories.map((item) => {
                    const Icon = item.icon;

                    return (
                        <Link key={item.title} href={item.href}>
                            <div className="group flex flex-col items-center">
                                <div
                                    className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} text-white shadow-lg transition duration-300 group-hover:scale-110`}
                                >
                                    <Icon size={28} />
                                </div>

                                <p className="mt-2 text-center text-xs font-medium">
                                    {item.title}
                                </p>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </section>
    );
}
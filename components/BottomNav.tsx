"use client";

import Link from "next/link";
import { Home, Bot, ShoppingCart, Package, User } from "lucide-react";

const items = [
    {
        href: "/",
        label: "Asosiy",
        icon: Home,
    },
    {
        href: "/ai",
        label: "AI",
        icon: Bot,
    },
    {
        href: "/cart",
        label: "Savat",
        icon: ShoppingCart,
    },
    {
        href: "/orders",
        label: "Buyurtma",
        icon: Package,
    },
    {
        href: "/profile",
        label: "Profil",
        icon: User,
    },
];

export default function BottomNav() {
    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50">
            <div className="mx-auto max-w-[430px] border-t border-white/30 bg-white/90 backdrop-blur-xl">
                <div className="grid grid-cols-5">
                    {items.map((item) => {
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="flex flex-col items-center gap-1 py-3 transition hover:text-emerald-600"
                            >
                                <Icon size={22} />

                                <span className="text-[11px] font-medium">
                                    {item.label}
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
}
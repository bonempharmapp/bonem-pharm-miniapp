"use client";

import Link from "next/link";
import { ShoppingCart, Package } from "lucide-react";
import { motion } from "framer-motion";

export default function QuickMenu() {
    return (
        <section className="mx-5 mt-6">
            <div className="grid grid-cols-2 gap-4">

                <motion.div
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <Link
                        href="/orders"
                        className="block rounded-3xl bg-gradient-to-br from-blue-600 to-cyan-500 p-6 text-white shadow-xl"
                    >
                        <Package size={36} />

                        <h3 className="mt-4 text-xl font-bold">
                            Buyurtmalar
                        </h3>

                        <p className="mt-2 text-sm text-blue-100">
                            Buyurtmalar tarixini ko'rish
                        </p>
                    </Link>
                </motion.div>

                <motion.div
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <Link
                        href="/cart"
                        className="block rounded-3xl bg-gradient-to-br from-emerald-600 to-green-500 p-6 text-white shadow-xl"
                    >
                        <ShoppingCart size={36} />

                        <h3 className="mt-4 text-xl font-bold">
                            Savatcha
                        </h3>

                        <p className="mt-2 text-sm text-emerald-100">
                            Tanlangan mahsulotlar
                        </p>
                    </Link>
                </motion.div>

            </div>
        </section>
    );
}
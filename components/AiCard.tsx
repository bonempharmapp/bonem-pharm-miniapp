"use client";

import Link from "next/link";
import { Bot, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function AiCard() {
    return (
        <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mx-5 mt-5 overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 via-green-500 to-cyan-500 p-6 text-white shadow-xl"
        >
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-sm">
                    <Sparkles size={16} />
                    YANGI
                </div>

                <div className="rounded-full bg-green-400 px-3 py-1 text-xs font-semibold">
                    🟢 Online
                </div>
            </div>

            <div className="mt-5 flex items-center gap-3">
                <Bot size={34} />
                <h2 className="text-2xl font-bold">
                    AI Farmatsevt
                </h2>
            </div>

            <p className="mt-3 text-white/90">
                Dorilar, vitaminlar va davolash bo'yicha AI yordamchisidan maslahat oling.
            </p>

            <Link
                href="/ai"
                className="mt-6 block rounded-2xl bg-white py-4 text-center font-bold text-emerald-600 transition hover:bg-emerald-50"
            >
                AI bilan suhbatni boshlash
            </Link>
        </motion.section>
    );
}
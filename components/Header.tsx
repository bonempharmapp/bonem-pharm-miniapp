"use client";

import Image from "next/image";
import { Bell, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import SearchBar from "./SearchBar";

export default function Header() {
    return (
        <motion.header
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="gradient relative overflow-hidden rounded-b-[36px] px-6 pt-6 pb-8 shadow-xl"
        >
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -left-10 bottom-0 h-32 w-32 rounded-full bg-cyan-300/20 blur-3xl" />

            <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="glass rounded-2xl p-2">
                        <Image
                            src="/logo.jpg"
                            alt="Bonem Pharm"
                            width={60}
                            height={60}
                            className="h-auto w-auto rounded-xl"
                        />
                    </div>

                    <div>
                        <div className="flex items-center gap-2">
                            <Sparkles size={16} className="text-yellow-300" />
                            <span className="text-xs text-white/80">
                                AI Powered Pharmacy
                            </span>
                        </div>

                        <h1 className="mt-1 text-3xl font-black text-white">
                            Bonem Pharm
                        </h1>

                        <p className="text-sm text-emerald-100">
                            Ishonchli dorixona • 24/7
                        </p>
                    </div>
                </div>

                <button className="glass rounded-2xl p-3 text-white">
                    <Bell size={22} />
                </button>
            </div>

            <SearchBar />
        </motion.header>
    );
}
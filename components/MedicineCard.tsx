"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PackageCheck, PackageX } from "lucide-react";
import AddToCartButton from "./AddToCartButton";

type Props = {
    id: number;
    name: string;
    price: string;
    image: string;
    stock?: number;
};

export default function MedicineCard({
    id,
    name,
    price,
    image,
    stock = 999,
}: Props) {
    return (
        <motion.div
            whileHover={{ y: -6 }}
            whileTap={{ scale: 0.98 }}
            className="glass card group overflow-hidden rounded-3xl"
        >
            <div className="relative h-52 overflow-hidden bg-gradient-to-br from-emerald-50 to-cyan-50">
                <Image
                    src={image}
                    alt={name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-contain p-5 transition duration-500 group-hover:scale-110"
                />

                <div className="absolute left-3 top-3">
                    {stock > 0 ? (
                        <div className="flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-white shadow">
                            <PackageCheck size={14} />
                            <span>Mavjud</span>
                        </div>
                    ) : (
                        <div className="flex items-center gap-1 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white shadow">
                            <PackageX size={14} />
                            <span>Tugagan</span>
                        </div>
                    )}
                </div>
            </div>

            <div className="p-5">
                <h3 className="line-clamp-2 min-h-[48px] text-[17px] font-bold text-slate-800">
                    {name}
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                    Bonem Pharm tavsiya etadi
                </p>

                <div className="mt-5">
                    <p className="text-2xl font-black text-emerald-600">
                        {Number(price).toLocaleString("uz-UZ")}
                    </p>

                    <span className="text-sm text-slate-500">
                        so'm
                    </span>
                </div>

                <AddToCartButton
                    medicine={{
                        id,
                        name,
                        price,
                        image,
                    }}
                />
            </div>
        </motion.div>
    );
}
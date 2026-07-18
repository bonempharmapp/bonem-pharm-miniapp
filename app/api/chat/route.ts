import OpenAI from "openai";
import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
    try {
        const { message } = await req.json();

        // Supabase'dan dorilarni qidirish
        const { data: medicines, error } = await supabase
            .from("medicines")
            .select("id, name, price, image, stock, description")
            .ilike("name", `%${message}%`)
            .limit(3);

        if (error) {
            console.error("Supabase Error:", error);
        }

        // AI uchun faqat kerakli ma'lumot
        const aiMedicines =
            medicines?.map((medicine) => ({
                name: medicine.name,
                description: medicine.description,
            })) ?? [];

        const response = await client.responses.create({
            model: "gpt-5.5",
            input: [
                {
                    role: "system",
                    content: `
Siz Bonem Pharm AI Farmatsevtisiz.

Qoidalar:

- Har doim faqat o'zbek tilida javob bering.
- Professional va xushmuomala bo'ling.
- Hech qachon ma'lumotni o'ylab topmang.
- Faqat bazadagi dorilar haqida ma'lumot bering.
- Tashxis qo'ymang.
- Retsept bo'yicha dori tavsiya qilmang.
- Agar dori bazada topilmasa, buni ayting va umumiy tavsiya bering.

Javob yozishda:

- Markdown ishlatmang.
- ** belgilarini yozmang.
- # belgilarini yozmang.
- URL yozmang.
- Rasm havolasini yozmang.
- "Rasm:" deb yozmang.
- Narxni yozmang.
- Ombordagi sonni yozmang.

Agar mahsulot topilgan bo'lsa:

1. Qisqacha nima uchun ishlatilishini yozing.
2. Qanday holatlarda foydali ekanini yozing.
3. Muhim ogohlantirishni yozing.
4. Oxirida:

"Mahsulotni quyidagi kartadan savatchaga qo'shishingiz mumkin."

Javob 5-6 qatordan oshmasin.
`,
                },
                {
                    role: "system",
                    content: `Dorilar bazasi:

${JSON.stringify(aiMedicines, null, 2)}
`,
                },
                {
                    role: "user",
                    content: message,
                },
            ],
        });

        return NextResponse.json({
            success: true,
            reply: response.output_text,
            medicines: medicines ?? [],
        });
    } catch (error) {
        console.error("Chat API Error:", error);

        return NextResponse.json(
            {
                success: false,
                reply: "❌ AI javob bera olmadi.",
                medicines: [],
            },
            {
                status: 500,
            }
        );
    }
}
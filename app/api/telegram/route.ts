import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { customer_name, phone, address, total_price, items } =
            await req.json();

        const message = `
🆕 <b>Yangi buyurtma</b>

👤 <b>Mijoz:</b> ${customer_name}
📞 <b>Telefon:</b> ${phone}
📍 <b>Manzil:</b> ${address}

💊 <b>Mahsulotlar:</b>
${items
                .map(
                    (item: any) =>
                        `• ${item.name} × ${item.quantity} = ${(item.price * item.quantity).toLocaleString(
                            "uz-UZ"
                        )} so'm`
                )
                .join("\n")}

━━━━━━━━━━━━━━
💰 <b>Jami:</b> ${Number(total_price).toLocaleString("uz-UZ")} so'm
🕒 ${new Date().toLocaleString("uz-UZ")}
`;

        const response = await fetch(
            `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    chat_id: process.env.TELEGRAM_CHAT_ID,
                    text: message,
                    parse_mode: "HTML",
                }),
            }
        );

        const result = await response.json();

        if (!response.ok) {
            console.error(result);

            return NextResponse.json(
                {
                    success: false,
                    telegram: result,
                },
                {
                    status: 500,
                }
            );
        }

        return NextResponse.json({
            success: true,
        });
    } catch (err) {
        console.error(err);

        return NextResponse.json(
            {
                success: false,
                error: "Server error",
            },
            {
                status: 500,
            }
        );
    }
}
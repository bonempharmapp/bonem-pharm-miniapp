"use client";

import { useState } from "react";
import AIMessage from "./AIMessage";
import ChatInput from "./ChatInput";

type Medicine = {
    id: number;
    name: string;
    price: number;
    image: string;
    stock: number;
    description: string;
};

type Message = {
    role: "assistant" | "user";
    message: string;
    medicines?: Medicine[];
};

export default function AIChat() {
    const [messages, setMessages] = useState<Message[]>([
        {
            role: "assistant",
            message:
                "Assalomu alaykum! Men Bonem Pharm AI Farmatsevtiman. Sizga qanday yordam bera olaman?",
        },
    ]);

    const [loading, setLoading] = useState(false);

    const handleSend = async (text: string) => {
        // Foydalanuvchi xabari
        setMessages((prev) => [
            ...prev,
            {
                role: "user",
                message: text,
            },
        ]);

        setLoading(true);

        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    message: text,
                }),
            });

            if (!res.ok) {
                throw new Error("API xatosi");
            }

            const data = await res.json();

            // AI javobi
            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    message: data.reply,
                    medicines: data.medicines ?? [],
                },
            ]);
        } catch (error) {
            console.error(error);

            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    message: "❌ AI bilan bog'lanishda xatolik yuz berdi.",
                },
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-1 flex-col">
            <div className="flex-1 space-y-4 overflow-y-auto p-4">
                {messages.map((msg, index) => (
                    <AIMessage
                        key={index}
                        role={msg.role}
                        message={msg.message}
                        medicines={msg.medicines}
                    />
                ))}

                {loading && (
                    <AIMessage
                        role="assistant"
                        message="✍️ AI yozmoqda..."
                    />
                )}
            </div>

            <ChatInput
                onSend={handleSend}
                loading={loading}
            />
        </div>
    );
}
"use client";

import { useState } from "react";

type Props = {
    onSend: (message: string) => void;
    loading?: boolean;
};

export default function ChatInput({
    onSend,
    loading = false,
}: Props) {
    const [text, setText] = useState("");

    const send = () => {
        console.log("SEND BOSILDI");

        if (!text.trim() || loading) return;

        onSend(text.trim());
        setText("");
    };

    return (
        <div className="border-t bg-white p-4">
            <div className="flex items-center gap-3">

                <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") send();
                    }}
                    placeholder="Savolingizni yozing..."
                    className="flex-1 rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-green-500"
                />

                <button
                    onClick={send}
                    disabled={loading}
                    className="rounded-2xl bg-green-600 px-5 py-3 font-semibold text-white transition hover:bg-green-700 disabled:opacity-50"
                >
                    {loading ? "..." : "➤"}
                </button>

            </div>
        </div>
    );
}
import AIChat from "@/components/AIChat";

export default function AIPage() {
    return (
        <main className="min-h-screen bg-gray-50">
            <div className="mx-auto flex h-screen max-w-md flex-col">
                <header className="sticky top-0 z-10 border-b bg-white px-5 py-4">
                    <h1 className="text-xl font-bold text-green-600">
                        🤖 AI Farmatsevt
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Dori vositalari va sog'liq bo'yicha yordamchi
                    </p>
                </header>

                <AIChat />
            </div>
        </main>
    );
}
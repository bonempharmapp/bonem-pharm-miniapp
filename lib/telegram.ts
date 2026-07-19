declare global {
    interface Window {
        Telegram?: {
            WebApp: {
                initDataUnsafe: {
                    user?: {
                        id: number;
                        first_name: string;
                        last_name?: string;
                        username?: string;
                    };
                };
            };
        };
    }
}

export function isTelegram() {
    return (
        typeof window !== "undefined" &&
        typeof window.Telegram !== "undefined"
    );
}

export function getTelegramUser() {
    if (!isTelegram()) return null;

    return window.Telegram!.WebApp.initDataUnsafe.user ?? null;
}
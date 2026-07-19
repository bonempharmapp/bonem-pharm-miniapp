import type { TelegramUser } from "@/types/telegram";

export function getTelegramUser(): TelegramUser | null {
    if (typeof window === "undefined") return null;

    const tg = (window as any).Telegram?.WebApp;

    if (!tg) return null;

    return tg.initDataUnsafe?.user ?? null;
}

export function isTelegramWebApp() {
    if (typeof window === "undefined") return false;

    return Boolean((window as any).Telegram?.WebApp);
} 
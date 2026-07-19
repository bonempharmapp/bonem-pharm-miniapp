"use client";

import { useEffect, useState } from "react";
import type { TelegramUser } from "@/types/telegram";
import { getTelegramUser } from "@/services/telegram";

export function useTelegram() {
    const [user, setUser] = useState<TelegramUser | null>(null);

    useEffect(() => {
        setUser(getTelegramUser());
    }, []);

    return user;
}
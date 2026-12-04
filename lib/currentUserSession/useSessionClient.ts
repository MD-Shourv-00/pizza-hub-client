"use client";

import { authClient } from "@/lib/auth-client"; // adjust to your auth client path

export function useSessionClient() {
    const { data, isPending, error } = authClient.useSession();

    return {
        session: data?.session ?? null,
        user: data?.user ?? null,
        isLoading: isPending,
        error: error ?? null,
    };
}
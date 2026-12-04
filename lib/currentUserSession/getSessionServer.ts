import { cache } from "react";
import { headers } from "next/headers";
import { auth } from "@/lib/auth"; // adjust to your Better Auth server instance path
import { isAPIError } from "better-auth/api";

export const getSessionServer = cache(async () => {
    try {
        const sessionData = await auth.api.getSession({
            headers: await headers(),
        });

        if (!sessionData) {
            return {
                session: null,
                user: null,
                error: null,
            };
        }

        return {
            session: sessionData.session,
            user: sessionData.user,
            error: null,
        };
    } catch (err) {
        if (isAPIError(err)) {
            console.error("[getSessionServer] Auth API error:", err.status, err.message);
        } else {
            console.error("[getSessionServer] Unexpected session error:", err);
        }

        return {
            session: null,
            user: null,
            error: err,
        };
    }
});
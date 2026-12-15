import { headers } from "next/headers";
import { unstable_rethrow } from "next/navigation";
import { auth } from "@/lib/auth"; // adjust to your Better Auth server instance path
import { isAPIError } from "better-auth/api";

export const getSessionServer = async () => {
    "use server"
    try {
        const sessionData = await auth.api.getSession({
            headers: await headers(),
        },);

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
        // Re-throw Next.js control-flow errors (headers() during static
        // generation, redirect(), notFound(), ...) so the framework can act on
        // them instead of us swallowing them and reporting a missing session.
        unstable_rethrow(err);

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
};

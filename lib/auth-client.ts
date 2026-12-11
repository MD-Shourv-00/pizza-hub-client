import { createAuthClient } from "better-auth/react"
import { inferAdditionalFields } from "better-auth/client/plugins";

export const authClient = createAuthClient({
    /** The base URL of the server (optional if you're using the same domain) */
    baseURL: "http://localhost:3000",
    sessionOptions: {
        refetchInterval: 0,
        refetchOnWindowFocus: false,
    },
    plugins: [inferAdditionalFields({
        user: {
            role: {
                type: "string",
                input: true
            },
            subscription: {
                type: "string",
                input: false,
            },
            isBlocked: {
                type: "boolean",
                input: false,
            },
            expireDate: {
                type: "string",
                input: false,
            }
        }
    })],
})

export const { signIn, signUp, useSession, updateUser, signOut } = authClient;
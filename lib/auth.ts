import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { admin } from "better-auth/plugins";

const client = new MongoClient(process.env.MONGODB_CONNECTION_URI as string);
const db = client.db("pizza-hub");

export const auth = betterAuth({
    emailAndPassword: {
        enabled: true,
    },
    database: mongodbAdapter(db, {
        client,
    }),
    user: {
        additionalFields: {
            role: {
                type: "string",
                input: true,
                required: true,
            },
            subscription: {
                type: "string",
                input: false,
                required: false,
                defaultValue: "free"
            },
            isBlocked: {
                type: "boolean",
                input: false,
                required: false,
                defaultValue: false,
            },
            expireDate: {
                type: "string",
                input: false,
                required: false,
                defaultValue: null
            }
        }
    },
    session: {
        disableSessionRefresh: true,
        cookieCache: {
            enabled: true,
            maxAge: 5 * 60, // 5 minutes
        },
    },
    plugins: [
        admin()
    ]
});
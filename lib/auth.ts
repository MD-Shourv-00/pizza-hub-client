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
        // lets the profile dialog change the signed-in user's email
        changeEmail: {
            enabled: true,
            // this project has no email provider, so accounts that have not
            // completed email verification (the default here) are updated at once
            updateEmailWithoutVerification: true,
        },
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
});
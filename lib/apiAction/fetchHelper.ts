"use server"
import { getSessionServer } from "../currentUserSession/getSessionServer";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

/**
 * Shared authenticated fetch helper.
 * Every API action awaits this function; the session token is sent as a Bearer token.
 */
type ApiOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
};

export async function apiRequest<T>(
  endpoint: string,
  options: ApiOptions = {}
): Promise<T> {
  const { session } = await getSessionServer();
  const token = session?.token;

  const { method = "GET", body } = options;

  const res = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers: {
      ...(body !== undefined && {
        "content-type": "application/json",
      }),
      authorization: `Bearer ${token}`
    },
    ...(body !== undefined && {
      body: JSON.stringify(body),
    }),
  });

  const contentType = res.headers.get("content-type");

  const result =
    contentType?.includes("application/json")
      ? await res.json()
      : await res.text();

  if (!res.ok) {
    const message =
      typeof result === "object" &&
        result !== null &&
        "message" in result &&
        typeof result.message === "string"
        ? result.message
        : `Request failed: ${res.status}`;

    throw new Error(message);
  }

  return result as T;
}
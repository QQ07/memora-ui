import "server-only";
import { cookies } from "next/headers";
import { getApiBaseUrl } from "@/lib/api-url";

export type Owner = {
  id: string;
  email: string;
  name: string;
};

function isOwnerResponse(value: unknown): value is { user: Owner } {
  if (!value || typeof value !== "object" || !("user" in value)) return false;
  const user = value.user;
  return (
    !!user &&
    typeof user === "object" &&
    "id" in user &&
    typeof user.id === "string" &&
    "email" in user &&
    typeof user.email === "string" &&
    "name" in user &&
    typeof user.name === "string"
  );
}

export async function getCurrentOwner(): Promise<Owner | null> {
  const cookieHeader = (await cookies()).toString();
  const response = await fetch(`${getApiBaseUrl()}/api/v1/me`, {
    headers: { cookie: cookieHeader },
    cache: "no-store",
  });

  if (response.status === 401) return null;
  if (!response.ok) {
    throw new Error(`Owner session verification failed (${response.status}).`);
  }

  const result: unknown = await response.json();
  if (!isOwnerResponse(result)) {
    throw new Error("The API returned an invalid owner session response.");
  }

  return result.user;
}

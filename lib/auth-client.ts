import { getApiBaseUrl } from "@/lib/api-url";

export async function signOut(): Promise<void> {
  const response = await fetch(`${getApiBaseUrl()}/api/auth/sign-out`, {
    method: "POST",
    credentials: "include",
    headers: { "content-type": "application/json" },
    body: "{}",
  });

  if (!response.ok) {
    throw new Error(`Sign-out failed (${response.status}).`);
  }
}

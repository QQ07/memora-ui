"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getApiBaseUrl } from "@/lib/api-url";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);

    try {
      const response = await fetch(
        `${getApiBaseUrl()}/api/auth/sign-in/email`,
        {
          method: "POST",
          credentials: "include",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ email, password }),
        },
      );

      if (!response.ok) {
        setError(
          response.status === 401
            ? "The email or password is incorrect."
            : "Sign-in failed. Please try again.",
        );
        return;
      }

      router.replace("/dashboard");
      router.refresh();
    } catch {
      setError("Sign-in is unavailable. Check that the Memora API is running.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <label className="block text-[12px] font-medium text-[#555950]">
        Email address
        <input
          autoComplete="username"
          type="email"
          name="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="mt-2 h-12 w-full rounded-xl border border-[#e5e3db] bg-white px-4 text-[14px] text-[#363a33] outline-none focus:border-[#9baa95] focus:ring-2 focus:ring-[#e9eee6]"
        />
      </label>
      <label className="block text-[12px] font-medium text-[#555950]">
        Password
        <input
          autoComplete="current-password"
          type="password"
          name="password"
          required
          minLength={12}
          maxLength={128}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mt-2 h-12 w-full rounded-xl border border-[#e5e3db] bg-white px-4 text-[14px] text-[#363a33] outline-none focus:border-[#9baa95] focus:ring-2 focus:ring-[#e9eee6]"
        />
      </label>
      {error && (
        <p role="alert" className="text-[12px] text-red-700">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="h-12 w-full rounded-xl bg-[#596e57] px-4 text-[13px] font-semibold text-white transition hover:bg-[#485c46] disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}

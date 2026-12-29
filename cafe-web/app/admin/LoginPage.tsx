"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function login() {
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (response.status === 401) {
        setMessage("Wrong Password");
        return;
      }
      if (!response.ok) {
        throw new Error("Failed to login");
      }

      router.push("/admin");
      router.refresh(); // makes Next.js re-run the Server Component with the new cookie
    } catch (error) {
      console.error(error);
      setMessage("Failed to Login");
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-stone-50 px-4">
      <div className="flex w-full max-w-md flex-col sm:flex-row items-stretch sm:items-center gap-3 rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
        <input
          type="password"
          placeholder="Enter admin password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && login()}
          className="flex-1 rounded-lg border border-stone-300 bg-stone-50 px-3.5 py-2 text-sm text-stone-900 placeholder-stone-400 focus:border-stone-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-stone-200"
        />
        <button
          onClick={login}
          className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-stone-700 cursor-pointer"
        >
          Login
        </button>
      </div>

      {message && (
        <div className="w-full max-w-md rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {message}
        </div>
      )}
    </div>
  );
}
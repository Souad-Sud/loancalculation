"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LogIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();
  const supabase = createClient();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });

      if (loginError) throw loginError;
      if (!data.user) throw new Error("User not found.");

      const { data: admin, error: adminError } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", data.user.id)
        .maybeSingle();

      if (adminError) throw adminError;

      // Mark this browser tab as an active login session
      sessionStorage.setItem("loan-calculation-tab-session", "active");

      if (admin) {
        router.replace("/admin");
      } else {
        router.replace("/profile");
      }

      router.refresh();

      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyles =
    "w-full rounded-lg border border-purple-300/20 bg-purple-500/10 px-4 py-3 text-white outline-none transition placeholder:text-purple-200/50 focus:border-purple-300 focus:bg-purple-500/15";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#08070D] px-6">
      <div className="w-full max-w-3xl">
        <div className="mb-9 text-center">
          <h1 className="text-3xl font-bold text-white">Welcome back</h1>
          <p className="mt-3 text-sm text-neutral-400">
            Log in to access your account.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-white/10 bg-white/[0.03] p-8"
        >
          <div>
            <label className="mb-2 block text-sm text-neutral-300">
              Email address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className={inputStyles}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-neutral-300">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className={inputStyles}
            />
            <div className="mt-2 text-right">
              <Link
                href="/forgot-password"
                className="text-xs text-purple-300 hover:text-white"
              >
                Forgot password?
              </Link>
            </div>
          </div>

          {error && (
            <p className="text-sm text-red-400" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-purple-300 py-3 font-semibold text-purple-950 transition hover:bg-white disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Log in"}
          </button>

          <p className="text-center text-sm text-neutral-400">
            Don't have an account?{" "}
            <Link
              href="/auth/signup"
              className="font-semibold text-purple-300 hover:text-white"
            >
              Create account
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}

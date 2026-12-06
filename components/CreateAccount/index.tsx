"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const router = useRouter();
  const supabase = createClient();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: username,
        },
      },
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    if (data.session) {
      router.push("/dashboard");
      router.refresh();
    } else {
      setSuccess(
        "Account created! Please check your email to confirm your account.",
      );
    }
  };

  const inputStyles =
    "w-full rounded-lg border border-purple-300/20 bg-purple-500/10 px-4 py-3 text-white outline-none transition placeholder:text-purple-200/50 focus:border-purple-300 focus:bg-purple-500/15 autofill:[-webkit-box-shadow:0_0_0_1000px_#171022_inset] autofill:[-webkit-text-fill-color:white]";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#08070D] px-6 py-12">
      <div className="w-full max-w-3xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white">Create your account</h1>

          <p className="mt-3 text-sm text-neutral-400">
            Save your calculations and access them anytime, anywhere.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-white/10 bg-white/[0.03] p-8"
        >
          <div>
            <label className="mb-2 block text-sm text-neutral-300">
              Username
            </label>

            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              autoComplete="username"
              required
              className={inputStyles}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-neutral-300">
              Email address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              autoComplete="email"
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
              placeholder="Create a password"
              autoComplete="new-password"
              minLength={6}
              required
              className={inputStyles}
            />
          </div>

          {error && <p className="text-sm text-red-400">{error}</p>}

          {success && <p className="text-sm text-green-400">{success}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-purple-300 py-3 font-semibold text-purple-950 transition-colors hover:bg-purple-200 disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Create account"}
          </button>

          <p className="text-center text-sm text-neutral-400">
            Already have an account?{" "}
            <Link
              href="/auth/login"
              className="font-semibold text-purple-300 transition hover:text-white"
            >
              Log in
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}

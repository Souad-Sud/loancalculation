
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

export default function LogIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Connect your authentication system here
    console.log({ email, password });
  };

  const inputStyles =
    "w-full rounded-lg border border-purple-300/20 bg-purple-500/10 px-4 py-3 text-white outline-none transition placeholder:text-purple-200/50 focus:border-purple-300 focus:bg-purple-500/15 autofill:[-webkit-box-shadow:0_0_0_1000px_#171022_inset] autofill:[-webkit-text-fill-color:white]";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#08070D] px-6">
      <div className="w-full max-w-3xl">
        {/* Heading */}
        <div className="mb-9 text-center">
          <h1 className="text-3xl font-bold text-white">
            Welcome back
          </h1>

          <p className="mt-3 text-sm text-neutral-400">
            Log in to access your account and saved calculations.
          </p>
        </div>

        {/* Login form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-white/10 bg-white/[0.03] p-8"
        >
          {/* Email */}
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

          {/* Password */}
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
                className="text-xs text-purple-300 transition hover:text-white"
              >
                Forgot password?
              </Link>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full rounded-lg bg-purple-300 py-3 font-semibold text-purple-950 transition-all hover:bg-white"
          >
            Log in
          </button>

          {/* Create account */}
          <p className="text-center text-sm text-neutral-400">
            Don't have an account?{" "}
            <Link
              href="/auth/signup"
              className="font-semibold text-purple-300 transition hover:text-white"
            >
              Create account
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}

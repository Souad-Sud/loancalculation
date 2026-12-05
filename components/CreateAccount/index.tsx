
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

export default function SignupPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Connect your account creation/authentication here
    console.log({ username, email, password });
  };

  const inputStyles =
    "w-full rounded-lg border border-purple-300/20 bg-purple-500/10 px-4 py-3 text-white outline-none transition placeholder:text-purple-200/50 focus:border-purple-300 focus:bg-purple-500/15 autofill:[-webkit-box-shadow:0_0_0_1000px_#171022_inset] autofill:[-webkit-text-fill-color:white]";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#08070D] px-6 py-12">
      <div className="w-full max-w-3xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white">
            Create your account
          </h1>

          <p className="mt-3 text-sm text-neutral-400">
            Save your calculations and access them anytime, anywhere.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-white/10 bg-white/[0.03] p-8"
        >
          {/* Username */}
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
              autoComplete="email"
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
              placeholder="Create a password"
              autoComplete="new-password"
              minLength={8}
              required
              className={inputStyles}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full rounded-lg bg-purple-300 py-3 font-semibold text-purple-950 transition-colors hover:bg-purple-200"
          >
            Create account
          </button>

          {/* Login link */}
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

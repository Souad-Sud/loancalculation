"use client";

import { ContactForm } from "@/types/contact";
import { useState } from "react";
import type { FormEvent } from "react";

export default function ContactContent() {
  const [form, setForm] = useState<ContactForm>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  //   This function updates one field in my contact form when the user types something.
  function handleChange(field: keyof ContactForm, value: string) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  //   This function, handleSubmit, runs when the user submits the contact form, usually by clicking the Submit button.
  //   We use async and await when working with APIs to handle operations that take time, such as sending data to a server or receiving information from an API.
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");
    // This code sends the information entered by the user in the contact form to Next.js backend API (/api/contact) using a POST request.
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // This line converts the contact form data into a JSON string so it can be sent to the backend API.
        // This is an object property using a key-value pair
        // body: is the key property(key)
        // JSON.stringify(form) is the value assigned to that property.
        // : separates the key from its value.
        body: JSON.stringify(form),
      });

      //   This line reads the JSON data returned by the backend, converts it into a JavaScript object,
      //  and stores it in the variable result so the frontend can use the returned information.
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to send message.");
      }

      setSuccess("Your message has been sent successfully!");

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white p-3 text-gray-900 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-200";

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 px-5 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="text-sm font-bold tracking-widest text-purple-600">
            CONTACT US
          </p>

          <h1 className="mt-3 text-4xl font-bold text-gray-900 md:text-5xl">
            We'd Love to Hear From You
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Have a question about our calculators or need help? Send us a
            message. We'd be happy to hear from you.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {/* Contact information */}
          <div className="space-y-5 md:col-span-1">
            <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
              <div className="mb-3 text-3xl">✉️</div>
              <h2 className="font-bold text-gray-900">Get in Touch</h2>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Have questions about down payments, mortgages, or how to use our
                tools? Send us a message.
              </p>
            </div>

            <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
              <div className="mb-3 text-3xl">🏡</div>
              <h2 className="font-bold text-gray-900">Our Mission</h2>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                We want to make home financing easier to understand with simple
                and useful calculators.
              </p>
            </div>

            <div className="rounded-2xl bg-purple-900 p-6 text-white shadow-sm">
              <h2 className="text-lg font-bold">Your Feedback Matters</h2>
              <p className="mt-2 text-sm leading-6 text-purple-100">
                Your suggestions help us improve the website and create better
                tools for everyone.
              </p>
            </div>
          </div>

          {/* Contact form */}
          <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-lg md:col-span-2 md:p-9">
            <h2 className="mb-2 text-2xl font-bold text-gray-900">
              Send Us a Message
            </h2>

            <p className="mb-7 text-sm text-gray-500">
              Fill in the form and submit your message below.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  maxLength={100}
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="Your full name"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Subject
                </label>
                <select
                  id="contact-subject"
                  required
                  value={form.subject}
                  onChange={(e) => handleChange("subject", e.target.value)}
                  className={inputClass}
                >
                  <option value="">Select a subject</option>
                  <option value="Calculator Question">
                    Calculator Question
                  </option>
                  <option value="Technical Support">Technical Support</option>
                  <option value="Feedback">Feedback</option>
                  <option value="Business Inquiry">Business Inquiry</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={6}
                  maxLength={5000}
                  value={form.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder="Write your message here..."
                  className={inputClass}
                />
                <p className="mt-1 text-right text-xs text-gray-400">
                  {form.message.length}/5000
                </p>
              </div>

              {success && (
                <div
                  role="status"
                  className="rounded-xl bg-green-50 p-4 text-sm text-green-700"
                >
                  {success}
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="rounded-xl bg-red-50 p-4 text-sm text-red-600"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-purple-700 py-4 font-semibold text-white shadow-md transition hover:bg-purple-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}

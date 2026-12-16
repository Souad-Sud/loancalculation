import type { ContactForm } from "@/types/contact";

export function validateContactForm(body: unknown):
  | { success: true; data: ContactForm }
  | { success: false; error: string } {

  if (!body || typeof body !== "object") {
    return {
      success: false,
      error: "Invalid request data.",
    };
  }

  const form = body as Record<string, unknown>;

  const name =
    typeof form.name === "string" ? form.name.trim() : "";

  const email =
    typeof form.email === "string"
      ? form.email.trim().toLowerCase()
      : "";

  const subject =
    typeof form.subject === "string" ? form.subject.trim() : "";

  const message =
    typeof form.message === "string" ? form.message.trim() : "";

  if (!name || !email || !subject || !message) {
    return {
      success: false,
      error: "Please fill in all fields.",
    };
  }

  if (
    name.length > 100 ||
    email.length > 254 ||
    subject.length > 150 ||
    message.length > 5000
  ) {
    return {
      success: false,
      error: "One or more fields are too long.",
    };
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    return {
      success: false,
      error: "Please enter a valid email address.",
    };
  }

  return {
    success: true,
    data: {
      name,
      email,
      subject,
      message,
    },
  };
}
"use server";

import { z } from "zod";
import { headers } from "next/headers";

const ContactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(20)
    .regex(/^[0-9+()\-\s.]+$/, "Please enter a valid phone number"),
  email: z.string().trim().toLowerCase().email("Please enter a valid email").max(120).optional().or(z.literal("")),
  city: z.string().trim().min(2, "City is required").max(60),
  service: z.enum([
    "ac-repair",
    "ac-install",
    "heating-repair",
    "heating-install",
    "maintenance",
    "mobile-home",
    "other",
  ]),
  issue: z.string().trim().min(10, "Tell us a bit more about the issue").max(2000),
  // Honeypot — if filled, treat as bot.
  company: z.string().max(0).optional().or(z.literal("")),
});

export type ContactState = {
  ok: boolean;
  errors?: Record<string, string>;
  message?: string;
};

const submissions = new Map<string, { count: number; firstAt: number }>();
const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 5;

function rateLimit(key: string): boolean {
  const now = Date.now();
  const rec = submissions.get(key);
  if (!rec || now - rec.firstAt > RATE_WINDOW_MS) {
    submissions.set(key, { count: 1, firstAt: now });
    return true;
  }
  if (rec.count >= RATE_MAX) return false;
  rec.count += 1;
  return true;
}

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const h = await headers();
  const ip =
    h.get("x-forwarded-for")?.split(",")[0].trim() ||
    h.get("x-real-ip") ||
    "unknown";

  if (!rateLimit(ip)) {
    return { ok: false, message: "Too many submissions. Please try again in a minute or call us directly." };
  }

  const raw = Object.fromEntries(formData);
  const parsed = ContactSchema.safeParse(raw);

  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const k = String(issue.path[0] ?? "form");
      if (!errors[k]) errors[k] = issue.message;
    }
    return { ok: false, errors, message: "Please check the highlighted fields." };
  }

  // Honeypot triggered — silently succeed (don't tell the bot).
  if (parsed.data.company) {
    return { ok: true, message: "Thanks. We'll be in touch shortly." };
  }

  // Production wiring point: email (Resend), CRM webhook, or DB insert.
  // Logged server-side only — never echoed to the client.
  console.log("[contact submission]", {
    at: new Date().toISOString(),
    ip,
    name: parsed.data.name,
    phone: parsed.data.phone,
    city: parsed.data.city,
    service: parsed.data.service,
  });

  return { ok: true, message: "Thanks — we got your request. We'll call you back shortly." };
}

"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { sendGTMEvent } from "@next/third-parties/google";
import { normalizeIndianMobile } from "@/lib/validation";

type Status = "idle" | "loading" | "success" | "error";

const SERVICES = [
  ["Cockroach Control", "Cockroach Control"],
  ["Termite Control", "Termite Control"],
  ["Bed Bug Control", "Bed Bug Control"],
  ["Rodent Control", "Rodent Control"],
  ["Mosquito Control", "Mosquito Control"],
  ["General Pest Control", "General Pest Control / AMC"],
];

const input =
  "w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 focus:bg-white focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all";

/** Contact page form: saved in Admin → Leads and emailed to the business inbox. */
export default function ContactForm() {
  const empty = { name: "", phone: "", email: "", service: "", message: "", website: "" };
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const set = (key: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [key]: e.target.value });

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (status === "loading") return;
    setError("");
    if (!normalizeIndianMobile(form.phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source: "Contact Page" }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || "Something went wrong.");
      sendGTMEvent({ event: "generate_lead", form: "Contact Page", service: form.service });
      setStatus("success");
      setForm(empty);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please call us instead.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-8 text-center text-green-800" role="status" aria-live="polite">
        <CheckCircle2 size={44} className="mx-auto mb-3 text-green-600" aria-hidden="true" />
        <p className="text-xl font-bold">Message received!</p>
        <p className="text-sm">Our team will call you shortly (Mon–Sat, 9 am – 9 pm).</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-4 text-sm font-semibold text-green-700 underline">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-6" onSubmit={submit}>
      {/* Honeypot: hidden from people, bots fill it */}
      <input type="text" name="website" value={form.website} onChange={set("website")} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
          <input type="text" id="name" value={form.name} onChange={set("name")} placeholder="Enter your full name" required autoComplete="name" className={input} />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">Mobile Number *</label>
          <input type="tel" id="phone" value={form.phone} onChange={set("phone")} placeholder="Enter your phone number" required autoComplete="tel" inputMode="tel" className={input} />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
          <input type="email" id="email" value={form.email} onChange={set("email")} placeholder="Enter your email address" autoComplete="email" className={input} />
        </div>
        <div>
          <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-2">Interested Service *</label>
          <select id="service" required value={form.service} onChange={set("service")} className={`${input} cursor-pointer`}>
            <option value="" disabled>Select a service</option>
            {SERVICES.map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">Your Message / Address *</label>
        <textarea
          id="message"
          rows={4}
          value={form.message}
          onChange={set("message")}
          placeholder="Tell us about your pest issue or provide your complete address..."
          required
          className={`${input} resize-none`}
        />
      </div>

      {error && <p className="text-sm font-medium text-red-600" role="alert">{error}</p>}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full sm:w-auto bg-green-600 hover:bg-green-700 disabled:opacity-70 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg flex items-center justify-center gap-2"
      >
        {status === "loading" ? <>Sending… <Loader2 size={18} className="animate-spin" /></> : <>Send Message <Send size={18} /></>}
      </button>
      <p className="text-xs text-gray-500 mt-4">
        By submitting this form, you agree to our privacy policy. We use your details only to reply to your enquiry.
      </p>
    </form>
  );
}

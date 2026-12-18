"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Send } from "lucide-react";

const fieldCls =
  "w-full rounded-xl border border-line bg-bg px-4 py-3 text-sm outline-none transition placeholder:text-muted/70 focus:border-brand";

export default function ContactForm() {
  const params = useSearchParams();
  const niche = params.get("niche") ?? "";
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  // Close the popup with the Escape key
  useEffect(() => {
    if (status !== "sent") return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setStatus("idle");
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [status]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget; // keep a reference, it is lost after "await"
    setStatus("sending");
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      form.reset(); // clear what the visitor typed
      setStatus("sent");
    } catch {
      setStatus("error"); // typed text stays so they can try again
    }
  }

  return (
    <>
      <form onSubmit={onSubmit} className="space-y-5 rounded-3xl border border-line bg-surface p-7 md:p-8">
        <h3 className="text-2xl font-semibold">Send us a message</h3>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-medium">
            Name
            <input name="name" required maxLength={200} placeholder="Your name" className={`${fieldCls} mt-2`} />
          </label>
          <label className="block text-sm font-medium">
            Email
            <input name="email" type="email" required maxLength={200} placeholder="you@company.com" className={`${fieldCls} mt-2`} />
          </label>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-medium">
            Industry
            <select name="niche" defaultValue={niche} className={`${fieldCls} mt-2`}>
              <option value="">Select an industry</option>
              <option value="education">Education</option>
              <option value="finance">Finance</option>
              <option value="healthcare">Healthcare</option>
              <option value="hospitality">Hospitality</option>
              <option value="logistics">Logistics</option>
              <option value="other">Other</option>
            </select>
          </label>
          <label className="block text-sm font-medium">
            Service
            <select name="service" defaultValue="" className={`${fieldCls} mt-2`}>
              <option value="">Select a service</option>
              <option>Web Development</option>
              <option>Web Design</option>
              <option>Software Development</option>
              <option>Domain & Hosting</option>
              <option>Maintenance & Support</option>
            </select>
          </label>
        </div>
        <label className="block text-sm font-medium">
          Tell us about your project
          <textarea
            name="message"
            required
            rows={5}
            maxLength={5000}
            placeholder="What do you need, who is it for, and when do you want it live?"
            className={`${fieldCls} mt-2 resize-none`}
          />
        </label>
        {/* Spam trap: hidden from people, often filled in by bots */}
        <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 font-semibold text-brand-fg transition hover:opacity-90 disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message"} <Send size={16} />
        </button>
        {status === "error" && (
          <p role="alert" className="text-sm text-red-500">
            We couldn’t send your message. Please try again or message us on WhatsApp.
          </p>
        )}
      </form>

      <AnimatePresence>
        {status === "sent" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setStatus("idle")}
            className="fixed inset-0 z-50 grid place-items-center bg-black/50 px-5"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="sent-title"
              initial={{ scale: 0.95, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-3xl border border-line bg-surface p-8 text-center"
            >
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-soft text-brand">
                <Check size={28} strokeWidth={3} />
              </span>
              <h3 id="sent-title" className="mt-5 text-2xl font-semibold">Message sent</h3>
              <p className="mt-2 text-muted">Thanks. We will reply within 24 hours with a clear plan and timeline.</p>
              <button
                type="button"
                autoFocus
                onClick={() => setStatus("idle")}
                className="mt-6 w-full rounded-full bg-brand px-6 py-3 font-semibold text-brand-fg transition hover:opacity-90"
              >
                Done
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import Magnetic from "@/components/Magnetic";

type Status = "idle" | "loading" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    message: "",
  });

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Failed");
      setStatus("sent");
      setForm({ name: "", email: "", address: "", message: "" });
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Failed to send.");
    }
  };

  const field =
    "w-full border border-line bg-surface px-5 py-4 text-sm text-fg outline-none transition placeholder:text-muted focus:border-accent";

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center rounded-xl border border-line bg-surface py-20 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 12 }}
              className="mb-5 flex h-16 w-16 items-center justify-center rounded-full brand-gradient text-2xl"
            >
              ✓
            </motion.div>
            <h3 className="display text-2xl">Message sent</h3>
            <p className="mono-body mt-2 max-w-sm text-sm text-muted">
              Thanks for reaching out — this is a demo form, so nothing was
              actually delivered. We&apos;d get back to you within a day.
            </p>
            <button
              onClick={() => setStatus("idle")}
              className="btn-outline mt-8"
            >
              Send another
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={submit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-5"
          >
            <input
              required
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="Your name"
              className={field}
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                placeholder="Your e-mail"
                className={field}
              />
              <input
                value={form.address}
                onChange={(e) => set("address", e.target.value)}
                placeholder="Your address"
                className={field}
              />
            </div>
            <textarea
              required
              rows={6}
              value={form.message}
              onChange={(e) => set("message", e.target.value)}
              placeholder="Your message"
              className={`${field} resize-none`}
            />
            <Magnetic strength={0.4}>
              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-solid disabled:opacity-60"
              >
                {status === "loading" ? "Sending…" : "Send message"}
              </button>
            </Magnetic>
            {status === "error" && (
              <p className="text-sm text-accent-2">{error}</p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { pricing } from "@/lib/data";

export default function PricingTabs() {
  const [tab, setTab] = useState(pricing[0].id);
  const current = pricing.find((p) => p.id === tab)!;

  return (
    <div>
      <div className="mx-auto flex w-fit gap-1 rounded-full border border-line bg-surface p-1" role="tablist">
        {pricing.map((p) => (
          <button
            key={p.id}
            role="tab"
            aria-selected={tab === p.id}
            onClick={() => setTab(p.id)}
            className={`relative rounded-full px-5 py-2 text-sm font-medium transition ${
              tab === p.id ? "text-brand-fg" : "text-muted hover:text-ink"
            }`}
          >
            {tab === p.id && (
              <motion.span
                layoutId="pricing-pill"
                className="absolute inset-0 rounded-full bg-brand"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{p.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className={`mt-10 grid items-start gap-5 ${
            current.plans.length === 1 ? "mx-auto max-w-md" : "md:grid-cols-3"
          }`}
        >
          {current.plans.map((plan) => (
            <article
              key={plan.name}
              className={`rounded-3xl border bg-surface p-7 ${
                plan.popular ? "border-brand shadow-[0_0_0_1px_rgb(var(--brand))]" : "border-line"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                {plan.popular && (
                  <span className="rounded-full bg-brand px-3 py-1 text-xs font-semibold text-brand-fg">Popular</span>
                )}
              </div>
              <p className="mt-2 text-sm text-muted">{plan.blurb}</p>
              <p className="mt-5 font-display text-4xl font-bold">
                {plan.price}
                {plan.unit && <span className="text-base font-normal text-muted">{plan.unit}</span>}
              </p>
              <ul className="mt-6 space-y-3 border-t border-line pt-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check size={16} className="mt-0.5 shrink-0 text-brand" /> {f}
                  </li>
                ))}
              </ul>
              {plan.missing && <p className="mt-4 text-sm text-muted">Missing: {plan.missing}</p>}
              <Link
                href="/contact"
                className={`mt-7 inline-block rounded-full px-6 py-3 text-sm font-semibold transition ${
                  plan.popular ? "bg-brand text-brand-fg hover:opacity-90" : "border border-line hover:border-brand hover:text-brand"
                }`}
              >
                Contact us
              </Link>
            </article>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

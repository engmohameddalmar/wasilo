
"use client";

import PageHeader from "@/components/PageHeader";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { niches, sharedCore, systems } from "@/lib/data";
import {
  BedDouble,
  Boxes,
  Check,
  GraduationCap,
  HeartPulse,
  Landmark,
  UtensilsCrossed,
  Users,
} from "lucide-react";
// Keep your other imports here:
// PricingTabs, FAQ, React hooks, icons, etc.
// Add this
const ease = [0.22, 1, 0.36, 1] as const;

const productIcons: Record<string, React.ElementType> = {
  "Hotel Management System": BedDouble,
  "School Management System": GraduationCap,
  "Hospital Management System": HeartPulse,
  "Restaurant Management System": UtensilsCrossed,
  "Financial Management System": Landmark,
  "Inventory Management System": Boxes,
};
// Keep your existing productIcons, StatusChip,
// and ease definitions here too.

function StatusChip({ phase }: { phase: number }) {
  const labels: Record<number, string> = {
    1: "Coming Soon",
    2: "In Development",
    3: "Available",
  };

  return (
    <span className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted">
      {labels[phase] ?? "In Development"}
    </span>
  );
}

export default function ProductsClient() {
  return (
    <>
     <MotionConfig reducedMotion="user">
         <PageHeader title="Management systems" titleSecond="built for your sector">
       Reusable systems you can adopt 
      </PageHeader>
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-10 md:py-18">
          {/* all systems, one card design */}
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {systems.map((s, i) => {
              const sector = niches.find((n) => n.name === s.niche);
              const rgb = sector?.rgb ?? "22 128 66";
              const Icon = productIcons[s.title] ?? Boxes;
              return (
                <motion.article
                  key={s.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: (i % 3) * 0.07, ease }}
                  className="flex flex-col rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-brand/50"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="grid h-12 w-12 place-items-center rounded-2xl"
                      style={{ background: `rgb(${rgb} / 0.16)`, color: `rgb(${rgb})` }}
                    >
                      <Icon size={22} />
                    </span>
                    <StatusChip phase={s.phase} />
                  </div>
                  <p className="mt-5 text-sm text-muted">{s.niche}</p>
                  <h4 className="mt-1 text-xl font-semibold">{s.title}</h4>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{s.text}</p>
                  <ul className="mt-4 space-y-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm">
                        <Check size={14} strokeWidth={3} style={{ color: `rgb(${rgb})` }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 border-t border-line pt-4 text-xs text-muted">{s.plans}</p>
                  <Link
                    href={`/contact?niche=${sector?.id ?? ""}&service=${encodeURIComponent(s.title)}`}
                    className="mt-3 text-sm font-semibold text-brand hover:underline"
                  >
                    {s.phase === 1 ? "Get early access" : "Ask about this system"}
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </MotionConfig>
    </>
  );
}

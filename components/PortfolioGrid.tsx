"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { filters, projects } from "@/lib/data";

type Project = (typeof projects)[number] & { image?: string; url?: string };

// Put the PNG files in /public/projects/. Keys must match each project's title.
const assets: Record<string, { image: string; url: string }> = {
  "Samewade Academy": { image: "/projects/samewade.png", url: "https://samewade.com" },
  "E-learning Website": { image: "/projects/hirkaab.png", url: "https://hirkaab.com" },
  "Eab Group Website": { image: "/projects/eabgroup.png", url: "https://eabgroup.so" },
  "School Website": { image: "/projects/citizencollege.png", url: "https://citizencollege.so" },
  "Spectre Cybersecurity": { image: "/projects/spectre.png", url: "https://spectrecybersecurity.com/" },
  "Dvt Solution": { image: "/projects/dvtsolution.png", url: "https://dvtsolution.com/" },
};

function Preview({ p }: { p: Project }) {
  if (p.image) {
    return <Image src={p.image} alt={`${p.title} preview`} fill className="object-cover" sizes="(min-width: 768px) 33vw, 100vw" />;
  }
  return (
    <div
      className="absolute inset-0 grid place-items-center"
      style={{ background: `linear-gradient(145deg, rgb(${p.hue} / 0.28), rgb(${p.hue} / 0.06))` }}
    >
      <div className="w-[72%] overflow-hidden rounded-xl border border-line bg-surface shadow-lg">
        <div className="flex gap-1.5 border-b border-line px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
        </div>
        <div className="space-y-2 p-4">
          <div className="h-3 w-2/3 rounded" style={{ background: `rgb(${p.hue})` }} />
          <div className="h-2 w-full rounded bg-line" />
          <div className="h-2 w-5/6 rounded bg-line" />
          <div className="h-8 w-1/3 rounded-md" style={{ background: `rgb(${p.hue} / 0.35)` }} />
        </div>
      </div>
    </div>
  );
}

export default function PortfolioGrid() {
  const [filter, setFilter] = useState("All");

  const items: Project[] = projects.map((p) => ({ ...p, ...(assets[p.title] ?? {}) }));
  const list = items.filter((p) => filter === "All" || p.tags.includes(filter));

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`rounded-full border px-5 py-2 text-sm font-medium transition ${
              filter === f ? "border-brand bg-brand text-brand-fg" : "border-line bg-surface text-muted hover:text-ink"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.article
              layout
              key={p.title}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden rounded-3xl border border-line bg-surface"
            >
              <div className="relative aspect-[4/3]">
                <Preview p={p} />
                <span className="absolute left-4 top-4 rounded-full bg-bg/85 px-3 py-1 text-xs font-medium backdrop-blur">
                  {p.kind}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="rounded-full bg-soft px-3 py-1 text-xs text-muted">{s}</span>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                  {p.url ? (
                    <a href={p.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink">
                      Live demo <ExternalLink size={14} />
                    </a>
                  ) : (
                    <span className="text-sm text-muted">Delivered</span>
                  )}
                  <Link href="/contact" className="rounded-full border border-brand px-4 py-1.5 text-sm font-medium text-brand transition hover:bg-brand hover:text-brand-fg">
                    Order now
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
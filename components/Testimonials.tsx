"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { testimonials } from "@/lib/data";

const gradients = [
  ["#f59e0b", "#ef4444"],
  ["#8b5cf6", "#ec4899"],
  ["#14b8a6", "#0ea5e9"],
];

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return (parts.length > 1 ? parts[0][0] + parts[1][0] : name.slice(0, 2)).toUpperCase();
}

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const n = testimonials.length;
  const [index, setIndex] = useState(0);
  const [canScroll, setCanScroll] = useState(true);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const step = () => {
    const el = ref.current;
    if (!el || el.children.length < 2) return 1;
    return (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
  };

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const end = el.scrollLeft >= max - 4;
    setCanScroll(max > 4);
    setAtStart(el.scrollLeft < 4);
    setAtEnd(end);
    setIndex(end ? n - 1 : Math.round(el.scrollLeft / step()));
  }, [n]);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const go = (i: number) => ref.current?.scrollTo({ left: i * step(), behavior: "smooth" });
  const by = (d: number) => ref.current?.scrollBy({ left: d * step(), behavior: "smooth" });

  const arrow =
    "grid h-12 w-12 place-items-center rounded-full border border-line bg-surface transition hover:border-brand disabled:opacity-40 disabled:hover:border-line";

  return (
    <section className="border-t border-line bg-surface/50" aria-roledescription="carousel" aria-label="Client testimonials">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <h2 className="max-w-2xl text-3xl font-bold md:text-5xl">What our clients are saying</h2>

        <div
          ref={ref}
          onScroll={update}
          tabIndex={0}
          className="relative -mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-4 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden scroll-pl-5"
        >
          {testimonials.map((t, i) => {
            const [from, to] = gradients[i % gradients.length];
            return (
              <motion.figure
                key={t.handle}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="relative flex w-[86vw] max-w-[420px] shrink-0 snap-start flex-col rounded-3xl border border-line bg-surface p-7 transition-colors hover:border-brand/50"
              >
                <span aria-hidden className="absolute right-7 top-4 font-display text-7xl leading-none text-brand/15">
                  “
                </span>
                <div className="flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} size={18} className={k < t.rating ? "fill-amber-400 text-amber-400" : "text-line"} />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 italic leading-relaxed text-muted">{t.text}</blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span
                    aria-hidden
                    className="grid h-14 w-14 shrink-0 place-items-center rounded-full font-display text-lg font-bold text-white"
                    style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
                  >
                    {initials(t.name)}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold">{t.name}</span>
                    <span className="block text-sm text-muted">{t.role}</span>
                    <span className="block text-sm font-medium text-brand">{t.handle}</span>
                  </span>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>

        {canScroll && (
          <div className="mt-6 flex items-center justify-center gap-5">
            <button type="button" onClick={() => by(-1)} disabled={atStart} aria-label="Previous testimonial" className={arrow}>
              <ArrowLeft size={20} />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.handle}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  aria-current={i === index}
                  className="grid h-4 place-items-center"
                >
                  <motion.span
                    animate={{ width: i === index ? 30 : 8 }}
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className={`block h-2 rounded-full ${i === index ? "bg-brand" : "bg-line"}`}
                  />
                </button>
              ))}
            </div>
            <button type="button" onClick={() => by(1)} disabled={atEnd} aria-label="Next testimonial" className={arrow}>
              <ArrowRight size={20} />
            </button>
          </div>
        )}
       
      </div>
    </section>
  );
}

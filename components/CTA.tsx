"use client";
import { useRef } from "react";
import Link from "next/link";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  type AnimationPlaybackControls,
} from "framer-motion";
import { ArrowUpRight, Clock, GraduationCap, HeartPulse, Landmark, MessageCircle } from "lucide-react";
import { site, type NicheId } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

const paths: { id: NicheId; label: string; hint: string; Icon: typeof GraduationCap }[] = [
  { id: "education", label: "I run a school or academy", hint: "Education", Icon: GraduationCap },
 { id: "finance", label: "I run a business or finance team", hint: "Finance", Icon: Landmark },
  { id: "health", label: "I run a clinic or health service", hint: "Health", Icon: HeartPulse },
];

const dots = (alpha: number) =>
  `radial-gradient(rgb(var(--brand-fg) / ${alpha}) 1.6px, transparent 1.6px)`;

export default function CTA() {
  const reduce = !!useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);
  const sweeping = useRef<AnimationPlaybackControls[]>([]);

  // spotlight position; starts off-panel so nothing shows until the sweep or the pointer
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const mask = useMotionTemplate`radial-gradient(220px circle at ${x}px ${y}px, #000 0%, transparent 100%)`;

  const stopSweep = () => {
    sweeping.current.forEach((c) => c.stop());
    sweeping.current = [];
  };

  // one slow pass of light across the dots when the banner scrolls into view
  const sweep = () => {
    if (reduce || !panel.current) return;
    const w = panel.current.clientWidth;
    const h = panel.current.clientHeight;
    y.set(h * 0.45);
    sweeping.current = [
      animate(x, [-100, w + 100], { duration: 2.4, ease: "easeInOut" }),
      animate(y, [h * 0.7, h * 0.3], { duration: 2.4, ease: "easeInOut" }),
    ];
  };

  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <motion.div
          ref={panel}
          initial={reduce ? false : { opacity: 0, y: 30, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          onViewportEnter={sweep}
          transition={{ duration: 0.7, ease }}
          onPointerMove={(e) => {
            stopSweep();
            const r = e.currentTarget.getBoundingClientRect();
            x.set(e.clientX - r.left);
            y.set(e.clientY - r.top);
          }}
          onPointerLeave={() => {
            x.set(-400);
            y.set(-400);
          }}
          className="relative overflow-hidden rounded-[2rem] bg-brand p-8 text-brand-fg md:p-14"
        >
          {/* dot grid + spotlight */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ backgroundImage: dots(0.22), backgroundSize: "26px 26px" }}
          />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: dots(0.95),
              backgroundSize: "26px 26px",
              maskImage: mask,
              WebkitMaskImage: mask,
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-brand-fg/10 blur-3xl"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
            <div>
              <h2 className="max-w-xl text-4xl font-bold leading-[1.05] md:text-5xl">
                Ready to build something that stands out?
              </h2>
              <p className="mt-5 max-w-md text-lg opacity-85">
                Tell us about your school, finance team or clinic. We reply with a clear plan and timeline.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-fg px-7 py-3.5 font-semibold text-brand transition hover:-translate-y-0.5 hover:opacity-90"
                >
                  <MessageCircle size={18} /> Start on WhatsApp
                </a>
                <Link
                  href="/contact"
                  className="rounded-full border border-brand-fg/40 px-7 py-3.5 font-semibold transition hover:-translate-y-0.5 hover:bg-brand-fg/10"
                >
                  Send a message
                </Link>
              </div>

              <p className="mt-6 flex items-center gap-2 text-sm opacity-80">
                <Clock size={15} /> We reply within 24 hours
              </p>
            </div>

            {/* industry quick-start */}
            <div className="rounded-3xl border border-brand-fg/20 bg-brand-fg/10 p-3 backdrop-blur-sm">
              <p className="px-3 pb-2 pt-3 text-sm font-medium opacity-85">Where do you work?</p>
              <ul className="space-y-2">
                {paths.map(({ id, label, hint, Icon }, i) => (
                  <motion.li
                    key={id}
                    initial={reduce ? false : { opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1, ease }}
                  >
                    <Link
                      href={`/contact?niche=${id}`}
                      className="group flex items-center gap-4 rounded-2xl bg-brand-fg px-4 py-4 text-brand transition hover:-translate-y-0.5"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/12 text-brand">
                        <Icon size={21} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold leading-snug">{label}</span>
                        <span className="text-xs opacity-70">{hint} systems and websites</span>
                      </span>
                      <ArrowUpRight
                        size={20}
                        className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

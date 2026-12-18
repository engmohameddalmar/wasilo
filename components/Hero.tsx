"use client";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { GraduationCap, HeartPulse, Landmark, MessageCircle } from "lucide-react";
import { site, stats } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

/* One floating card: parallax on pointer move, entrance, then a slow idle float. */
function Layer({
  sx,
  sy,
  depth,
  delay,
  className,
  children,
}: {
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  depth: number;
  delay: number;
  className: string;
  children: React.ReactNode;
}) {
  const x = useTransform(sx, (v) => v * depth);
  const y = useTransform(sy, (v) => v * depth);
  const reduce = useReducedMotion();
  return (
    <motion.div className={`absolute ${className}`} style={{ x, y }}>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 36, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay, ease }}
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, -9, 0] }}
          transition={{ duration: 5 + delay * 4, repeat: Infinity, ease: "easeInOut" }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

const shell =
  "rounded-2xl border border-line bg-surface/90 p-4 backdrop-blur ";

function FinanceCard() {
  const bars = [38, 58, 46, 74, 62, 92];
  return (
    <div className={shell}>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-medium">
          <span className="grid h-7 w-7 place-items-center rounded-lg" style={{ background: "rgb(14 165 233 / 0.18)", color: "rgb(14 165 233)" }}>
            <Landmark size={15} />
          </span>
          Revenue
        </span>
        <span className="rounded-full bg-soft px-2 py-0.5 text-xs font-medium text-brand">+18%</span>
      </div>
      <p className="mt-3 font-display text-3xl font-bold">$12,480</p>
      <div className="mt-4 flex h-20 items-end gap-2">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.7, delay: 0.9 + i * 0.07, ease }}
            style={{ height: `${h}%`, transformOrigin: "bottom" }}
            className={`flex-1 rounded-md ${i === bars.length - 1 ? "bg-brand" : "bg-brand/25"}`}
          />
        ))}
      </div>
    </div>
  );
}

function EducationCard() {
  return (
    <div className={shell}>
      <span className="flex items-center gap-2 text-sm font-medium">
        <span className="grid h-7 w-7 place-items-center rounded-lg" style={{ background: "rgb(245 158 11 / 0.18)", color: "rgb(245 158 11)" }}>
          <GraduationCap size={15} />
        </span>
        Attendance today
      </span>
      <p className="mt-3 font-display text-3xl font-bold">94%</p>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-soft">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "94%" }}
          transition={{ duration: 1, delay: 1.1, ease }}
          className="h-full rounded-full bg-brand"
        />
      </div>
      <div className="mt-4 flex items-center">
        {["AH", "MS", "FA", "YO"].map((n, i) => (
          <span
            key={n}
            className="-ml-2 grid h-7 w-7 place-items-center rounded-full border-2 border-surface bg-soft text-[10px] font-semibold first:ml-0"
          >
            {n}
          </span>
        ))}
        <span className="ml-2 text-xs text-muted">Class 7B</span>
      </div>
    </div>
  );
}

function HealthCard() {
  const rows = [
    { t: "09:30", n: "Amina K.", s: "Checkup", on: true },
    { t: "10:15", n: "Yusuf M.", s: "Follow-up", on: false },
    { t: "11:00", n: "Hodan A.", s: "Vaccination", on: false },
  ];
  return (
    <div className={shell}>
      <span className="flex items-center gap-2 text-sm font-medium">
        <span className="grid h-7 w-7 place-items-center rounded-lg" style={{ background: "rgb(244 63 94 / 0.16)", color: "rgb(244 63 94)" }}>
          <HeartPulse size={15} />
        </span>
        Appointments
      </span>
      <ul className="mt-3 space-y-2">
        {rows.map((r) => (
          <li
            key={r.t}
            className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm ${r.on ? "bg-soft" : ""}`}
          >
            <span className="flex items-center gap-3">
              <span className="w-11 text-xs text-muted">{r.t}</span>
              <span className="font-medium">{r.n}</span>
            </span>
            <span className="flex items-center gap-1.5 text-xs text-muted">
              {r.on && <span className="h-1.5 w-1.5 rounded-full bg-brand" />}
              {r.s}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 70, damping: 16 });
  const sy = useSpring(my, { stiffness: 70, damping: 16 });

  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid absolute inset-0 -z-10" />
    

      <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 md:pt-20">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
          {/* copy */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm text-muted"
            >
              <span className="h-2 w-2 rounded-full bg-brand" />
              Software agency based in Somalia
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease }}
              className="mt-6 text-2xl font-bold leading-[1.04] sm:text-5xl lg:text-4xl"
            >
              Reliable, affordable software for businesses and institutions.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease }}
              className="mt-6 max-w-xl text-muted"
            >
              Wasilo Digital designs and builds websites, web apps and management systems for schools, companies,
              hospitals, hotels and more, then keeps them running with hosting, maintenance and support.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link
                href="/contact"
                className="rounded-full bg-brand px-7 py-3.5 font-semibold text-brand-fg transition hover:-translate-y-0.5 hover:opacity-90"
              >
                Get a free quote
              </Link>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-7 py-3.5 font-semibold transition hover:-translate-y-0.5 hover:border-brand"
              >
                <MessageCircle size={18} /> Chat on WhatsApp
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-10 flex max-w-md divide-x divide-line"
            >
              {stats.map((s) => (
                <div key={s.label} className="flex-1 px-5 first:pl-0">
                  <p className="font-display text-3xl font-bold">{s.value}</p>
                  <p className="mt-1 text-sm text-muted">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* floating product cards */}
          <div
            className="relative mx-auto h-[400px] w-full max-w-[520px] sm:h-[460px]"
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              mx.set((e.clientX - r.left) / r.width - 0.5);
              my.set((e.clientY - r.top) / r.height - 0.5);
            }}
            onPointerLeave={() => {
              mx.set(0);
              my.set(0);
            }}
            aria-hidden
          >
            <Layer sx={sx} sy={sy} depth={-26} delay={0.35} className="left-0 top-[14%] w-[62%]">
              <FinanceCard />
            </Layer>
            <Layer sx={sx} sy={sy} depth={34} delay={0.5} className="right-0 top-0 w-[50%]">
              <EducationCard />
            </Layer>
            <Layer sx={sx} sy={sy} depth={-14} delay={0.65} className="bottom-0 right-[4%] w-[66%]">
              <HealthCard />
            </Layer>
          </div>
        </div>

      </div>
    </section>
  );
}

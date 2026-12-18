"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

// network nodes (viewBox 1200 x 500) and the links between them
const nodes = [
  [700, 90], [820, 160], [930, 70], [1010, 210], [1120, 130],
  [760, 300], [880, 380], [1000, 330], [1110, 420], [650, 430],
] as const;
const links = [
  [0, 1], [1, 2], [1, 3], [3, 4], [1, 5], [5, 6], [6, 7], [3, 7], [7, 8], [5, 9],
] as const;

function Network({ reduce }: { reduce: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 500"
      preserveAspectRatio="xMaxYMid slice"
      className="pointer-events-none absolute inset-y-0 right-0 h-full w-full text-brand lg:w-[75%]"
    >
      <g stroke="currentColor" strokeOpacity="0.18" strokeWidth="1">
        {links.map(([a, b], i) => (
          <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
        ))}
      </g>
      {nodes.map(([cx, cy], i) => (
        <motion.circle
          key={i}
          cx={cx}
          cy={cy}
          r={i % 3 === 0 ? 3.5 : 2.5}
          fill="currentColor"
          initial={{ opacity: 0.55 }}
          animate={reduce ? undefined : { opacity: [0.35, 0.9, 0.35] }}
          transition={{ duration: 4 + (i % 4), repeat: Infinity, ease: "easeInOut", delay: i * 0.35 }}
        />
      ))}
    </svg>
  );
}

export default function PageHeader({
  title,
  titleSecond,
  children,
}: {
  title: string; // eyebrow, e.g. "Services"
  titleSecond: string; // first headline line, e.g. "Everything You Need to"
  children?: ReactNode; // highlighted line, e.g. "Win Online"
}) {
  const reduce = !!useReducedMotion();

  return (
    <section className="border-t border-line">
      <div className="relative overflow-hidden bg-gradient-to-br from-brand/[0.04] via-transparent to-brand/[0.09]">
        {/* grid lines */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgb(var(--brand) / 0.08) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--brand) / 0.08) 1px, transparent 1px)",
            backgroundSize: "96px 96px",
          }}
        />
        {/* soft glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/4 top-1/2 h-[26rem] w-[26rem] -translate-y-1/2 rounded-full bg-brand/10 blur-3xl"
        />
        <Network reduce={reduce} />

        <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-24">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease }}
          >
            <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand">
              <span className="h-0.5 w-8 bg-brand" />
              {title}
            </div>

            {/* no hardcoded color: inherits your theme's foreground */}
            <h2 className="mt-6 text-3xl font-extrabold leading-[1.02] tracking-tight md:text-4xl">
              {titleSecond}
              <span className="block text-brand">{children}</span>
            </h2>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
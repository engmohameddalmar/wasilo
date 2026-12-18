"use client";
import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, MotionConfig, motion, type Variants } from "framer-motion";
import { services } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

/* panel: fades in on change, children (the art) inherit "show" and "hover" */
const panel: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.2 } },
  hover: {},
};

const pop = (delay: number): Variants => ({
  hidden: { opacity: 0, scale: 0.6 },
  show: { opacity: 1, scale: 1, transition: { delay, duration: 0.45, ease } },
});

const grow = (w: number, delay: number): Variants => ({
  hidden: { width: 0 },
  show: { width: w, transition: { delay, duration: 0.6, ease } },
});

// pathLength is valid on SVG elements but missing from the Variants type, hence the cast.
const draw = (delay: number, duration = 0.6, extra: Record<string, unknown> = {}) =>
  ({
    hidden: { pathLength: 0 },
    show: { pathLength: 1, transition: { delay, duration, ease } },
    ...extra,
  }) as unknown as Variants;

const box = { transformBox: "fill-box", transformOrigin: "center" } as const;

/* ---------- Web Design: an artboard with a selection frame and a colour palette ---------- */
function DesignArt() {
  return (
    <svg viewBox="0 0 220 150" className="h-full w-full" role="img" aria-label="Website design canvas">
      <rect x="12" y="12" width="140" height="126" rx="14" className="fill-surface stroke-line" strokeWidth="1.5" />
      <motion.rect x="24" y="24" height="14" rx="7" className="fill-brand" opacity=".25" variants={grow(116, 0.2)} />
      <motion.rect x="24" y="48" height="9" rx="4.5" className="fill-ink" variants={grow(88, 0.3)} />
      <motion.rect x="24" y="63" height="7" rx="3.5" className="fill-line" variants={grow(104, 0.4)} />
      <motion.rect x="24" y="76" height="7" rx="3.5" className="fill-line" variants={grow(70, 0.5)} />
      <motion.g variants={pop(0.6)} style={box}>
        <rect x="24" y="94" width="50" height="34" rx="9" className="fill-brand" opacity=".2" />
        <rect x="80" y="94" width="50" height="34" rx="9" className="fill-soft" />
      </motion.g>

      <motion.rect
        x="19"
        y="43"
        width="100"
        height="19"
        rx="4"
        fill="none"
        className="stroke-brand"
        strokeWidth="1.5"
        strokeDasharray="4 3"
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { delay: 0.9, duration: 0.4 } } }}
      />
      {[
        [19, 43],
        [119, 43],
        [19, 62],
        [119, 62],
      ].map(([x, y], i) => (
        <motion.rect
          key={i}
          x={x - 2.5}
          y={y - 2.5}
          width="5"
          height="5"
          rx="1"
          className="fill-surface stroke-brand"
          strokeWidth="1.5"
          variants={pop(1 + i * 0.05)}
          style={box}
        />
      ))}

      <rect x="160" y="12" width="48" height="126" rx="14" className="fill-surface stroke-line" strokeWidth="1.5" />
      {["fill-brand", "fill-ink", "fill-amber-400", "fill-sky-400"].map((c, i) => (
        <motion.circle
          key={c}
          cx="184"
          cy={34 + i * 22}
          r="8"
          className={c}
          style={box}
          variants={{
            hidden: { opacity: 0, scale: 0.4 },
            show: { opacity: 1, scale: 1, transition: { delay: 0.5 + i * 0.1, duration: 0.4, ease } },
            hover: { scale: 1.25, transition: { duration: 0.25 } },
          }}
        />
      ))}
      <text x="184" y="128" textAnchor="middle" className="fill-ink" fontSize="13" fontWeight="700">
        Aa
      </text>
    </svg>
  );
}

/* ---------- Web Development: a browser page that builds itself; the cursor jumps on hover ---------- */
function WebArt() {
  return (
    <svg viewBox="0 0 220 150" className="h-full w-full" role="img" aria-label="Website being built">
      <rect x="10" y="10" width="200" height="130" rx="14" className="fill-surface stroke-line" strokeWidth="1.5" />
      <circle cx="26" cy="26" r="3.5" className="fill-line" />
      <circle cx="38" cy="26" r="3.5" className="fill-line" />
      <circle cx="50" cy="26" r="3.5" className="fill-line" />
      <rect x="68" y="19" width="104" height="14" rx="7" className="fill-soft" />

      <motion.rect x="26" y="54" height="10" rx="5" className="fill-ink" variants={grow(112, 0.2)} />
      <motion.rect x="26" y="72" height="8" rx="4" className="fill-line" variants={grow(84, 0.3)} />
      <motion.rect x="26" y="86" height="8" rx="4" className="fill-line" variants={grow(98, 0.4)} />
      <motion.rect
        x="26"
        y="106"
        height="18"
        rx="9"
        className="fill-brand"
        variants={{
          hidden: { width: 0 },
          show: { width: 52, transition: { delay: 0.55, duration: 0.5, ease } },
          hover: { width: 64, transition: { duration: 0.3 } },
        }}
      />

      <motion.g variants={pop(0.5)} style={box}>
        <rect x="150" y="54" width="46" height="70" rx="10" className="fill-brand" opacity=".18" />
        <circle cx="173" cy="80" r="10" className="fill-brand" opacity=".65" />
        <rect x="158" y="100" width="30" height="6" rx="3" className="fill-brand" opacity=".5" />
      </motion.g>

      <motion.path
        d="M0 0 L0 15 L4.5 11 L8 18 L11 16.5 L7.5 10 L13 10 Z"
        className="fill-ink stroke-surface"
        strokeWidth="1"
        variants={{
          hidden: { x: 150, y: 120, opacity: 0 },
          show: { x: 60, y: 114, opacity: 1, transition: { delay: 0.9, duration: 0.7, ease } },
          hover: { x: 168, y: 84, transition: { duration: 0.7, ease } },
        }}
      />
    </svg>
  );
}

/* ---------- Software Development: one hub connected to records, payments, people and reports ---------- */
const nodes = [
  { x: 40, y: 34 },
  { x: 180, y: 34 },
  { x: 40, y: 116 },
  { x: 180, y: 116 },
];

function SystemArt() {
  return (
    <svg viewBox="0 0 220 150" className="h-full w-full" role="img" aria-label="Connected business system">
      {nodes.map((n, i) => (
        <motion.line
          key={i}
          x1="110"
          y1="75"
          x2={n.x}
          y2={n.y}
          className="stroke-line"
          strokeWidth="2"
          strokeLinecap="round"
          variants={draw(0.2 + i * 0.1)}
        />
      ))}

      {nodes.map((n, i) => (
        <motion.circle
          key={`p${i}`}
          cx="110"
          cy="75"
          r="3.5"
          className="fill-brand"
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 0 },
            hover: {
              cx: [110, n.x],
              cy: [75, n.y],
              opacity: [0, 1, 0],
              transition: { duration: 1.2, repeat: Infinity, delay: i * 0.2, ease: "easeInOut" },
            },
          }}
        />
      ))}

      <motion.g
        variants={{
          hidden: { opacity: 0, scale: 0.6 },
          show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease } },
          hover: { scale: 1.1, transition: { duration: 0.3 } },
        }}
        style={box}
      >
        <rect x="88" y="53" width="44" height="44" rx="13" className="fill-brand" />
        <path d="M97 68 l5 14 l8 -12 l8 12 l5 -14" fill="none" className="stroke-brand-fg" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>

      <motion.g variants={pop(0.5)} style={box}>
        <circle cx="40" cy="34" r="19" className="fill-surface stroke-line" strokeWidth="1.5" />
        <rect x="32" y="26" width="16" height="16" rx="3" className="fill-brand" opacity=".25" />
        <rect x="35" y="30" width="10" height="2.5" rx="1.2" className="fill-brand" />
        <rect x="35" y="35" width="7" height="2.5" rx="1.2" className="fill-brand" />
      </motion.g>
      <motion.g variants={pop(0.6)} style={box}>
        <circle cx="180" cy="34" r="19" className="fill-surface stroke-line" strokeWidth="1.5" />
        <circle cx="180" cy="34" r="8.5" className="fill-brand" opacity=".25" />
        <rect x="178.6" y="28" width="2.8" height="12" rx="1.4" className="fill-brand" />
      </motion.g>
      <motion.g variants={pop(0.7)} style={box}>
        <circle cx="40" cy="116" r="19" className="fill-surface stroke-line" strokeWidth="1.5" />
        <circle cx="35" cy="112" r="4.5" className="fill-brand" opacity=".5" />
        <circle cx="45" cy="112" r="4.5" className="fill-brand" />
        <path d="M28 126 q7 -9 14 0" className="fill-brand" opacity=".35" />
        <path d="M38 126 q7 -9 14 0" className="fill-brand" opacity=".7" />
      </motion.g>
      <motion.g variants={pop(0.8)} style={box}>
        <circle cx="180" cy="116" r="19" className="fill-surface stroke-line" strokeWidth="1.5" />
        {[8, 14, 10, 18].map((h, i) => (
          <rect key={i} x={170 + i * 6} y={126 - h} width="4" height={h} rx="2" className="fill-brand" opacity={i === 3 ? 1 : 0.4} />
        ))}
      </motion.g>
    </svg>
  );
}

/* ---------- Domain & Hosting: servers linked to a domain, secured with SSL ---------- */
function HostingArt() {
  return (
    <svg viewBox="0 0 220 150" className="h-full w-full" role="img" aria-label="Servers connected to a domain">
      {[0, 1, 2].map((i) => (
        <motion.g key={i} variants={pop(0.2 + i * 0.12)} style={box}>
          <rect x="14" y={18 + i * 40} width="110" height="32" rx="10" className="fill-surface stroke-line" strokeWidth="1.5" />
          <circle cx="29" cy={34 + i * 40} r="4" className="fill-brand" />
          <rect x="42" y={29 + i * 40} width="52" height="5" rx="2.5" className="fill-line" />
          <rect x="42" y={38 + i * 40} width="32" height="4" rx="2" className="fill-line" opacity=".6" />
          <circle cx="110" cy={34 + i * 40} r="3" className="fill-brand" opacity=".4" />
        </motion.g>
      ))}

      <motion.path
        d="M124 34 H150 M124 74 H150 M124 114 H150 M150 34 V114"
        fill="none"
        className="stroke-line"
        strokeWidth="2"
        strokeLinecap="round"
        variants={draw(0.6, 0.7)}
      />

      <motion.circle
        cx="124"
        cy="74"
        r="3.5"
        className="fill-brand"
        variants={{
          hidden: { opacity: 0 },
          show: { opacity: 0 },
          hover: {
            cx: [124, 150],
            opacity: [0, 1, 0],
            transition: { duration: 1, repeat: Infinity, ease: "easeInOut" },
          },
        }}
      />

      <motion.g variants={pop(0.9)} style={box}>
        <rect x="150" y="60" width="58" height="28" rx="14" className="fill-brand" />
        <text x="179" y="78.5" textAnchor="middle" className="fill-brand-fg" fontSize="12" fontWeight="700">
          .so
        </text>
      </motion.g>

      <motion.g variants={pop(1.1)} style={box}>
        <circle cx="179" cy="114" r="14" className="fill-surface stroke-line" strokeWidth="1.5" />
        <rect x="173" y="113" width="12" height="9" rx="2" className="fill-brand" />
        <path d="M175.5 113 v-3 a3.5 3.5 0 0 1 7 0 v3" fill="none" className="stroke-brand" strokeWidth="2" strokeLinecap="round" />
      </motion.g>
    </svg>
  );
}

/* ---------- Maintenance & Support: a shield with backups, updates, support and bug fixes around it ---------- */
const shield = "M110 20 L148 33 V70 C148 96 132 112 110 124 C88 112 72 96 72 70 V33 Z";

function SupportArt() {
  const float = { hover: { y: -5, transition: { duration: 0.3 } } };
  return (
    <svg viewBox="0 0 220 150" className="h-full w-full" role="img" aria-label="Protected and supported system">
      <motion.path d={shield} className="fill-soft" variants={pop(0.1)} style={box} />
      <motion.path d={shield} fill="none" className="stroke-brand" strokeWidth="3" strokeLinejoin="round" variants={draw(0.2, 0.9)} />
      <motion.path
        d="M94 74 l12 12 l24 -26"
        fill="none"
        className="stroke-brand"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={draw(0.9, 0.5, { hover: { pathLength: [0, 1], transition: { duration: 0.5 } } })}
      />

      <motion.g variants={{ ...pop(0.6), ...float }} style={box}>
        <circle cx="34" cy="48" r="17" className="fill-surface stroke-line" strokeWidth="1.5" />
        <rect x="25" y="39" width="18" height="5" rx="2.5" className="fill-brand" />
        <rect x="25" y="46" width="18" height="5" rx="2.5" className="fill-brand" opacity=".65" />
        <rect x="25" y="53" width="18" height="5" rx="2.5" className="fill-brand" opacity=".35" />
      </motion.g>

      <motion.g variants={{ ...pop(0.7), ...float }} style={box}>
        <circle cx="186" cy="48" r="17" className="fill-surface stroke-line" strokeWidth="1.5" />
        <path d="M186 57 V40 M178.5 47.5 L186 40 L193.5 47.5" fill="none" className="stroke-brand" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>

      <motion.g variants={{ ...pop(0.8), ...float }} style={box}>
        <circle cx="34" cy="108" r="17" className="fill-surface stroke-line" strokeWidth="1.5" />
        <ellipse cx="34" cy="111" rx="5.5" ry="7.5" className="fill-brand" />
        <circle cx="34" cy="101" r="3" className="fill-brand" />
        <path d="M28.5 107 l-5 -3 M28.5 112 H22.5 M28.5 117 l-5 3 M39.5 107 l5 -3 M39.5 112 H45.5 M39.5 117 l5 3" fill="none" className="stroke-brand" strokeWidth="2" strokeLinecap="round" />
      </motion.g>

      <motion.g variants={{ ...pop(0.9), ...float }} style={box}>
        <circle cx="186" cy="108" r="17" className="fill-surface stroke-line" strokeWidth="1.5" />
        <rect x="176" y="99" width="20" height="14" rx="5" className="fill-brand" />
        <path d="M181 112 l-3 6 l9 -6 Z" className="fill-brand" />
        <circle cx="181.5" cy="106" r="1.5" className="fill-surface" />
        <circle cx="186" cy="106" r="1.5" className="fill-surface" />
        <circle cx="190.5" cy="106" r="1.5" className="fill-surface" />
      </motion.g>
    </svg>
  );
}

const arts = [DesignArt, WebArt, SystemArt, HostingArt, SupportArt];
const pad = (n: number) => String(n).padStart(2, "0");

type ServicesProps = {
  showHeading?: boolean;
};

export default function Services({ showHeading }: ServicesProps) {
  return (
    <MotionConfig reducedMotion="user">
      <section className="border-t border-line bg-bg">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
         {showHeading !== false && (
        <>
        <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
          Our services
        </h2>
        <p className="mt-5 max-w-xl text-lg text-muted">
          Five services that take you from a first website to a running system, with the hosting and support to keep it
          online.
        </p>
  </>

)}
         
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
            {services.map((item, i) => {
              const Art = arts[i] ?? DesignArt;
              return (
                <li
                  key={item.title}
                  className={`${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${i === 4 ? "md:col-span-2" : ""}`}
                >
                  <motion.article
                    initial="hidden"
                    whileInView="show"
                    whileHover="hover"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={{ hidden: {}, show: {}, hover: {} }}
                    className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-colors hover:border-brand/60"
                  >
                    <div className="flex h-60 items-center justify-center bg-soft p-6">
                      <div className="aspect-[220/150] h-full max-w-full">
                        <Art />
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col items-start p-6 md:p-8">
                      <h3 className="text-2xl font-bold">{item.title}</h3>
                      <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
                      <p className="mt-4 text-sm font-medium">{item.tags.join(", ")}</p>
                      <Link
                        href={`/contact?service=${encodeURIComponent(item.title)}`}
                        aria-label={`Discuss your project: ${item.title}`}
                        className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-brand hover:underline"
                      >
                        Discuss your project <ArrowUpRight size={18} />
                      </Link>
                    </div>
                  </motion.article>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </MotionConfig>
  );
}
"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { BedDouble, Boxes, Check, GraduationCap, HeartPulse, Landmark, UtensilsCrossed, Users } from "lucide-react";
import { MotionConfig, animate, motion } from "framer-motion";
import { niches, phases, sharedCore, systems } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

/* ---------- small helpers (used by the reusable mocks below) ---------- */

function Counter({ value, prefix = "" }: { value: number; prefix?: string }) {
  const [v, setV] = useState(value);
  const last = useRef(value);
  useEffect(() => {
    const c = animate(last.current, value, {
      duration: 0.6,
      ease: "easeOut",
      onUpdate: (l) => {
        last.current = l;
        setV(Math.round(l));
      },
    });
    return () => c.stop();
  }, [value]);
  return (
    <span>
      {prefix}
      {v.toLocaleString("en-US")}
    </span>
  );
}

function Window({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface ">
      <div className="flex items-center gap-2 border-b border-line bg-soft/60 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="ml-3 text-xs font-medium text-muted">{title}</span>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

const rowIn = (i: number) => ({
  initial: { opacity: 0, x: 18 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.45, delay: 0.15 + i * 0.07, ease },
});

function Avatar({ text, rgb }: { text: string; rgb: string }) {
  return (
    <span
      className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[11px] font-semibold"
      style={{ background: `rgb(${rgb} / 0.2)`, color: `rgb(${rgb})` }}
    >
      {text}
    </span>
  );
}

/* ---------- Education: tap a status to take attendance (kept for reuse) ---------- */

const students = [
  { n: "Amina Hassan", i: "AH" },
  { n: "Mohamed Sahal", i: "MS" },
  { n: "Fadumo Ali", i: "FA" },
  { n: "Yusuf Omar", i: "YO" },
  { n: "Hodan Abdi", i: "HA" },
];

export function SchoolMock({ rgb }: { rgb: string }) {
  const [present, setPresent] = useState([true, true, false, true, true]);
  const count = present.filter(Boolean).length;
  const pct = (count / present.length) * 100;

  return (
    <Window title="Class 7B · Attendance">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs text-muted">Present today</p>
          <p className="font-display text-3xl font-bold">
            <Counter value={count} />
            <span className="text-lg font-medium text-muted"> / {present.length}</span>
          </p>
        </div>
        <p className="text-sm font-semibold text-brand">
          <Counter value={Math.round(pct)} />%
        </p>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-soft">
        <motion.div className="h-full rounded-full bg-brand" animate={{ width: `${pct}%` }} transition={{ duration: 0.5, ease }} />
      </div>

      <ul className="mt-4 space-y-1.5">
        {students.map((s, i) => (
          <motion.li key={s.n} {...rowIn(i)} className="flex items-center justify-between rounded-xl px-2 py-1.5 hover:bg-soft/70">
            <span className="flex items-center gap-3 text-sm font-medium">
              <Avatar text={s.i} rgb={rgb} /> {s.n}
            </span>
            <button
              type="button"
              aria-pressed={present[i]}
              onClick={() => setPresent((p) => p.map((v, k) => (k === i ? !v : v)))}
              className={`w-20 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                present[i] ? "bg-brand/15 text-brand" : "bg-line text-muted"
              }`}
            >
              {present[i] ? "Present" : "Absent"}
            </button>
          </motion.li>
        ))}
      </ul>
    </Window>
  );
}

/* ---------- Accounting: tap a status to mark an invoice paid (kept for reuse) ---------- */

const invoices = [
  { id: "INV-1042", c: "Hodan Trading", a: 1200 },
  { id: "INV-1043", c: "Barwaaqo Mart", a: 850 },
  { id: "INV-1044", c: "Nasiib Print", a: 430 },
  { id: "INV-1045", c: "Iftin Supplies", a: 2150 },
];

export function FinanceMock() {
  const [paid, setPaid] = useState([true, false, false, true]);
  const collected = invoices.reduce((t, inv, i) => t + (paid[i] ? inv.a : 0), 0);
  const outstanding = invoices.reduce((t, inv, i) => t + (paid[i] ? 0 : inv.a), 0);

  return (
    <Window title="Accounting · Invoices">
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-soft p-3">
          <p className="text-xs text-muted">Collected</p>
          <p className="font-display text-2xl font-bold text-brand">
            <Counter value={collected} prefix="$" />
          </p>
        </div>
        <div className="rounded-xl bg-soft p-3">
          <p className="text-xs text-muted">Outstanding</p>
          <p className="font-display text-2xl font-bold">
            <Counter value={outstanding} prefix="$" />
          </p>
        </div>
      </div>

      <ul className="mt-4 space-y-1.5">
        {invoices.map((inv, i) => (
          <motion.li key={inv.id} {...rowIn(i)} className="flex items-center justify-between rounded-xl px-2 py-1.5 hover:bg-soft/70">
            <span>
              <span className="block text-sm font-medium">{inv.c}</span>
              <span className="text-xs text-muted">
                {inv.id} · ${inv.a.toLocaleString("en-US")}
              </span>
            </span>
            <button
              type="button"
              aria-pressed={paid[i]}
              onClick={() => setPaid((p) => p.map((v, k) => (k === i ? !v : v)))}
              className={`w-20 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                paid[i] ? "bg-brand/15 text-brand" : "bg-line text-muted"
              }`}
            >
              {paid[i] ? "Paid" : "Pending"}
            </button>
          </motion.li>
        ))}
      </ul>
    </Window>
  );
}

/* ---------- Hospital: tap a patient to move them along the queue (kept for reuse) ---------- */

const appts = [
  { t: "09:00", n: "Amina K.", s: "Checkup" },
  { t: "09:30", n: "Yusuf M.", s: "Follow-up" },
  { t: "10:15", n: "Hodan A.", s: "Vaccination" },
  { t: "11:00", n: "Abdi R.", s: "Lab results" },
];
const stages = ["Waiting", "In room", "Done"];

export function ClinicMock({ rgb }: { rgb: string }) {
  const [stage, setStage] = useState([2, 1, 0, 0]);
  const waiting = stage.filter((s) => s === 0).length;
  const done = stage.filter((s) => s === 2).length;

  return (
    <Window title="Today’s appointments">
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-soft p-3">
          <p className="text-xs text-muted">Waiting</p>
          <p className="font-display text-2xl font-bold">
            <Counter value={waiting} />
          </p>
        </div>
        <div className="rounded-xl bg-soft p-3">
          <p className="text-xs text-muted">Seen today</p>
          <p className="font-display text-2xl font-bold text-brand">
            <Counter value={done} />
          </p>
        </div>
      </div>

      <ul className="mt-4 space-y-1.5">
        {appts.map((a, i) => (
          <motion.li key={a.t} {...rowIn(i)} className="flex items-center justify-between rounded-xl px-2 py-1.5 hover:bg-soft/70">
            <span className="flex items-center gap-3">
              <Avatar text={a.n.slice(0, 1) + a.n.split(" ")[1].slice(0, 1)} rgb={rgb} />
              <span>
                <span className="block text-sm font-medium">{a.n}</span>
                <span className="text-xs text-muted">
                  {a.t} · {a.s}
                </span>
              </span>
            </span>
            <button
              type="button"
              onClick={() => setStage((p) => p.map((v, k) => (k === i ? (v + 1) % 3 : v)))}
              aria-label={`${a.n}: ${stages[stage[i]]}. Tap to change`}
              className={`w-20 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                stage[i] === 2 ? "bg-brand/15 text-brand" : stage[i] === 1 ? "" : "bg-line text-muted"
              }`}
              style={stage[i] === 1 ? { background: "rgb(245 158 11 / 0.18)", color: "rgb(217 119 6)" } : undefined}
            >
              {stages[stage[i]]}
            </button>
          </motion.li>
        ))}
      </ul>
    </Window>
  );
}

/* ---------- section ---------- */

const productIcons: Record<string, typeof Users> = {
  "School Management System": GraduationCap,
  "Accounting System": Landmark,
  "HR & Payroll System": Users,
  "Inventory & POS System": Boxes,
  "Hospital Management System": HeartPulse,
  "Hotel Management System": BedDouble,
  "Restaurant Management System": UtensilsCrossed,
};

function StatusChip({ phase }: { phase: number }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        phase === 1 ? "bg-brand/15 text-brand" : "border border-line text-muted"
      }`}
    >
      {phases[phase]}
    </span>
  );
}

export default function Systems() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold md:text-5xl">Management systems built for your sector</h2>
            <p className="mt-4 text-lg text-muted">
              Reusable systems you can adopt instead of building from scratch, all sharing one reliable core.
            </p>
          </div>

          {/* shared modules */}
          <ul className="mt-8 flex flex-wrap gap-2.5" aria-label="Shared by every system">
            {sharedCore.map((c, i) => (
              <motion.li
                key={c}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07, ease }}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm"
              >
                <Check size={14} strokeWidth={3} className="text-brand" />
                {c}
              </motion.li>
            ))}
          </ul>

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
  );
}
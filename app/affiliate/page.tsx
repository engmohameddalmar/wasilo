import type { Metadata } from "next";
import Link from "next/link";
import { Check, ChevronDown, Code2, Link2, Mail, MessageCircle, Users, Wallet } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { niches, services, site } from "@/lib/data";
import { sectorIcons } from "@/lib/sector-icons";

const RATE = 20; // affiliate share of the profit, in percent

export const metadata: Metadata = {
  title: "Refer and earn",
  description: `Connect a client with Wasilo Digital and earn ${RATE}% of the profit when we build their website or system.`,
};

const steps = [
  {
    icon: Users,
    title: "Find a client",
    text: "Someone you know needs a website, an app, a management system or hosting for their business.",
  },
  {
    icon: Link2,
    title: "Connect them with us",
    text: "Send us their name and contact on WhatsApp or email. That is all you do.",
  },
  {
    icon: Code2,
    title: "We do the work",
    text: "We talk to the client, build the project and deliver it. You never have to manage anything.",
  },
  {
    icon: Wallet,
    title: "You get paid directly",
    text: `Once the client pays us, your ${RATE}% of the profit is sent straight to you.`,
  },
];

const terms = [
  "You do not need to build, sell or manage anything.",
  `You earn ${RATE}% of the profit we make on every project you bring.`,
  "There is no limit on how many clients you can refer.",
  "Your share is paid directly to you after the client pays us.",
  "Works for clients in Somalia, Saudi Arabia and anywhere online.",
];

const faqs = [
  {
    q: `What does ${RATE}% of the profit mean?`,
    a: `After the project is paid and our costs are taken out, ${RATE}% of what is left is yours. We tell you the numbers before the project starts so there are no surprises.`,
  },
  {
    q: "Do I need technical skills?",
    a: "No. You only introduce the client. We handle the meetings, design, development and delivery.",
  },
  {
    q: "What kind of projects count?",
    a: "Websites, web and web apps, custom software, management systems, and domain, hosting and maintenance work. If the client is not sure what they need, introduce them anyway and we will help them decide.",
  },
  {
    q: "Does this cover software subscriptions?",
    a: "Yes, you can refer clients for our ready-made management systems too. We agree how your share is calculated with you before the client signs up, so you know exactly what to expect.",
  },
  {
    q: "How and when do I get paid?",
    a: "You are paid directly, using the method you choose, after the client has paid us for the project.",
  },
  {
    q: "Can I refer more than one client?",
    a: "Yes. Every client you bring earns you a share of that project's profit.",
  },
];

// Example only. Change the profit figure to change every number below.
const EXAMPLE_PROFIT = 300;
const yourShare = (EXAMPLE_PROFIT * RATE) / 100;
const ourShare = EXAMPLE_PROFIT - yourShare;

export default function Affiliate() {
  const whatsappLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    "Hi Wasilo Digital, I want to refer a client."
  )}`;

  return (
    <>
      <PageHeader title="Refer and earn" titleSecond="Know someone who needs a website or system?">
        Connect them with us and earn {RATE}%.
      </PageHeader>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <h2 className="font-display text-2xl font-bold md:text-3xl">How it works</h2>
        <p className="mt-2 max-w-xl text-muted">
          Four simple steps, and only the first two are yours. We build the project, you get paid directly.
        </p>

        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="relative rounded-2xl border border-line bg-surface p-6">
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-soft text-brand">
                  <Icon size={20} />
                </span>
                <span className="font-display text-3xl font-bold text-line">{i + 1}</span>
              </div>
              <h3 className="mt-5 font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-soft/50">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-16 md:grid-cols-[1fr_1.1fr] md:py-20">
          <div className="flex flex-col justify-between rounded-3xl bg-brand p-8 text-brand-fg md:p-10">
            <div>
              <p className="font-display text-7xl font-bold leading-none md:text-8xl">{RATE}%</p>
              <p className="mt-4 text-lg font-medium">of the profit on every project you bring us.</p>
            </div>
            <p className="mt-10 text-sm opacity-90">
              You make one introduction. We take care of everything after it.
            </p>
          </div>

          <div className="rounded-3xl border border-line bg-surface p-8 md:p-10">
            <h2 className="font-display text-xl font-bold">A simple example</h2>
            <p className="mt-1 text-sm text-muted">Numbers are only an example. Real projects vary.</p>

            <dl className="mt-6 divide-y divide-line">
              <div className="flex items-center justify-between py-4">
                <dt className="text-muted">Profit on the project</dt>
                <dd className="font-semibold">${EXAMPLE_PROFIT}</dd>
              </div>
              <div className="flex items-center justify-between py-4">
                <dt className="font-medium text-brand">Your share ({RATE}%)</dt>
                <dd className="font-display text-2xl font-bold text-brand">${yourShare}</dd>
              </div>
              <div className="flex items-center justify-between py-4">
                <dt className="text-muted">Wasilo Digital ({100 - RATE}%)</dt>
                <dd className="font-semibold">${ourShare}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1fr_1.2fr] md:py-20">
        <div>
          <h2 className="font-display text-2xl font-bold md:text-3xl">Good to know</h2>
          <ul className="mt-6 space-y-3">
            {terms.map((t) => (
              <li key={t} className="flex gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-soft text-brand">
                  <Check size={14} strokeWidth={3} />
                </span>
                <span className="text-muted">{t}</span>
              </li>
            ))}
          </ul>

          <h3 className="mt-10 font-display text-lg font-bold">What your client can get</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {services.map((s) => (
              <li key={s.title} className="rounded-full border border-line bg-surface px-4 py-1.5 text-sm text-muted">
                {s.title}
              </li>
            ))}
            <li className="rounded-full border border-brand/40 bg-soft px-4 py-1.5 text-sm text-brand">
              Ready-made management systems
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-2xl font-bold md:text-3xl">Who can you connect us with?</h2>
          <div className="mt-6 space-y-3">
            {niches.map(({ id, name, who, rgb }) => {
              const Icon = sectorIcons[id];
              return (
                <div key={id} className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5">
                  <span
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-xl"
                    style={{ background: `rgb(${rgb} / 0.16)`, color: `rgb(${rgb})` }}
                  >
                    <Icon size={20} />
                  </span>
                  <span>
                    <span className="block font-semibold">{name}</span>
                    <span className="text-sm text-muted">{who}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 pb-16 md:pb-20">
        <h2 className="font-display text-2xl font-bold md:text-3xl">Questions</h2>
        <div className="mt-6 space-y-3">
          {faqs.map(({ q, a }) => (
            <details key={q} className="group rounded-2xl border border-line bg-surface p-5 open:border-brand">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {q}
                <ChevronDown size={18} className="shrink-0 text-brand transition group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="rounded-3xl border border-line bg-soft p-8 text-center md:p-12">
          <h2 className="font-display text-2xl font-bold md:text-3xl">Have someone in mind?</h2>
          <p className="mx-auto mt-3 max-w-lg text-muted">
            Send us their name and what they need. We will contact them and keep you updated.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 font-semibold text-brand-fg transition hover:opacity-90"
            >
              <MessageCircle size={18} />
              Refer on WhatsApp
            </a>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent("Client referral")}`}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-6 py-3 font-semibold transition hover:border-brand"
            >
              <Mail size={18} />
              Refer by email
            </a>
          </div>
          <p className="mt-6 text-sm text-muted">
            Prefer to talk first?{" "}
            <Link href="/contact" className="font-medium text-brand underline underline-offset-4">
              Contact us
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
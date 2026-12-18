import type { Metadata } from "next";
import {
  Check, Clock, FileText, Link2, Mail, MessageCircle, MessagesSquare,
  Monitor, ShieldCheck, User, Users, Wallet,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { site } from "@/lib/data";

// Fill these in before publishing.
const LAST_UPDATED = "December 13, 2026";
const WEBSITE = "https://wasilodigital.com";
const ANALYTICS = "[analytics provider]";
const ADDRESS = "[Jeddah, Saudia Arabia]";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What personal information Wasilo Digital collects, and how we use and protect it.",
};

const collected = [
  {
    icon: User,
    title: "Contact details",
    text: "Your name, email address, phone or WhatsApp number, and organization name when you fill in our contact, quote or demo request forms.",
  },
  {
    icon: MessagesSquare,
    title: "Project details",
    text: "The details of your project or business that you share with us in messages, calls or meetings.",
  },
  {
    icon: Users,
    title: "Referrals",
    text: "Information about a potential client when you submit a referral through our referral page, including the client's name and contact details.",
  },
  {
    icon: Wallet,
    title: "Billing",
    text: "Billing and payment details needed to invoice you.",
  },
];

const uses = [
  "Reply to your enquiries and send quotes and proposals.",
  "Provide, set up, host, maintain and support our websites, software and subscriptions.",
  "Manage contracts, invoices and payments.",
  "Pay referral rewards to people who refer clients to us.",
  "Improve our website, services and marketing.",
  "Protect our website and prevent fraud or misuse.",
  "Meet legal obligations.",
];

const sharing = [
  "Service providers that help us run our business, such as hosting, domain, email, analytics and payment providers.",
  "A referrer's own contact details only where needed to pay the referral reward, and a referred client's details only for the purpose of the referral.",
  "Authorities, when the law requires it.",
  "A buyer or successor, if our business is ever sold or merged.",
];

const rights = [
  "Ask what personal information we hold about you.",
  "Ask us to correct or delete it.",
  "Object to or restrict certain uses of it.",
  "Withdraw your consent to marketing at any time.",
];

const details = [
  {
    id: "cookies",
    icon: Monitor,
    title: "Cookies and analytics",
    text: `Our website uses cookies and similar tools to make the site work, remember your preferences (such as light or dark theme) and understand how visitors use it through ${ANALYTICS}. You can block or delete cookies in your browser settings. Some parts of the site may not work properly if you do.`,
  },
  {
    id: "retention",
    icon: Clock,
    title: "How long we keep your information",
    text: "We keep personal information only as long as needed for the purposes in this policy. For example, enquiry details are kept while we are in contact with you, and client and billing records are kept for as long as the law and our business records require. After that we delete or anonymize them.",
  },
  {
    id: "security",
    icon: ShieldCheck,
    title: "Security",
    text: "We use reasonable measures to protect your information, including HTTPS encryption, access controls and regular backups. No website or internet transmission is completely secure, so we cannot guarantee absolute security. If we become aware of a breach that affects your data, we will notify you as the law requires.",
  },
];

const more = [
  {
    icon: Link2,
    title: "Third-party links",
    text: "Our website and social media pages may link to other websites such as Facebook, TikTok, LinkedIn or WhatsApp. We are not responsible for their privacy practices, so please read their policies.",
  },
  {
    icon: FileText,
    title: "Changes to this policy",
    text: "We may update this policy from time to time. The latest version will always be on this page with the date at the top. If we make significant changes, we will tell you through the website or by email.",
  },
];

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-soft text-brand">
            <Check size={14} strokeWidth={3} />
          </span>
          <span className="text-muted">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function InfoRow({ id, icon: Icon, title, text }: { id?: string; icon: typeof User; title: string; text: string }) {
  return (
    <div id={id} className="flex scroll-mt-24 gap-4 rounded-2xl border border-line bg-surface p-5 md:p-6">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-soft text-brand">
        <Icon size={20} />
      </span>
      <div>
        <h2 className="font-semibold">{title}</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
      </div>
    </div>
  );
}

export default function Privacy() {
  return (
    <>
      <PageHeader title="Privacy Policy" titleSecond="What we collect and how we protect it.">
        Last updated: {LAST_UPDATED}
      </PageHeader>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="max-w-2xl space-y-4 text-muted">
          <p>
            {`Wasilo Digital ("we", "us", "our") is a software development and digital solutions agency based in Saudia Arabia. This Privacy Policy explains what personal information we collect when you visit our website ${WEBSITE}, contact us, or use our services, and how we use and protect it.`}
          </p>
          <p>By using our website, you agree to this policy. If you do not agree, please do not use the website.</p>
        </div>

        <h2 className="mt-12 font-display text-2xl font-bold md:text-3xl">Information you give us</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {collected.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl border border-line bg-surface p-6">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-soft text-brand">
                <Icon size={20} />
              </span>
              <h3 className="mt-5 font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 font-display text-lg font-bold">Information collected automatically</h3>
        <p className="mt-2 max-w-2xl text-muted">
          Technical data such as your IP address, browser type, device type, pages visited and the time you visited,
          plus cookies and similar technologies (see{" "}
          <a href="#cookies" className="font-medium text-brand underline underline-offset-4">
            Cookies and analytics
          </a>
          ). We do not knowingly collect information from children under 18.
        </p>

        <h2 className="mt-14 font-display text-2xl font-bold md:text-3xl">How we use your information</h2>
        <CheckList items={uses} />
        <p className="mt-6 max-w-2xl text-muted">
          We will only send you marketing messages if you have agreed to receive them, and you can opt out at any time.
        </p>
      </section>

      <section className="bg-soft/50">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-16 md:grid-cols-[1fr_1.1fr] md:py-20">
          <div className="flex flex-col justify-between rounded-3xl bg-brand p-8 text-brand-fg md:p-10">
            <div>
              <p className="font-display text-4xl font-bold leading-tight md:text-5xl">
                Your data in our software stays yours.
              </p>
              <p className="mt-6 text-lg font-medium">
                {"When we build or host software for a customer, such as a school, clinic or business system, the customer owns the data stored in it (for example student, patient or employee records)."}
              </p>
            </div>
            <p className="mt-10 text-sm opacity-90">
              {"We process that data only to provide the service and on the customer's instructions. The customer is responsible for having the right to collect that data from the people it concerns."}
            </p>
          </div>

          <div className="rounded-3xl border border-line bg-surface p-8 md:p-10">
            <h2 className="font-display text-xl font-bold">Sharing your information</h2>
            <p className="mt-1 text-sm text-muted">
              We do not sell your personal information. We may share it only with:
            </p>
            <CheckList items={sharing} />
            <p className="mt-6 text-sm text-muted">
              Some of our providers may store data outside Saudi Arabia. We take reasonable steps to make sure they protect
              your data.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl space-y-3 px-5 py-16 md:py-20">
        {details.map((d) => (
          <InfoRow key={d.id} {...d} />
        ))}

        <div className="py-10">
          <h2 className="font-display text-2xl font-bold md:text-3xl">Your rights</h2>
          <p className="mt-2 text-muted">Depending on where you live, you may have the right to:</p>
          <CheckList items={rights} />
          <p className="mt-6 text-muted">
            To use any of these rights, contact us using the details below. We may need to confirm your identity first.
          </p>
        </div>

        {more.map((m) => (
          <InfoRow key={m.title} {...m} />
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="rounded-3xl border border-line bg-soft p-8 text-center md:p-12">
          <h2 className="font-display text-2xl font-bold md:text-3xl">Questions about your information?</h2>
          <p className="mx-auto mt-3 max-w-lg text-muted">
            Contact Wasilo Digital about this policy or the data we hold about you.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 font-semibold text-brand-fg transition hover:opacity-90"
            >
              <MessageCircle size={18} />
              WhatsApp +{site.whatsapp}
            </a>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent("Privacy question")}`}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-6 py-3 font-semibold transition hover:border-brand"
            >
              <Mail size={18} />
              {site.email}
            </a>
          </div>
          <p className="mt-6 text-sm text-muted">
            Address: {ADDRESS}
            <br />
            Website: {WEBSITE}
          </p>
        </div>
      </section>
    </>
  );
}
import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MessageCircle } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/data";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageHeader title="Ready to build something great?" titleSecond="Tell us about your project ">
        and we will reply within 24 hours.
      </PageHeader>
      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-[1fr_1.3fr] md:py-20">
        <div className="space-y-4">
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition hover:border-brand"
          >
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-soft text-brand"><MessageCircle size={20} /></span>
            <span>
              <span className="block font-semibold">WhatsApp</span>
              <span className="text-sm text-muted">Fastest way to reach us</span>
            </span>
          </a>
          <a
            href={`mailto:${site.email}`}
            className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition hover:border-brand"
          >
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-soft text-brand"><Mail size={20} /></span>
            <span>
              <span className="block font-semibold">Email</span>
              <span className="text-sm text-muted">{site.email}</span>
            </span>
          </a>
        </div>
        <Suspense fallback={null}>
          <ContactForm />
        </Suspense>
      </section>
    </>
  );
}

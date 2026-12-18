import Link from "next/link";
import { Home, Mail, MessageCircle } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { site } from "@/lib/data";

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found" titleSecond="We couldn't find that page.">
        {"The page you are looking for doesn't exist or has been moved."}
      </PageHeader>

      <section className="mx-auto max-w-3xl px-5 py-16 md:py-20">
        <div className="rounded-3xl border border-line bg-soft p-8 text-center md:p-12">
          <h2 className="font-display text-2xl font-bold md:text-3xl">Where to next?</h2>
          <p className="mx-auto mt-3 max-w-lg text-muted">
            Go back to the start, or tell us what you were looking for and we will help you find it.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 font-semibold text-brand-fg transition hover:opacity-90"
            >
              <Home size={18} />
              Back to homepage
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface px-6 py-3 font-semibold transition hover:border-brand"
            >
              <Mail size={18} />
              Contact us
            </Link>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface px-6 py-3 font-semibold transition hover:border-brand"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
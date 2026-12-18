import Link from "next/link";
import Logo from "./Logo";
import { Footernav, niches, site } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{site.tagline}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Pages</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            {Footernav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-ink">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Industries</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            {niches.map((n) => (
              <li key={n.id}>
                <Link href={`/contact?niche=${n.id}`} className="hover:text-ink">{n.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Contact</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            <li>
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="hover:text-ink">WhatsApp</a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-ink">{site.email}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-muted">
          © {new Date().getFullYear()} {site.name}.
        </p>
      </div>
    </footer>
  );
}

import { services } from "@/lib/data";
import { MotionConfig, motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Code, Palette, Server, Headphones, Settings } from "lucide-react";

const icons = [Code, Palette, Server, Headphones, Settings];

export default function Services({
  showHeading = true,
}: {
  showHeading?: boolean;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <section className="border-t border-line bg-bg">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">

          {showHeading && (
            <div className="mb-12">
              <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
                Our services
              </h2>
              <p className="mt-5 max-w-xl text-lg text-muted">
                Five services that take you from a first website to a running
                system, with the hosting and support to keep it online.
              </p>
            </div>
          )}

          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
            {services.map((item, i) => {
              const Icon = icons[i % icons.length];

              return (
                <li
                  key={item.title}
                  className={`${
                    i < 2 ? "lg:col-span-3" : "lg:col-span-2"
                  } ${i === 4 ? "md:col-span-2" : ""}`}
                >
                  <motion.article
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -5 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.4 }}
                    className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-colors hover:border-brand/60"
                  >
                    <div className="flex h-60 items-center justify-center bg-soft p-6">
                      <Icon
                        size={90}
                        strokeWidth={1.2}
                        className="text-brand"
                      />
                    </div>

                    <div className="flex flex-1 flex-col items-start p-6 md:p-8">
                      <h3 className="text-2xl font-bold">
                        {item.title}
                      </h3>

                      <p className="mt-3 leading-relaxed text-muted">
                        {item.text}
                      </p>

                      <p className="mt-4 text-sm font-medium">
                        {item.tags.join(", ")}
                      </p>

                      <Link
                        href={`/contact?service=${encodeURIComponent(item.title)}`}
                        aria-label={`Discuss your project: ${item.title}`}
                        className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-brand hover:underline"
                      >
                        Discuss your project
                        <ArrowUpRight size={18} />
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
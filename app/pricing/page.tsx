import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PricingTabs from "@/components/PricingTabs";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = { title: "Pricing" };

export default function Pricing() {
  return (
    <>
      <PageHeader title="Transparent pricing." titleSecond="Choose a plan that ">
        works for you.
      </PageHeader>
      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <PricingTabs />
      </section>
      <section className="border-t border-line bg-surface/50">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <h2 className="mx-auto mb-3 max-w-3xl text-3xl font-bold">Common questions</h2>
          <p className="mx-auto mb-10 max-w-3xl text-muted">
            If your question isn’t answered here, feel free to reach out to us.
          </p>
          <FAQ />
        </div>
      </section>
    </>
  );
}

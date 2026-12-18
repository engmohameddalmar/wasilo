import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PortfolioGrid from "@/components/PortfolioGrid";
import CTA from "@/components/CTA";

export const metadata: Metadata = { title: "Projects" };

export default function Portfolio() {
  return (
    <>
      <PageHeader title="Work that turns ideas into growth." titleSecond="From e-learning platforms">
        to modern web apps.
      </PageHeader>
      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <PortfolioGrid />
      </section>
      <CTA />
    </>
  );
}

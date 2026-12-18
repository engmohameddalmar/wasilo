import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";

export const metadata: Metadata = { title: "About" };

const blocks = [
  {
    title: "Introduction",
    text: "Wasilo Digital is a software development and digital solutions agency based in Somalia. We serve businesses, schools and universities, healthcare providers and other organizations. We design and build websites, mobile apps and custom software, and we stay with you afterwards with hosting, maintenance and technical support.",
  },
  {
    title: "Mission",
    text: "To help businesses and organizations operate more efficiently through reliable, affordable and practical digital solutions.",
  },
  {
    title: "Vision",
    text: "To become a trusted software solutions provider in Somalia, and in time an internationally recognized software company.",
  },
  {
    title: "What we do",
    text: "We offer web design, web development, software development, domain and hosting, and maintenance and support. That covers everything from a company website or online store to management systems, business automation and API integrations.",
  },
];

export default function About() {
  return (
    <>
      <PageHeader title="Wasilo Digital, your digital team." titleSecond="We build websites and software ">
        for businesses, schools and healthcare providers
      </PageHeader>
      <section className="mx-auto max-w-3xl px-5 py-16 md:py-24">
        <div className="space-y-14">
          {blocks.map((b) => (
            <Reveal key={b.title}>
              <h2 className="text-2xl font-bold md:text-3xl">{b.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted font-display">{b.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
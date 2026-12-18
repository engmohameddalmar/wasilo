import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Systems from "@/components/Systems";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Services showHeading={true}/>
      <Systems />
      <Testimonials />
      <CTA />
    </>
  );
}

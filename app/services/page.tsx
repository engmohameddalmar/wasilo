import type { Metadata } from "next";
import ServicesClient from "./ServicesClient";

export const metadata: Metadata = {
  title: "Services",
  description: "Web design, web and software development, domain and hosting, and maintenance and support.",
};

export default function ServicesPage() {
  return <ServicesClient />;
}

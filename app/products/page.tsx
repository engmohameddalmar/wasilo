
import type { Metadata } from "next";
import ProductsClient from "./ProductsClient";

export const metadata: Metadata = {
  title: "Products",
  description: "Explore management systems built for your sector.",
};

export default function Pricing() {
  return <ProductsClient />;
}

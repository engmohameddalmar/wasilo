
import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";

import ThemeProvider from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoogleTagManager from "@/components/GoogleTagManager";

const display = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Wasilo Digital | Software Development & Digital Solutions",
    template: "%s | Wasilo Digital",
  },
  description:
    "Wasilo Digital is a Somalia-based software development and digital solutions agency specializing in website development, custom software, web applications, school management systems, accounting, HR & payroll, inventory management, and business automation.",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  verification: {
    google: "yRzMytTAIdN1gwfsGzIxZxeFQIm8-_lQifAD1cJGW64",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable}`}
    >
      <body>
        <ThemeProvider>
          <Navbar />
          <GoogleTagManager />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
